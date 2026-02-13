"use client";

import { AlertCircle, RefreshCw, UserX, Trash2 } from "lucide-react";
import { useOrganizationStore, useToastStore } from "@/app/stores";
import { Organization, OrganizationMember } from "@/app/types/organization";
import DangerAction from "./DangerAction";

interface DangerZoneProps {
  organization: Organization;
  isOwner: boolean;
  isArchived: boolean;
  currentOrganizationMembers: OrganizationMember[];
}

export default function DangerZone({
  organization,
  isOwner,
  isArchived,
  currentOrganizationMembers,
}: DangerZoneProps) {
  const { archiveOrg, leaveOrg, deleteOrg, restoreOrg, isActionLoading } =
    useOrganizationStore();
  const { showToast } = useToastStore();

  const handleArchive = async () => {
    if (!organization) return;
    const confirm = window.confirm(
      "Are you sure you want to archive this organization? This will disable all member access."
    );
    if (confirm) {
      try {
        await archiveOrg(organization.id);
        showToast("Organization archived", "success");
      } catch (error: any) {
        showToast(error.response?.data?.message || "Archive failed", "error");
      }
    }
  };

  const handleRestore = async () => {
    if (!organization) return;
    try {
      await restoreOrg(organization.id);
      showToast("Organization restored successfully", "success");
    } catch (error: any) {
      showToast(error.response?.data?.message || "Restore failed", "error");
    }
  };

  const handleLeave = async () => {
    if (!organization) return;
    const confirm = window.confirm(
      "Are you sure you want to leave this organization? You will lose access immediately."
    );
    if (confirm) {
      try {
        await leaveOrg(organization.id);
        showToast("Left organization successfully", "success");
      } catch (error: any) {
        showToast(error.response?.data?.message || "Leave failed", "error");
      }
    }
  };

  const handleDelete = async () => {
    if (!organization) return;
    const confirm = window.confirm(
      `Are you sure you want to permanently delete "${organization.name}"? This action CANNOT be undone. Type the organization name to confirm.`
    );
    if (confirm) {
      const typedName = window.prompt(
        `Type "${organization.name}" to confirm deletion:`
      );
      if (typedName === organization.name) {
        try {
          await deleteOrg(organization.id);
          showToast("Organization deleted permanently", "success");
        } catch (error: any) {
          showToast(error.response?.data?.message || "Delete failed", "error");
        }
      } else {
        showToast("Organization name did not match", "error");
      }
    }
  };

  return (
    <section className="pt-10 border-t border-neutral-900">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="w-4 h-4 text-rose-500" />
        <h2 className="text-rose-500 font-bold uppercase tracking-widest text-xs">
          Danger Zone
        </h2>
      </div>

      <div className="space-y-4">
        {/* Restore (if archived) */}
        {isArchived && isOwner && (
          <DangerAction
            title="Restore Organization"
            description="Restore this organization and re-enable all API keys and member access."
            buttonText="Restore Organization"
            icon={<RefreshCw className="w-4 h-4 inline mr-2" />}
            onClick={handleRestore}
            variant="success"
            disabled={isActionLoading}
          />
        )}

        {/* Archive */}
        {!isArchived && isOwner && (
          <DangerAction
            title="Archive Organization"
            description="Temporarily disable this organization. All API keys will stop working and members will be logged out. You can restore it later or delete"
            buttonText={`Archive ${organization.name}`}
            onClick={handleArchive}
            variant="warning"
            disabled={isActionLoading}
          />
        )}

        {/* Leave Organization */}
        {!isOwner && (
          <DangerAction
            title="Leave Organization"
            description="Remove yourself from this organization. You will lose access immediately and need to be re-invited to rejoin."
            buttonText="Leave Organization"
            icon={<UserX className="w-4 h-4 inline mr-2" />}
            onClick={handleLeave}
            variant="orange"
            disabled={isActionLoading}
          />
        )}

        {/* Delete Organization */}
        {isArchived && isOwner && (
          <DangerAction
            title="Delete Organization"
            description="Permanently delete this organization. This action cannot be undone. All data, API keys, and member access will be lost forever."
            buttonText="Delete Forever"
            icon={<Trash2 className="w-4 h-4 inline mr-2" />}
            onClick={handleDelete}
            variant="destructive"
            disabled={isActionLoading}
          />
        )}
      </div>
    </section>
  );
}
