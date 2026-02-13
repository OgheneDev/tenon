import { AlertCircle } from "lucide-react";

export default function ArchivedBanner() {
  return (
    <div className="p-4 border border-amber-500/20 bg-amber-500/5 rounded-xl flex items-center gap-3">
      <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
      <div className="flex-1">
        <p className="font-semibold text-amber-500">
          This organization is archived
        </p>
        <p className="text-sm text-neutral-400">
          API keys are disabled and members cannot access this workspace.
        </p>
      </div>
    </div>
  );
}
