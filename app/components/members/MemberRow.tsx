"use client";

import { Shield, Trash, Loader2 } from "lucide-react";
import { OrganizationMember } from "@/app/types/organization";
import { useOrganizationStore, useToastStore } from "@/app/stores";

interface MemberRowProps {
  member: OrganizationMember;
  currentUserRole?: string;
  isMobile?: boolean;
}

export default function MemberRow({
  member,
  currentUserRole,
  isMobile,
}: MemberRowProps) {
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
      showToast("Failed to remove member", "error");
    }
  };

  const canInviteMembers =
    currentUserRole === "admin" || currentUserRole === "owner";
  const canRemoveMember =
    !member.isCurrentUser && !member.isOwner && canInviteMembers;

  // --- Mobile Card Layout ---
  if (isMobile) {
    return (
      <div className="p-4 flex flex-col gap-4 bg-neutral-900/10">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center shrink-0">
              {member.user.avatarUrl ? (
                <img
                  src={member.user.avatarUrl}
                  alt=""
                  className="w-10 h-10 rounded-full"
                />
              ) : (
                <span className="text-sm font-medium">
                  {member.user.name?.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="font-medium text-white truncate">
                {member.user.name}{" "}
                {member.isCurrentUser && (
                  <span className="text-xs text-neutral-500">(You)</span>
                )}
              </div>
              <div className="text-xs text-neutral-500 truncate font-mono">
                {member.user.email}
              </div>
            </div>
          </div>
          {canRemoveMember && (
            <button
              className="p-2 text-red-600 shrink-0"
              onClick={handleRemoveMember}
              disabled={isActionLoading}
            >
              {isActionLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        <div className="flex justify-between items-center pt-3 border-t border-neutral-800/50">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-300 text-[10px] font-medium border border-neutral-700">
            <Shield className="w-3 h-3 text-emerald-500" />
            {member.role}
          </span>
          <span className="text-[10px] text-neutral-500 uppercase font-bold">
            Joined {new Date(member.joinedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    );
  }

  // --- Desktop Table Row Layout ---
  return (
    <tr className="group hover:bg-neutral-900/30 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
            {member.user.avatarUrl ? (
              <img
                src={member.user.avatarUrl}
                alt=""
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <span className="text-sm font-medium">
                {member.user.name?.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <div className="font-medium text-white truncate">
              {member.user.name}{" "}
              {member.isCurrentUser && (
                <span className="ml-2 text-xs text-neutral-400">(You)</span>
              )}
            </div>
            <div className="text-xs text-neutral-500 font-mono truncate">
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
          <button
            className="p-2 text-red-600 hover:text-red-500 transition-colors"
            onClick={handleRemoveMember}
            disabled={isActionLoading}
          >
            {isActionLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash className="w-4 h-4" />
            )}
          </button>
        )}
      </td>
    </tr>
  );
}
