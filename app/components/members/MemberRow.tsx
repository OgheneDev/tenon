"use client";

import { Shield, Trash, Loader2 } from "lucide-react";
import { OrganizationMember } from "@/app/types/organization";
import { useOrganizationStore, useToastStore } from "@/app/stores";

interface MemberRowProps {
  member: OrganizationMember;
  currentUserRole?: string;
}

export default function MemberRow({ member, currentUserRole }: MemberRowProps) {
  const { organization, removeMember, isActionLoading } =
    useOrganizationStore();
  const { showToast } = useToastStore();

  const handleRemoveMember = async () => {
    if (
      !organization?.id ||
      !confirm("Are you sure you want to remove this member?")
    )
      return;

    try {
      await removeMember(organization.id, member.id);
      showToast("Member removed successfully", "success");
    } catch (error) {
      console.error("Failed to remove member:", error);
      showToast("Failed to remove member", "error");
    }
  };

  const canInviteMembers =
    currentUserRole === "admin" || currentUserRole === "owner";
  const canRemoveMember =
    !member.isCurrentUser && !member.isOwner && canInviteMembers;

  return (
    <tr className="group hover:bg-neutral-900/30 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
            {member.user.avatarUrl ? (
              <img
                src={member.user.avatarUrl}
                alt={member.user.name}
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <span className="text-sm font-medium">
                {member.user.name?.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <div className="font-medium text-white">
              {member.user.name}
              {member.isCurrentUser && (
                <span className="ml-2 text-xs text-neutral-400">(You)</span>
              )}
            </div>
            <div className="text-xs text-neutral-500 font-mono">
              {member.user.email}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-300 text-[11px] font-medium border border-neutral-700">
          <Shield className="w-3 h-3 text-emerald-500" />
          {member.role}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="text-xs text-neutral-500">
          {new Date(member.joinedAt).toLocaleDateString()}
        </div>
      </td>
      <td className="px-6 py-4 text-right">
        {canRemoveMember && (
          <div className="relative">
            <button
              className="p-2 text-red-600 cursor-pointer hover:text-red-500 transition-colors"
              onClick={handleRemoveMember}
              disabled={isActionLoading}
            >
              {isActionLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}
