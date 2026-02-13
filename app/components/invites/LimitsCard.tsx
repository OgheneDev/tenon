import { UserPlus } from "lucide-react";
import { useOrganizationStore } from "@/app/stores";

const LimitsCard = () => {
  const { inviteLimits } = useOrganizationStore();
  if (!inviteLimits) {
    return null;
  }
  return (
    <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h3 className="font-medium">Invitation Limits</h3>
              <p className="text-sm text-neutral-500">
                Based on your organization's seat count
              </p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-emerald-400">
            {inviteLimits.remainingSeats || 0}
          </div>
          <div className="text-sm text-neutral-500">seats available</div>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-neutral-400">Seat Usage</span>
          <span className="font-medium">
            {inviteLimits.currentSeats || 0} / {inviteLimits.maxSeats || 0}
          </span>
        </div>
        <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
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

      {!inviteLimits.canInvite && inviteLimits.reason && (
        <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">
          {inviteLimits.reason}
        </div>
      )}
    </div>
  );
};

export default LimitsCard;
