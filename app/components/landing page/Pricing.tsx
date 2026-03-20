import { Check, X } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Explore the platform at no cost",
    features: [
      { text: "1,000 API calls / month", included: true },
      { text: "3 team seats", included: true },
      { text: "7-day audit log retention", included: true },
      { text: "2 API keys", included: true },
      { text: "Data export", included: false },
      { text: "Priority support", included: false },
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    description: "For growing teams shipping fast",
    features: [
      { text: "50,000 API calls / month", included: true },
      { text: "10 team seats", included: true },
      { text: "90-day audit log retention", included: true },
      { text: "10 API keys", included: true },
      { text: "Data export", included: true },
      { text: "Priority support", included: false },
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$149",
    description: "For larger organizations",
    features: [
      { text: "Unlimited API calls", included: true },
      { text: "Unlimited team seats", included: true },
      { text: "365-day audit log retention", included: true },
      { text: "Unlimited API keys", included: true },
      { text: "Data export", included: true },
      { text: "Priority support", included: true },
    ],
    cta: "Start 14-day trial",
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Custom contracts and dedicated support",
    features: [
      { text: "Unlimited everything", included: true },
      { text: "Custom seat limits", included: true },
      { text: "Custom data retention", included: true },
      { text: "Unlimited API keys", included: true },
      { text: "Data export", included: true },
      { text: "Dedicated support", included: true },
      { text: "SLA & compliance", included: true },
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto">
            Start free. Upgrade when you need more. Paid plans include a 14-day
            free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-2xl border transition-all flex flex-col ${
                tier.highlighted
                  ? "border-emerald-500 bg-neutral-900 shadow-[0_0_60px_-10px_rgba(16,185,129,0.15)]"
                  : "border-neutral-800 bg-black"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[10px] font-bold px-3 py-1 rounded-full tracking-wider">
                  MOST POPULAR
                </span>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">
                  {tier.name}
                </h3>
                <p className="text-xs text-neutral-500">{tier.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold">{tier.price}</span>
                {tier.price !== "Custom" && (
                  <span className="text-sm font-normal text-neutral-500 ml-1">
                    / month
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f, fi) => (
                  <li
                    key={fi}
                    className={`flex items-center gap-3 text-sm ${
                      f.included ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {f.included ? (
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-neutral-700 shrink-0" />
                    )}
                    {f.text}
                  </li>
                ))}
              </ul>

              <Link href={"/signup"}>
                <button
                  className={`w-full py-3 cursor-pointer font-medium rounded-xl text-sm transition ${
                    tier.highlighted
                      ? "bg-emerald-500 text-black hover:bg-emerald-400"
                      : tier.name === "Enterprise"
                        ? "bg-neutral-900 text-white border border-neutral-700 hover:border-neutral-500"
                        : "bg-neutral-800 text-white hover:bg-neutral-700"
                  }`}
                >
                  {tier.cta}
                </button>
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-neutral-600 text-sm mt-10">
          All plans include usage metering, feature gating, multi-tenant org
          management, and audit logs.{" "}
        </p>
      </div>
    </section>
  );
}
