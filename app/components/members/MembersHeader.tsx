import { UserPlus } from "lucide-react";

interface MembersHeaderProps {
  organizationName?: string;
  memberCount: number;
  canInviteMembers: boolean;
  onInviteClick: () => void;
  isActionLoading?: boolean;
}

export default function MembersHeader({
  organizationName,
  memberCount,
  canInviteMembers,
  onInviteClick,
  isActionLoading = false,
}: MembersHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Members</h1>
        <p className="text-neutral-500">
          Manage who has access to{" "}
          <span className="text-emerald-500">{organizationName}</span>.
          {memberCount > 0 && (
            <span className="ml-2 text-neutral-400">
              {memberCount} member
              {memberCount !== 1 ? "s" : ""}
            </span>
          )}
        </p>
      </div>
      {canInviteMembers && (
        <button
          onClick={onInviteClick}
          className="flex items-center gap-2 cursor-pointer bg-emerald-500 text-black px-4 py-2 rounded-lg font-medium text-sm hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isActionLoading}
        >
          <UserPlus className="w-4 h-4" /> Invite Member
        </button>
      )}
    </div>
  );
}
