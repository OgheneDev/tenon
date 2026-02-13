interface InvitationsHeaderProps {
  organizationName?: string;
  pendingCount: number;
}

export default function InvitationsHeader({
  organizationName,
  pendingCount,
}: InvitationsHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Invitations</h1>
        <p className="text-neutral-500">
          Pending invitations for{" "}
          <span className="text-emerald-500">{organizationName}</span>
          {pendingCount > 0 && (
            <span className="ml-2 text-neutral-400">
              {pendingCount} pending
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
