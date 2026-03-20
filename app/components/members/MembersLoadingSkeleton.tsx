export default function MembersLoadingSkeleton() {
  return (
    <div className="space-y-8 animate-pulse px-4 sm:px-0">
      {/* Header Skeleton: Stacks on mobile, row on desktop */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div className="space-y-2">
          {/* Title */}
          <div className="h-8 w-32 sm:w-48 bg-neutral-800 rounded-md"></div>
          {/* Subtitle */}
          <div className="h-4 w-56 sm:w-64 bg-neutral-800/60 rounded-md"></div>
        </div>
        {/* Invite Button: Full width on mobile */}
        <div className="h-11 sm:h-10 w-full sm:w-32 bg-neutral-800 rounded-lg"></div>
      </div>

      {/* List Container */}
      <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-black/20">
        <div className="divide-y divide-neutral-900">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              {/* User Info Section */}
              <div className="flex items-center gap-3">
                {/* Avatar: Larger on mobile to match the card design */}
                <div className="w-10 h-10 sm:w-8 sm:h-8 bg-neutral-800 rounded-full shrink-0"></div>
                <div className="space-y-2">
                  {/* Name */}
                  <div className="h-4 w-28 bg-neutral-800 rounded"></div>
                  {/* Email */}
                  <div className="h-3 w-40 bg-neutral-800/40 rounded"></div>
                </div>
              </div>

              {/* Metadata Section: Role and Date */}
              <div className="flex justify-between items-center sm:justify-end gap-6 border-t border-neutral-900/50 pt-4 sm:border-0 sm:pt-0">
                {/* Role Badge */}
                <div className="h-6 w-16 bg-neutral-800 rounded-md"></div>
                {/* Joined Date (hidden on tiny screens, shown on desktop) */}
                <div className="hidden sm:block h-4 w-20 bg-neutral-800/60 rounded"></div>
                {/* Action Placeholder */}
                <div className="h-8 w-8 bg-neutral-800/20 rounded-lg hidden sm:block"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
