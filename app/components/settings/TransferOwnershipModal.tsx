"use client";

import { Loader2 } from "lucide-react";
import { OrganizationMember } from "@/app/types/organization";
import { useOrganizationStore, useToastStore } from "@/app/stores";

interface TransferOwnershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  members: OrganizationMember[];
  selectedMemberId: number | null;
  onSelectMember: (id: number) => void;
}

export default function TransferOwnershipModal({
  isOpen,
  onClose,
  members,
  selectedMemberId,
  onSelectMember,
}: TransferOwnershipModalProps) {
  const { organization, transferOwnership, isActionLoading } =
    useOrganizationStore();
  const { showToast } = useToastStore();

  const handleTransferOwnership = async () => {
    if (!organization || !selectedMemberId) return;
    try {
      await transferOwnership(organization.id, selectedMemberId);
      showToast("Ownership transferred successfully", "success");
      onClose();
    } catch (error: any) {
      showToast(error.response?.data?.message || "Transfer failed", "error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-md w-full">
        <h3 className="text-xl font-bold text-white mb-4">
          Transfer Ownership
        </h3>
        <p className="text-sm text-neutral-400 mb-6">
          Select a member to transfer ownership to. You will become a regular
          member after this action.
        </p>

        <div className="space-y-2 mb-6 max-h-60 overflow-y-auto">
          {members.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectMember(member.id)}
              className={`w-full text-left p-3 rounded-lg border transition-all ${
                selectedMemberId === member.id
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-700"
              }`}
            >
              <p className="font-medium text-white">
                {member.user.name || member.user.email}
              </p>
              <p className="text-sm text-neutral-500">{member.user.email}</p>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-neutral-800 text-white text-sm font-bold rounded-lg hover:bg-neutral-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleTransferOwnership}
            disabled={!selectedMemberId || isActionLoading}
            className="flex-1 px-4 py-2 bg-emerald-500 text-black text-sm font-bold rounded-lg hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isActionLoading ? (
              <Loader2 className="w-4 h-4 animate-spin mx-auto" />
            ) : (
              "Transfer"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
