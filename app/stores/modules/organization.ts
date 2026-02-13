import { create } from "zustand";
import axiosInstance from "@/app/api/axios";
import { OrganizationStore, Organization } from "@/app/types/organization";

export const useOrganizationStore = create<OrganizationStore>((set, get) => ({
  organization: null,
  userOrganizations: [],
  archivedOrganizations: [], // Add this to track archived orgs separately
  currentOrganizationMembers: [],
  isLoadingOrgs: false,
  isActionLoading: false,
  isMembersLoading: false,
  invitations: [],
  inviteLimits: null,
  isInvitesLoading: false,

  fetchUserOrganizations: async () => {
    set({ isLoadingOrgs: true });
    try {
      const { data } = await axiosInstance.get("/organizations");

      // Filter only active organizations (non-archived)
      const activeOrgs = data.data.filter(
        (org: Organization) => org.status !== "archived"
      );

      set({
        userOrganizations: activeOrgs,
        isLoadingOrgs: false,
      });

      // Default to first active org if none selected
      if (activeOrgs.length > 0) {
        const currentOrg = get().organization;
        // Only set default if no org is currently selected
        if (
          !currentOrg ||
          (currentOrg.status === "archived" &&
            !activeOrgs.some((org: Organization) => org.id === currentOrg.id))
        ) {
          set({ organization: activeOrgs[0] });
          // Automatically fetch members for the default org
          get().fetchOrganizationMembers(activeOrgs[0].id);
        }
      } else {
        // No active organizations, clear current
        set({ organization: null });
      }
    } catch (error) {
      set({ isLoadingOrgs: false });
      console.error("Failed to fetch user organizations:", error);
    }
  },

  fetchArchivedOrganizations: async () => {
    set({ isLoadingOrgs: true });
    try {
      const { data } = await axiosInstance.get("/organizations/archived");
      set({
        archivedOrganizations: data.data,
        isLoadingOrgs: false,
      });
    } catch (error) {
      set({ isLoadingOrgs: false });
      console.error("Failed to fetch archived organizations:", error);
    }
  },

  fetchOrganizationMembers: async (orgId: number) => {
    set({ isMembersLoading: true });
    try {
      const { data } = await axiosInstance.get(
        `/organizations/${orgId}/members`
      );
      console.log(data);
      set({
        currentOrganizationMembers: data.data,
        isMembersLoading: false,
      });
    } catch (error) {
      set({ isMembersLoading: false });
      console.error("Failed to fetch organization members:", error);
      // Clear members on error
      set({ currentOrganizationMembers: [] });
    }
  },

  setOrganization: (org: Organization) => {
    // Don't allow setting an archived org as current unless explicitly needed
    if (org.archived) {
      console.warn("Cannot set archived organization as current");
      return;
    }
    set({ organization: org });
    // Automatically fetch members when organization changes
    get().fetchOrganizationMembers(org.id);
  },

  updateOrg: async (orgId: number, data: { name?: string; slug?: string }) => {
    set({ isActionLoading: true });
    try {
      const res = await axiosInstance.patch(`/organizations/${orgId}`, data);

      // Update the organization in state
      const updatedOrg = res.data.data;

      set((state) => {
        // Determine if the org is now archived
        if (updatedOrg.archived) {
          // Move from active to archived
          return {
            userOrganizations: state.userOrganizations.filter(
              (org) => org.id !== orgId
            ),
            archivedOrganizations: [...state.archivedOrganizations, updatedOrg],
            organization:
              state.organization?.id === orgId ? null : state.organization,
            currentOrganizationMembers:
              state.organization?.id === orgId
                ? []
                : state.currentOrganizationMembers,
            isActionLoading: false,
          };
        } else {
          // Update in active list
          return {
            organization: updatedOrg,
            userOrganizations: state.userOrganizations.map((org) =>
              org.id === orgId ? updatedOrg : org
            ),
            isActionLoading: false,
          };
        }
      });
    } catch (error) {
      set({ isActionLoading: false });
      throw error;
    }
  },

  leaveOrg: async (orgId: number) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/organizations/${orgId}/leave`);

      // Update local state
      set((state) => ({
        userOrganizations: state.userOrganizations.filter(
          (org) => org.id !== orgId
        ),
        organization:
          state.organization?.id === orgId
            ? state.userOrganizations.find((org) => org.id !== orgId) || null
            : state.organization,
        currentOrganizationMembers: [],
        isActionLoading: false,
      }));
    } catch (error) {
      set({ isActionLoading: false });
      throw error;
    }
  },

  archiveOrg: async (orgId: number) => {
    set({ isActionLoading: true });
    try {
      const res = await axiosInstance.post(`/organizations/${orgId}/archive`);
      const archivedOrg = res.data.data;

      // Update local state - move from active to archived
      set((state) => ({
        userOrganizations: state.userOrganizations.filter(
          (org) => org.id !== orgId
        ),
        archivedOrganizations: [...state.archivedOrganizations, archivedOrg],
        organization:
          state.organization?.id === orgId
            ? state.userOrganizations.find((org) => org.id !== orgId) || null
            : state.organization,
        currentOrganizationMembers:
          state.organization?.id === orgId
            ? []
            : state.currentOrganizationMembers,
        isActionLoading: false,
      }));
    } catch (error) {
      set({ isActionLoading: false });
      throw error;
    }
  },

  restoreOrg: async (orgId: number) => {
    set({ isActionLoading: true });
    try {
      const res = await axiosInstance.post(`/organizations/${orgId}/restore`);
      const restoredOrg = res.data.data;

      // Update local state - move from archived to active
      set((state) => ({
        userOrganizations: [...state.userOrganizations, restoredOrg],
        archivedOrganizations: state.archivedOrganizations.filter(
          (org) => org.id !== orgId
        ),
        organization: state.organization || restoredOrg, // Set as current if none selected
        isActionLoading: false,
      }));

      // If this is now the current org, fetch members
      if (!get().organization) {
        get().fetchOrganizationMembers(orgId);
      }
    } catch (error) {
      set({ isActionLoading: false });
      throw error;
    }
  },

  deleteOrg: async (orgId: number) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.delete(`/organizations/${orgId}`);

      // Update local state - remove from both active and archived
      set((state) => ({
        userOrganizations: state.userOrganizations.filter(
          (org) => org.id !== orgId
        ),
        archivedOrganizations: state.archivedOrganizations.filter(
          (org) => org.id !== orgId
        ),
        organization:
          state.organization?.id === orgId
            ? state.userOrganizations.find((org) => org.id !== orgId) || null
            : state.organization,
        currentOrganizationMembers: [],
        isActionLoading: false,
      }));
    } catch (error) {
      set({ isActionLoading: false });
      throw error;
    }
  },

  // ... rest of your methods remain the same
  transferOwnership: async (orgId: number, newOwnerId: number) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/organizations/${orgId}/transfer-ownership`, {
        newOwnerId,
      });

      // Refresh members to get updated roles
      await get().fetchOrganizationMembers(orgId);
      set({ isActionLoading: false });
    } catch (error) {
      set({ isActionLoading: false });
      throw error;
    }
  },

  removeMember: async (orgId: number, memberId: number) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.delete(`/organizations/${orgId}/members/${memberId}`);

      // Update local state
      set((state) => ({
        currentOrganizationMembers: state.currentOrganizationMembers.filter(
          (member) => member.id !== memberId
        ),
        isActionLoading: false,
      }));
    } catch (error) {
      set({ isActionLoading: false });
      throw error;
    }
  },

  fetchInvitations: async (orgId: number) => {
    set({ isInvitesLoading: true });
    try {
      const { data } = await axiosInstance.get(
        `/invitations/orgs/${orgId}/invites`
      );
      set({
        invitations: data.invitations || [],
        isInvitesLoading: false,
      });
    } catch (error) {
      set({ isInvitesLoading: false });
      console.error("Failed to fetch invitations:", error);
    }
  },

  inviteMember: async (
    orgId: number,
    email: string,
    role: string = "member"
  ) => {
    set({ isActionLoading: true });
    try {
      const { data } = await axiosInstance.post(
        `/invitations/orgs/${orgId}/invite`,
        {
          email,
          role,
        }
      );

      // Refresh invitations
      await get().fetchInvitations(orgId);
      set({ isActionLoading: false });
      return data;
    } catch (error) {
      set({ isActionLoading: false });
      console.error("Failed to invite member:", error);
      throw error;
    }
  },

  resendInvitation: async (orgId: number, userId: number) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(
        `/invitations/orgs/${orgId}/invites/${userId}/resend`
      );
      set({ isActionLoading: false });
    } catch (error) {
      set({ isActionLoading: false });
      console.error("Failed to resend invitation:", error);
      throw error;
    }
  },

  cancelInvitation: async (orgId: number, userId: number) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.delete(
        `/invitations/orgs/${orgId}/invites/${userId}`
      );

      // Update local state
      set((state) => ({
        invitations: state.invitations.filter((inv) => inv.userId !== userId),
        isActionLoading: false,
      }));
    } catch (error) {
      set({ isActionLoading: false });
      console.error("Failed to cancel invitation:", error);
      throw error;
    }
  },

  checkInviteLimits: async (orgId: number) => {
    try {
      const { data } = await axiosInstance.get(
        `/invitations/orgs/${orgId}/invite-limits`
      );
      const limits = {
        ...data,
        remainingSeats: data.maxSeats
          ? data.maxSeats - (data.currentSeats || 0)
          : 0,
      };

      set({ inviteLimits: limits });
      return limits;
    } catch (error) {
      console.error("Failed to check invite limits:", error);
      throw error;
    }
  },
}));
