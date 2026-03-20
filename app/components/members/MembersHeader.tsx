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
    /* Changed: flex-col for mobile, flex-row for tablet+ 
       Added gap-4 to handle spacing when stacked 
    */
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Members
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 leading-relaxed">
          Manage who has access to{" "}
          <span className="text-emerald-500 font-medium break-all">
            {organizationName}
          </span>
          {memberCount > 0 && (
            /* Changed: block on mobile to prevent awkward wrapping, inline on desktop */
            <span className="block sm:inline sm:ml-2 text-neutral-400">
              {memberCount} member{memberCount !== 1 ? "s" : ""}
            </span>
          )}
        </p>
      </div>

      {canInviteMembers && (
        <button
          onClick={onInviteClick}
          /* Changed: w-full on mobile for a better tap target */
          className="flex items-center justify-center gap-2 cursor-pointer bg-emerald-500 text-black px-4 py-2.5 sm:py-2 rounded-lg font-medium text-sm hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
          disabled={isActionLoading}
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      )}
    </div>
  );
}
