"use client";

import { useState, useEffect } from "react";
import { useOrganizationStore, useToastStore } from "@/app/stores";
import {
  SettingsLoadingSkeleton,
  TransferOwnershipModal,
  TransferOwnershipSection,
  SettingsHeader,
  ArchivedBanner,
  OrganizationForm,
  DangerZone,
} from "@/app/components/settings";

export default function OrgSettings() {
  const { organization, currentOrganizationMembers, isLoadingOrgs } =
    useOrganizationStore();
  const { showToast } = useToastStore();

  const [showTransferModal, setShowTransferModal] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);

  // Sync local state when the global organization changes (e.g., via the switcher)
  useEffect(() => {
    if (organization) {
      // Form state is now handled inside OrganizationForm component
    }
  }, [organization]);

  const isArchived = organization?.status === "archived";
  const isOwner = organization?.userRole === "owner";

  // Skeleton loading state
  if (isLoadingOrgs || !organization) {
    return <SettingsLoadingSkeleton />;
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <SettingsHeader organizationName={organization.name} />

      {isArchived && <ArchivedBanner />}

      <OrganizationForm organization={organization} />

      {isOwner && currentOrganizationMembers.length > 1 && (
        <TransferOwnershipSection
          onTransferClick={() => setShowTransferModal(true)}
        />
      )}

      <DangerZone
        organization={organization}
        isOwner={isOwner}
        isArchived={isArchived}
        currentOrganizationMembers={currentOrganizationMembers}
      />

      <TransferOwnershipModal
        isOpen={showTransferModal}
        onClose={() => {
          setShowTransferModal(false);
          setSelectedMemberId(null);
        }}
        members={currentOrganizationMembers.filter(
          (member) => member.role !== "owner"
        )}
        selectedMemberId={selectedMemberId}
        onSelectMember={setSelectedMemberId}
      />
    </div>
  );
}
