import { CreditCard, ExternalLink, CheckCircle2 } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold tracking-tight">
        Billing & Subscription
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-3xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-xs mb-4">
              Current Plan
            </h2>
            <p className="text-4xl font-extrabold mb-2">Pro Scale</p>
            <p className="text-neutral-400 mb-8 max-w-sm">
              You are currently on the Pro tier with metered usage billing
              enabled.
            </p>
            <button className="bg-emerald-500 text-black px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-400 transition-all flex items-center gap-2">
              Manage in Stripe <ExternalLink className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
        </div>

        <div className="p-8 bg-neutral-900/20 border border-neutral-800 rounded-3xl space-y-4">
          <h3 className="font-bold text-white">Plan Includes</h3>
          <ul className="space-y-3">
            {[
              "Unlimited Members",
              "Custom Audit Logs",
              "API Access",
              "99.9% Uptime",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-neutral-400"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
