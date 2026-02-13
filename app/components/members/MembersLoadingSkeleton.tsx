export default function MembersLoadingSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="flex justify-between items-center">
        <div>
          <div className="h-8 w-48 bg-neutral-800 rounded mb-2"></div>
          <div className="h-4 w-64 bg-neutral-800 rounded"></div>
        </div>
        <div className="h-10 w-32 bg-neutral-800 rounded-lg"></div>
      </div>
      <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-black/20">
        <div className="p-4 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-neutral-800 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-neutral-800 rounded"></div>
                  <div className="h-3 w-24 bg-neutral-800 rounded"></div>
                </div>
              </div>
              <div className="h-6 w-20 bg-neutral-800 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
