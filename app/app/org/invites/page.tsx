"use client";

import { useEffect } from "react";
import { useOrganizationStore } from "@/app/stores";
import {
  InvitationsHeader,
  InvitationsTable,
  LimitsCard,
  EmptyState,
  InvitesLoadingSkeleton,
} from "@/app/components/invites";

export default function InvitationsPage() {
  const {
    organization,
    invitations,
    fetchInvitations,
    checkInviteLimits,
    isInvitesLoading,
  } = useOrganizationStore();

  useEffect(() => {
    if (organization?.id) {
      fetchInvitations(organization.id);
      checkInviteLimits(organization.id);
    }
  }, [organization?.id, fetchInvitations, checkInviteLimits]);

  if (isInvitesLoading) {
    return <InvitesLoadingSkeleton />;
  }

  return (
    <div className="space-y-8">
      <InvitationsHeader
        organizationName={organization?.name}
        pendingCount={invitations.length}
      />

      <LimitsCard />

      {invitations.length === 0 ? (
        <EmptyState />
      ) : (
        <InvitationsTable invitations={invitations} />
      )}
    </div>
  );
}
