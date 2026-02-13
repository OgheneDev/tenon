"use client";

import { Invitation } from "@/app/types/organization";
import { useOrganizationStore, useToastStore } from "@/app/stores";
import InvitationRow from "./InvitationRow";

interface InvitationsTableProps {
  invitations: Invitation[];
}

export default function InvitationsTable({
  invitations,
}: InvitationsTableProps) {
  const { isActionLoading } = useOrganizationStore();
  const { showToast } = useToastStore();

  const handleResend = async (userId: number) => {
    const { organization, resendInvitation } = useOrganizationStore.getState();
    if (!organization?.id) return;

    try {
      await resendInvitation(organization.id, userId);
      showToast("Invitation resent successfully", "success");
    } catch (error) {
      console.error("Failed to resend invitation:", error);
      showToast("Failed to resend invitation", "error");
    }
  };

  const handleCancel = async (userId: number) => {
    const { organization, cancelInvitation } = useOrganizationStore.getState();
    if (
      !organization?.id ||
      !confirm("Are you sure you want to cancel this invitation?")
    )
      return;

    try {
      await cancelInvitation(organization.id, userId);
      showToast("Invitation cancelled successfully", "success");
    } catch (error) {
      console.error("Failed to cancel invitation:", error);
      showToast("Failed to cancel invitation", "error");
    }
  };

  return (
    <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-black/20">
      <table className="w-full text-left">
        <thead className="bg-neutral-900/50 text-[10px] font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-800">
          <tr>
            <th className="px-6 py-4">Invited User</th>
            <th className="px-6 py-4">Role</th>
            <th className="px-6 py-4">Invited</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-900">
          {invitations.map((invitation) => (
            <InvitationRow
              key={invitation.id}
              invitation={invitation}
              onResend={handleResend}
              onCancel={handleCancel}
              isActionLoading={isActionLoading}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
