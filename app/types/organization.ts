export interface Organization {
  id: number;
  name: string;
  slug: string;
  userRole?: string;
  status?: "active" | "archived";
  createdAt?: string;
  archivedAt?: string;
  archived?: boolean; // Keep for backward compatibility
}

export interface OrganizationMember {
  id: number;
  userId: number;
  role: "owner" | "admin" | "member";
  joinedAt: string;
  user: {
    id: number;
    email: string;
    name: string;
    avatarUrl: string;
  };
  isOwner: boolean;
  isCurrentUser: boolean;
}

export interface Invitation {
  id: number;
  organizationId: number;
  userId: number;
  role: "owner" | "admin" | "member";
  status: "invited" | "accepted" | "expired";
  invitedAt: string;
  user: {
    id: number;
    email: string;
    name?: string;
    createdAt: string;
  };
  inviter: {
    id: number;
    email: string;
    name?: string;
  };
}

export interface InviteLimits {
  canInvite: boolean;
  reason?: string;
  maxSeats?: number;
  currentSeats?: number;
  remainingSeats?: number;
}

export interface OrganizationStore {
  organization: Organization | null;
  userOrganizations: Organization[];
  archivedOrganizations: Organization[]; // Added for storing archived orgs
  currentOrganizationMembers: OrganizationMember[];
  invitations: Invitation[];
  inviteLimits: InviteLimits | null;
  isInvitesLoading: boolean;
  isLoadingOrgs: boolean;
  isActionLoading: boolean;
  isMembersLoading: boolean;

  // Methods
  fetchUserOrganizations: () => Promise<void>;
  fetchArchivedOrganizations: () => Promise<void>; // Added for fetching archived orgs
  fetchOrganizationMembers: (orgId: number) => Promise<void>;
  setOrganization: (org: Organization) => void;
  updateOrg: (
    orgId: number,
    data: { name?: string; slug?: string }
  ) => Promise<void>;
  leaveOrg: (orgId: number) => Promise<void>;
  archiveOrg: (orgId: number) => Promise<void>;
  deleteOrg: (orgId: number) => Promise<void>;
  restoreOrg: (orgId: number) => Promise<void>;
  transferOwnership: (orgId: number, newOwnerId: number) => Promise<void>;
  removeMember: (orgId: number, memberId: number) => Promise<void>;
  fetchInvitations: (orgId: number) => Promise<void>;
  inviteMember: (
    orgId: number,
    email: string,
    role?: string
  ) => Promise<{ inviteUrl: string }>;
  resendInvitation: (orgId: number, userId: number) => Promise<void>;
  cancelInvitation: (orgId: number, userId: number) => Promise<void>;
  checkInviteLimits: (orgId: number) => Promise<InviteLimits>;
}
