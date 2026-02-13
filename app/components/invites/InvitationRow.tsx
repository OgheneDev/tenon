"use client";

import { Mail, Clock, RefreshCw, X, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Invitation } from "@/app/types/organization";

interface InvitationRowProps {
  invitation: Invitation;
  onResend: (userId: number) => Promise<void>;
  onCancel: (userId: number) => Promise<void>;
  isActionLoading: boolean;
}

export default function InvitationRow({
  invitation,
  onResend,
  onCancel,
  isActionLoading,
}: InvitationRowProps) {
  return (
    <tr className="group hover:bg-neutral-900/30 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
            <Mail className="w-4 h-4 text-neutral-500" />
          </div>
          <div>
            <div className="font-medium text-white">
              {invitation.user?.name || invitation.user.email}
            </div>
            <div className="text-xs text-neutral-500 font-mono">
              {invitation.user.email}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-300 text-[11px] font-medium border border-neutral-700 capitalize">
          {invitation.role}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="text-xs text-neutral-500">
          {formatDistanceToNow(new Date(invitation.invitedAt), {
            addSuffix: true,
          })}
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3 text-amber-500" />
          <span className="text-xs text-amber-500 font-medium">Pending</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex justify-end gap-2">
          <button
            onClick={() => onResend(invitation.userId)}
            disabled={isActionLoading}
            className="px-3 py-1.5 bg-neutral-800 cursor-pointer hover:bg-neutral-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isActionLoading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <RefreshCw className="w-3 h-3" />
            )}
            Resend
          </button>
          <button
            onClick={() => onCancel(invitation.userId)}
            disabled={isActionLoading}
            className="px-3 py-1.5 bg-red-500/10 cursor-pointer hover:bg-red-500/20 text-red-400 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-3 h-3" />
            Cancel
          </button>
        </div>
      </td>
    </tr>
  );
}
