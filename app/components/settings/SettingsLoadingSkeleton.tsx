export default function SettingsLoadingSkeleton() {
  return (
    <div className="space-y-10 animate-pulse">
      <header>
        <div className="h-9 w-64 bg-neutral-800/50 rounded-lg" />
        <div className="h-5 w-96 bg-neutral-800/50 rounded-lg mt-2" />
      </header>

      <section className="space-y-6 max-w-2xl">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="h-4 w-24 bg-neutral-800/50 rounded" />
            <div className="h-11 w-full bg-neutral-800/50 rounded-xl" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-32 bg-neutral-800/50 rounded" />
            <div className="h-11 w-full bg-neutral-800/50 rounded-xl" />
          </div>
        </div>
        <div className="h-11 w-32 bg-neutral-800/50 rounded-xl" />
      </section>

      <section className="pt-10 border-t border-neutral-900">
        <div className="h-6 w-32 bg-neutral-800/50 rounded mb-4" />
        <div className="h-24 w-full bg-neutral-800/50 rounded-2xl" />
      </section>
    </div>
  );
}
