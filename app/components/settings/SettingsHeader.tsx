interface SettingsHeaderProps {
  organizationName: string;
}

export default function SettingsHeader({
  organizationName,
}: SettingsHeaderProps) {
  return (
    <header>
      <h1 className="text-3xl font-bold tracking-tight text-white">
        Organization Settings
      </h1>
      <p className="text-neutral-500 mt-2">
        Manage your workspace identity and global preferences for{" "}
        <span className="text-emerald-500 font-mono text-sm">
          {organizationName}
        </span>
        .
      </p>
    </header>
  );
}
