"use client";

import { useState, useEffect } from "react";
import { useOrganizationStore } from "@/app/stores";
import {
  MembersHeader,
  MembersTable,
  EmptyMembersState,
  MembersLoadingSkeleton,
  InviteMemberModal,
} from "@/app/components/members";

export default function MembersPage() {
  const {
    organization,
    currentOrganizationMembers,
    fetchOrganizationMembers,
    isMembersLoading,
    checkInviteLimits,
  } = useOrganizationStore();

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  // Get current user's role from members list
  const currentUserMember = currentOrganizationMembers.find(
    (member) => member.isCurrentUser
  );
  const currentUserRole = currentUserMember?.role;

  // Check if current user can invite members
  const canInviteMembers =
    currentUserRole === "admin" || currentUserRole === "owner";

  useEffect(() => {
    if (organization?.id) {
      fetchOrganizationMembers(organization.id);
      checkInviteLimits(organization.id);
    }
  }, [organization?.id, fetchOrganizationMembers, checkInviteLimits]);

  if (isMembersLoading) {
    return <MembersLoadingSkeleton />;
  }

  return (
    <>
      <div className="space-y-8">
        <MembersHeader
          organizationName={organization?.name}
          memberCount={currentOrganizationMembers.length}
          canInviteMembers={canInviteMembers}
          onInviteClick={() => setIsInviteModalOpen(true)}
        />

        {currentOrganizationMembers.length === 0 ? (
          <EmptyMembersState />
        ) : (
          <MembersTable
            members={currentOrganizationMembers}
            currentUserRole={currentUserRole}
          />
        )}
      </div>

      <InviteMemberModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
      />
    </>
  );
}
