"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useOrganizationStore, useToastStore } from "@/app/stores";
import { Organization } from "@/app/types/organization";

interface OrganizationFormProps {
  organization: Organization;
}

export default function OrganizationForm({
  organization,
}: OrganizationFormProps) {
  const { updateOrg, isActionLoading } = useOrganizationStore();
  const { showToast } = useToastStore();

  const [formData, setFormData] = useState({
    name: organization.name,
    slug: organization.slug,
  });

  useEffect(() => {
    setFormData({
      name: organization.name,
      slug: organization.slug,
    });
  }, [organization]);

  const handleSave = async () => {
    if (!organization) return;
    try {
      await updateOrg(organization.id, formData);
      showToast("Organization updated successfully", "success");
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Failed to update organization",
        "error",
      );
    }
  };

  const isOwner = organization.userRole === "owner";

  return (
    /* Added w-full and px-4 to ensure it doesn't hug screen edges on mobile */
    <section className="space-y-6 max-w-2xl w-full px-4 sm:px-0">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-400">
            Display Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Acme Corp"
            disabled={!isOwner}
            className="w-full bg-neutral-900/50 border border-neutral-800 rounded-xl px-4 py-2.5 text-white outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-400">
            Organization Slug
          </label>
          {/* Changed: Stacked on mobile (flex-col), horizontal on tablet+ (sm:flex-row).
              Added overflow-hidden and min-w-0 to prevent text-break issues.
          */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center min-w-0">
            <span className="inline-flex items-center px-3 py-2.5 sm:py-0 rounded-t-xl sm:rounded-t-none sm:rounded-l-xl border border-neutral-800 bg-black text-neutral-500 text-sm font-mono whitespace-nowrap">
              tenon.dev/
            </span>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) =>
                setFormData({ ...formData, slug: e.target.value })
              }
              placeholder="acme-corp"
              disabled={!isOwner}
              className="flex-1 bg-neutral-900/50 border border-t-0 sm:border-t sm:border-l-0 border-neutral-800 rounded-b-xl sm:rounded-b-none sm:rounded-r-xl px-4 py-2.5 text-white outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed min-w-0"
            />
          </div>
          <p className="text-[10px] text-neutral-600 uppercase font-bold tracking-wider break-all">
            Org ID:{" "}
            <span className="font-mono text-neutral-500">
              {organization.id}
            </span>
          </p>
        </div>
      </div>

      {isOwner && (
        <button
          onClick={handleSave}
          disabled={isActionLoading}
          /* Added w-full sm:w-auto so the button is easier to tap on mobile */
          className="w-full sm:w-auto flex justify-center items-center cursor-pointer gap-2 px-6 py-2.5 bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-sm text-black font-medium rounded-xl hover:bg-emerald-400 transition-colors"
        >
          {isActionLoading ? (
            <div className="flex gap-2 items-center">
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </div>
          ) : (
            <>Save Changes</>
          )}
        </button>
      )}
    </section>
  );
}
