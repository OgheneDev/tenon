import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    features: [
      "1 organization",
      "2 users",
      "Basic feature gating",
      "Flat subscriptions",
      "5,000 feature checks / month",
      "Community support",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$19",
    features: [
      "Everything in Free",
      "50,000 feature checks / month",
      "Usage metering",
      "Webhooks",
      "Audit logs (7 days)",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    features: [
      "Everything in Pro",
      "250,000 feature checks / month",
      "Role-based access (RBAC)",
      "Audit logs (30 days)",
      "Priority support",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: [
      "Unlimited usage",
      "Custom limits & contracts",
      "Dedicated support",
      "SLA & compliance",
      "On-prem / VPC options",
    ],
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">
          Simple, usage-based pricing
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-2xl border transition-all ${
                tier.highlighted
                  ? "border-emerald-500 bg-neutral-900 scale-105"
                  : "border-neutral-800 bg-black"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[10px] font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-lg font-medium text-neutral-400 mb-2">
                {tier.name}
              </h3>

              <div className="text-4xl font-bold mb-6">
                {tier.price}
                {tier.price !== "Custom" && (
                  <span className="text-sm font-normal text-neutral-500">
                    /mo
                  </span>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((f, fi) => (
                  <li
                    key={fi}
                    className="flex items-center gap-3 text-sm text-neutral-300"
                  >
                    <Check className="w-4 h-4 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 cursor-pointer font-semibold rounded-xl text-sm transition ${
                  tier.highlighted
                    ? "bg-emerald-500 text-black hover:bg-emerald-400"
                    : "bg-neutral-800 text-white hover:bg-neutral-700"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
