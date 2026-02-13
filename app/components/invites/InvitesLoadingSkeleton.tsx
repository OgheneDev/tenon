import React from "react";

const InvitesLoadingSkeleton = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invitations</h1>
          <div className="h-4 w-48 bg-neutral-800 rounded animate-pulse mt-2"></div>
        </div>
      </div>
      <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-black/20 p-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-neutral-800 rounded"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InvitesLoadingSkeleton;
