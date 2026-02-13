export default function AuditPage() {
  const logs = [
    {
      event: "api_key.rotated",
      actor: "john@acme.com",
      ip: "192.168.1.1",
      status: "Success",
      time: "2 mins ago",
    },
    {
      event: "member.invited",
      actor: "sarah@acme.com",
      ip: "104.22.1.8",
      status: "Success",
      time: "1 hour ago",
    },
    {
      event: "login.failed",
      actor: "unknown",
      ip: "212.14.0.9",
      status: "Warning",
      time: "4 hours ago",
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
      <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-black/20">
        {logs.map((log, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-4 border-b border-neutral-900 hover:bg-neutral-900/20 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  log.status === "Success"
                    ? "bg-emerald-500 shadow-[0_0_8px_#10b981]"
                    : "bg-rose-500 shadow-[0_0_8px_#f43f5e]"
                }`}
              />
              <div>
                <p className="text-sm font-mono font-bold text-white uppercase">
                  {log.event}
                </p>
                <p className="text-xs text-neutral-500">
                  {log.actor} • {log.ip}
                </p>
              </div>
            </div>
            <p className="text-xs text-neutral-600 font-mono">{log.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
