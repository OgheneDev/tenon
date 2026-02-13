"use client";

import { useState } from "react";
import { X, Send, Mail } from "lucide-react";
import { useOrganizationStore } from "@/app/stores";

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InviteMemberModal({
  isOpen,
  onClose,
}: InviteMemberModalProps) {
  const { organization, inviteMember, isActionLoading, inviteLimits } =
    useOrganizationStore();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!organization?.id) return;

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    try {
      const result = await inviteMember(organization.id, email, role);
      setSuccess(true);
      setInviteUrl(result.inviteUrl);
      setEmail("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send invitation");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 h-[80vh] overflow-auto rounded-xl border border-neutral-800 w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-neutral-800">
          <div>
            <h2 className="text-xl font-bold">Invite Member</h2>
            <p className="text-sm text-neutral-500">
              Invite someone to join {organization?.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-800 cursor-pointer rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-3 text-sm">
              {error}
            </div>
          )}

          {success ? (
            <div className="space-y-4">
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg p-4">
                <div className="font-medium">Invitation sent!</div>
                <p className="text-sm mt-1">
                  An invitation has been sent to {email}
                </p>
              </div>

              {inviteUrl && (
                <div className="space-y-2">
                  <label className="text-sm text-neutral-500">
                    Invitation Link
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inviteUrl}
                      readOnly
                      className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm font-mono text-neutral-300"
                    />
                    <button
                      type="button"
                      onClick={() => navigator.clipboard.writeText(inviteUrl)}
                      className="px-3 py-2 cursor-pointer bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm font-medium transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="text-xs text-neutral-500">
                    You can also share this link directly
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    setInviteUrl(null);
                    setEmail("");
                    onClose();
                  }}
                  className="px-4 py-2 cursor-pointer bg-neutral-800 hover:bg-neutral-700 rounded-lg font-medium transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Seat limit info */}
              {inviteLimits && (
                <div className="bg-neutral-800/50 rounded-lg p-4 border border-neutral-700">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm font-medium">Seat Limits</div>
                      <div className="text-xs text-neutral-500 mt-1">
                        {inviteLimits.currentSeats || 0} of{" "}
                        {inviteLimits.maxSeats || 0} seats used
                      </div>
                    </div>
                    <div className="text-emerald-400 font-bold">
                      {inviteLimits.remainingSeats || 0} seats remaining
                    </div>
                  </div>
                  <div className="mt-3 h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{
                        width: `${Math.min(
                          100,
                          ((inviteLimits.currentSeats || 0) /
                            (inviteLimits.maxSeats || 1)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Email input */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="colleague@example.com"
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                    required
                    disabled={isActionLoading}
                  />
                </div>
              </div>

              {/* Role selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Role</label>
                <div className="grid grid-cols-3 gap-2">
                  {["member", "admin"].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`px-4 py-3 rounded-lg border cursor-pointer transition-colors ${
                        role === r
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                          : "border-neutral-700 hover:border-neutral-600 text-neutral-300"
                      }`}
                    >
                      <div className="font-medium capitalize">{r}</div>
                      <div className="text-xs text-neutral-500 mt-1">
                        {r === "admin"
                          ? "Can manage members"
                          : "Standard access"}
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled
                    className="px-4 py-3 rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-600 cursor-not-allowed"
                  >
                    <div className="font-medium capitalize">owner</div>
                    <div className="text-xs text-neutral-500 mt-1">
                      Can't invite owners
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-neutral-800 text-sm cursor-pointer hover:bg-neutral-700 rounded-lg font-medium transition-colors"
                  disabled={isActionLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isActionLoading}
                  className="px-4 py-2 bg-emerald-500 text-black cursor-pointer rounded-lg font-bold text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isActionLoading ? (
                    <>
                      <div className="w-4 h-4 border-2  border-black border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Invitation
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
