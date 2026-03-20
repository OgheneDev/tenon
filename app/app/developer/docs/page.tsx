"use client";

import { useState } from "react";
import {
  Copy,
  Check,
  Key,
  Users,
  Activity,
  Shield,
  FileText,
  ChevronDown,
  ChevronRight,
  Terminal,
  AlertTriangle,
  Info,
  HelpCircle,
} from "lucide-react";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ??
  "https://api.tenon.dev";

function CodeBlock({
  code,
  language = "bash",
}: {
  code: string;
  language?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="bg-black border border-neutral-800 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-800">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest">
            {language}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-neutral-600 hover:text-white transition-colors"
          >
            {copied ? (
              <Check className="w-3 h-3 text-emerald-500" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="px-4 py-4 text-xs text-neutral-300 font-mono overflow-x-auto leading-relaxed whitespace-pre">
          {code}
        </pre>
      </div>
    </div>
  );
}

function Callout({
  type,
  title,
  children,
}: {
  type: "warning" | "info" | "success" | "critical";
  title: string;
  children: React.ReactNode;
}) {
  const config = {
    warning: {
      bg: "bg-amber-500/5 border-amber-500/20",
      title: "text-amber-400",
      icon: AlertTriangle,
      iconColor: "text-amber-400",
    },
    info: {
      bg: "bg-blue-500/5 border-blue-500/20",
      title: "text-blue-400",
      icon: Info,
      iconColor: "text-blue-400",
    },
    success: {
      bg: "bg-emerald-500/5 border-emerald-500/20",
      title: "text-emerald-400",
      icon: Check,
      iconColor: "text-emerald-400",
    },
    critical: {
      bg: "bg-red-500/5 border-red-500/20",
      title: "text-red-400",
      icon: AlertTriangle,
      iconColor: "text-red-400",
    },
  };

  const c = config[type];

  return (
    <div className={`p-4 border rounded-xl space-y-1.5 ${c.bg}`}>
      <div className="flex items-center gap-2">
        <c.icon className={`w-3.5 h-3.5 shrink-0 ${c.iconColor}`} />
        <p className={`text-xs font-bold ${c.title}`}>{title}</p>
      </div>
      <div className="text-xs text-neutral-400 pl-5 space-y-1">{children}</div>
    </div>
  );
}

function FAQ({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-neutral-800 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-neutral-900/30 hover:bg-neutral-900/50 transition-colors text-left gap-3"
      >
        <div className="flex items-center gap-2">
          <HelpCircle className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
          <span className="text-sm text-neutral-300">{question}</span>
        </div>
        {open ? (
          <ChevronDown className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-4 py-3 border-t border-neutral-800 text-xs text-neutral-400 leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}

function Section({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: any;
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div
      id={id}
      className="border border-neutral-800 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-5 bg-neutral-900/40 hover:bg-neutral-900/60 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-black border border-neutral-800 rounded-lg">
            <Icon className="w-4 h-4 text-emerald-500" />
          </div>
          <h2 className="text-base font-bold text-white">{title}</h2>
        </div>
        {open ? (
          <ChevronDown className="w-4 h-4 text-neutral-500" />
        ) : (
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        )}
      </button>
      {open && (
        <div className="px-6 py-6 space-y-6 border-t border-neutral-800">
          {children}
        </div>
      )}
    </div>
  );
}

function Param({
  name,
  type,
  required,
  description,
}: {
  name: string;
  type: string;
  required?: boolean;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 py-3 border-b border-neutral-800/50 last:border-0">
      <code className="text-xs text-emerald-400 font-mono shrink-0 mt-0.5">
        {name}
      </code>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[10px] font-mono text-neutral-600">{type}</span>
          {required && (
            <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">
              required
            </span>
          )}
        </div>
        <p className="text-xs text-neutral-500">{description}</p>
      </div>
    </div>
  );
}

function Endpoint({
  method,
  path,
}: {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  path: string;
}) {
  const colors = {
    GET: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    POST: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    PUT: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    PATCH: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    DELETE: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="flex items-center gap-3 font-mono text-sm">
      <span
        className={`text-[10px] font-bold px-2 py-1 rounded border ${colors[method]}`}
      >
        {method}
      </span>
      <code className="text-neutral-300">
        {BASE_URL}/api/v1{path}
      </code>
    </div>
  );
}

export default function DocsPage() {
  const sections = [
    { id: "how-it-works", label: "How it works", icon: Info },
    { id: "authentication", label: "Authentication", icon: Key },
    { id: "plans", label: "Customer Plans", icon: FileText },
    { id: "customers", label: "Customers", icon: Users },
    { id: "usage", label: "Usage Recording", icon: Activity },
    { id: "feature-gating", label: "Feature Gating", icon: Shield },
    { id: "faq", label: "FAQ", icon: HelpCircle },
  ];

  return (
    <div className="space-y-8 max-w-4xl">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Terminal className="w-5 h-5 text-emerald-500" />
          <h2 className="text-xs font-bold text-emerald-500 uppercase tracking-[0.2em]">
            Integration Guide
          </h2>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
        <p className="text-neutral-500 mt-2 text-sm max-w-xl">
          Everything you need to integrate Tenon into your backend. All requests
          are server-side — never expose your API key on the client.
        </p>
      </header>

      {/* Quick nav */}
      <div className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-400 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
          >
            <s.icon className="w-3 h-3" />
            {s.label}
          </a>
        ))}
      </div>

      {/* How it works */}
      <Section id="how-it-works" icon={Info} title="How Tenon works">
        <p className="text-sm text-neutral-400">
          Before integrating, it's important to understand what Tenon does and
          what it doesn't do. This prevents incorrect assumptions about
          automatic behavior.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-3">
            <p className="text-xs font-bold text-emerald-400">
              ✓ What Tenon handles
            </p>
            <ul className="text-xs text-neutral-400 space-y-1.5">
              <li>• Storing your plan definitions and feature limits</li>
              <li>• Recording usage events your backend reports</li>
              <li>• Answering whether a customer can access a feature</li>
              <li>• Tracking cumulative usage per billing period</li>
              <li>• Firing alert emails when usage thresholds are hit</li>
              <li>• Resetting usage counters when a plan is changed</li>
            </ul>
          </div>
          <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl space-y-3">
            <p className="text-xs font-bold text-red-400">
              ✗ What Tenon does NOT handle
            </p>
            <ul className="text-xs text-neutral-400 space-y-1.5">
              <li>• Automatically blocking requests at the limit</li>
              <li>• Charging your customers or processing payments</li>
              <li>• Detecting usage on its own — you must report it</li>
              <li>• Downgrading customers when payment fails</li>
              <li>• Enforcing limits without you calling the feature check</li>
              <li>• Managing Stripe subscriptions for your customers</li>
            </ul>
          </div>
        </div>

        <Callout type="critical" title="Tenon does not auto-block requests">
          <p>
            The usage endpoint always records regardless of the current limit.
            Tenon is a ledger — it counts what you report. The enforcement is
            your responsibility. You must call the feature check endpoint before
            every gated action and handle the response in your own code.
          </p>
        </Callout>

        <div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            The correct integration pattern
          </p>
          <CodeBlock
            language="typescript"
            code={`// Every gated action in your backend should follow this pattern:

async function handleGatedAction(userId: string) {
  // Step 1 — Ask Tenon if the user is allowed
  const { data } = await tenon.get(\`/customers/\${userId}/features/api_calls\`);

  // Step 2 — YOU enforce the decision in your own code
  if (!data.canAccess) {
    throw new Error(data.reason); // "Limit reached" or "Not on plan"
  }

  // Step 3 — Do the actual work
  const result = await yourBusinessLogic();

  // Step 4 — Report to Tenon AFTER success (not before)
  await tenon.post(\`/customers/\${userId}/usage\`, {
    eventType: "api_calls",
    quantity: 1,
  });

  return result;
}

// If you skip step 1, users can exceed their limits.
// If you record in step 4 before step 3, failed operations still consume quota.`}
          />
        </div>

        <Callout
          type="info"
          title="Tenon does not handle your customers' payments"
        >
          <p>
            Tenon manages entitlements — what a customer is allowed to do based
            on their plan. Payment processing is separate and entirely your
            responsibility. Use Stripe, Paddle, or any provider you prefer. When
            a payment succeeds or fails, you call Tenon to update the customer's
            plan accordingly.
          </p>
        </Callout>
      </Section>

      {/* Authentication */}
      <Section id="authentication" icon={Key} title="Authentication">
        <p className="text-sm text-neutral-400">
          Pass your API key in the{" "}
          <code className="text-emerald-400 text-xs bg-neutral-900 px-1.5 py-0.5 rounded">
            x-api-key
          </code>{" "}
          header on every request. Generate keys from the{" "}
          <a
            href="/app/developer/api-keys"
            className="text-emerald-500 hover:underline"
          >
            API Keys
          </a>{" "}
          page.
        </p>
        <CodeBlock
          language="typescript"
          code={`const TENON_API_KEY = process.env.TENON_API_KEY; // tn_your_key_here
const TENON_BASE_URL = "${BASE_URL}/api/v1";

const tenon = axios.create({
  baseURL: TENON_BASE_URL,
  headers: {
    "x-api-key": TENON_API_KEY,
    "Content-Type": "application/json",
  },
});`}
        />
        <Callout type="warning" title="Never expose your API key client-side">
          <p>
            Your API key authenticates your entire organization. All Tenon calls
            must be made from your backend server. If a key is compromised,
            revoke it immediately from the API Keys page and generate a new one.
          </p>
        </Callout>
      </Section>

      {/* Customer Plans */}
      <Section id="plans" icon={FileText} title="Customer Plans">
        <p className="text-sm text-neutral-400">
          Define the plans your customers subscribe to. Plans contain feature
          limits that Tenon uses when answering feature check requests.
        </p>

        <Callout
          type="info"
          title="Plans are created by you, not your customers"
        >
          <p>
            You define your plans once during your setup. Your customers never
            interact with Tenon directly — they interact with your product, and
            your backend calls Tenon on their behalf.
          </p>
        </Callout>

        <div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Create a plan
          </p>
          <Endpoint method="POST" path="/customer-plans" />
          <div className="mt-4 space-y-0 border border-neutral-800 rounded-xl overflow-hidden">
            <Param
              name="key"
              type="string"
              required
              description='Unique plan identifier e.g. "hobby", "pro", "business"'
            />
            <Param
              name="name"
              type="string"
              required
              description="Display name for the plan"
            />
            <Param
              name="features"
              type="object"
              required
              description="Map of feature keys to limits. null = unlimited, number = hard cap, omit key = blocked on this plan entirely."
            />
          </div>
        </div>

        <CodeBlock
          language="typescript"
          code={`await tenon.post("/customer-plans", {
  key: "hobby",
  name: "Hobby",
  features: {
    api_calls: 1000,   // hard cap — feature check returns false after 1000
    exports: 10,       // hard cap
    // advanced_analytics not listed = blocked entirely on this plan
  },
});

await tenon.post("/customer-plans", {
  key: "pro",
  name: "Pro",
  features: {
    api_calls: null,           // null = unlimited, never blocked by usage
    exports: null,
    advanced_analytics: null,  // now available on this plan
  },
});`}
        />

        <Callout
          type="info"
          title="Updating a plan affects all existing customers immediately"
        >
          <p>
            When you call PATCH on a plan's features, every customer on that
            plan gets the new limits on their next feature check. There is no
            migration needed. Use this to adjust limits without touching
            individual customers.
          </p>
        </Callout>

        <div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Update plan limits
          </p>
          <Endpoint method="PATCH" path="/customer-plans/:planKey" />
          <CodeBlock
            language="typescript"
            code={`// Double the hobby plan's api_calls limit
await tenon.patch("/customer-plans/hobby", {
  features: {
    api_calls: 2000,
    exports: 10,
  },
});
// All hobby customers automatically get 2000 calls from now on`}
          />
        </div>
      </Section>

      {/* Customers */}
      <Section id="customers" icon={Users} title="Customers">
        <p className="text-sm text-neutral-400">
          Register your users with Tenon using your own user ID as{" "}
          <code className="text-emerald-400 text-xs bg-neutral-900 px-1.5 py-0.5 rounded">
            externalId
          </code>
          . You never need to store Tenon's internal IDs.
        </p>

        <Callout type="info" title="When to create a customer in Tenon">
          <p>
            Create the Tenon customer record after your user signs up and after
            any payment is confirmed — not before. For free plans create it
            immediately on signup. For paid plans create it inside your Stripe
            webhook handler after <code>checkout.session.completed</code> fires.
            This ensures you never grant access without a confirmed payment.
          </p>
        </Callout>

        <div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Register a customer
          </p>
          <Endpoint method="POST" path="/customers" />
          <div className="mt-4 space-y-0 border border-neutral-800 rounded-xl overflow-hidden">
            <Param
              name="externalId"
              type="string"
              required
              description="Your own user ID. Used as the lookup key for all future requests."
            />
            <Param
              name="planKey"
              type="string"
              required
              description="Which plan to assign. Must match a plan you have already created."
            />
            <Param
              name="email"
              type="string"
              description="Customer email (optional)"
            />
            <Param
              name="name"
              type="string"
              description="Customer name (optional)"
            />
            <Param
              name="metadata"
              type="object"
              description="Any extra data you want to store alongside this customer."
            />
          </div>
        </div>

        <CodeBlock
          language="typescript"
          code={`// Free plan — create Tenon customer immediately on signup
app.post("/signup", async (req, res) => {
  const user = await db.users.create({ email: req.body.email });

  await tenon.post("/customers", {
    externalId: user.id,  // your DB user ID
    email: user.email,
    planKey: "hobby",
  });

  res.json({ user });
});

// Paid plan — create Tenon customer only after payment confirmed
// In your Stripe webhook handler:
if (event.type === "checkout.session.completed") {
  const { userId, planKey } = event.data.object.metadata;

  await tenon.post("/customers", {
    externalId: userId,
    planKey, // the plan they actually paid for
  });
}`}
        />

        <div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Upgrade or downgrade a customer
          </p>
          <Endpoint method="PUT" path="/customers/:externalId/plan" />
          <Callout type="info" title="Plan changes reset the billing period">
            <p>
              When you update a customer's plan, their usage counter resets
              immediately. The next feature check will be evaluated against
              their new plan's limits with zero usage. Call this after a
              successful payment upgrade or after a failed payment forces a
              downgrade.
            </p>
          </Callout>
          <CodeBlock
            language="typescript"
            code={`// After successful upgrade payment
await tenon.put(\`/customers/\${userId}/plan\`, { planKey: "pro" });

// After failed payment / cancellation — downgrade back to free
await tenon.put(\`/customers/\${userId}/plan\`, { planKey: "hobby" });`}
          />
        </div>
      </Section>

      {/* Usage Recording */}
      <Section id="usage" icon={Activity} title="Usage Recording">
        <p className="text-sm text-neutral-400">
          Report usage events to Tenon after your users perform actions. Tenon
          accumulates these events and uses the total when answering feature
          check requests.
        </p>

        <Callout
          type="critical"
          title="The usage endpoint never blocks — it only records"
        >
          <p>
            Calling{" "}
            <code className="text-neutral-300">POST /customers/:id/usage</code>{" "}
            will always succeed and record the event regardless of whether the
            customer is over their limit. It is a ledger, not a gatekeeper. If
            you want to enforce limits you must call the feature check endpoint
            yourself before the action. See the Feature Gating section.
          </p>
        </Callout>

        <div>
          <Endpoint method="POST" path="/customers/:externalId/usage" />
          <div className="mt-4 space-y-0 border border-neutral-800 rounded-xl overflow-hidden">
            <Param
              name="eventType"
              type="string"
              required
              description='The feature key being consumed. Must match a key in the customer plan e.g. "api_calls"'
            />
            <Param
              name="quantity"
              type="number"
              description="Units to record. Defaults to 1. Use higher values for batch operations."
            />
            <Param
              name="idempotencyKey"
              type="string"
              description="Unique key to prevent double-counting on network retries. Recommended for all production usage."
            />
          </div>
        </div>

        <CodeBlock
          language="typescript"
          code={`// Record AFTER the operation succeeds — never before
const result = await yourOperation();

await tenon.post(\`/customers/\${userId}/usage\`, {
  eventType: "api_calls",
  quantity: 1,
  idempotencyKey: \`op-\${result.id}\`, // prevents double-count on retry
});

// Batch operation consuming multiple units at once
await tenon.post(\`/customers/\${userId}/usage\`, {
  eventType: "api_calls",
  quantity: 50, // this single request consumed 50 units
});`}
        />

        <Callout type="warning" title="Record usage after success, not before">
          <p>
            If you record usage before the operation and the operation fails,
            the customer has consumed quota for nothing. Always record after a
            successful result. Use idempotency keys so that if your server
            crashes after the operation but before recording, a retry won't
            double-count.
          </p>
        </Callout>

        <div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Check remaining quota
          </p>
          <Endpoint method="GET" path="/customers/:externalId/limits" />
          <CodeBlock
            language="typescript"
            code={`const { data } = await tenon.get(\`/customers/\${userId}/limits\`);

// Response:
// {
//   planKey: "hobby",
//   periodStart: "2024-01-01T00:00:00Z",
//   limits: [
//     { feature: "api_calls", limit: 1000, used: 847, remaining: 153, percentUsed: 85 },
//     { feature: "exports",   limit: 10,   used: 3,   remaining: 7,   percentUsed: 30 }
//   ]
// }`}
          />
        </div>
      </Section>

      {/* Feature Gating */}
      <Section id="feature-gating" icon={Shield} title="Feature Gating">
        <p className="text-sm text-neutral-400">
          Check whether a customer can access a feature before allowing the
          action. This is the enforcement point — Tenon checks both plan
          eligibility and current usage in a single call.
        </p>

        <Callout
          type="critical"
          title="You must call this yourself — Tenon does not auto-enforce"
        >
          <p>
            Tenon does not sit in front of your API and intercept requests. It
            is not a proxy or a firewall. You are responsible for calling this
            endpoint before every gated action and handling the response. If you
            don't call it, limits are not enforced.
          </p>
        </Callout>

        <div>
          <Endpoint
            method="GET"
            path="/customers/:externalId/features/:featureKey"
          />
        </div>

        <CodeBlock
          language="typescript"
          code={`app.post("/export-data", async (req, res) => {
  const { userId } = req.auth;

  // 1. Check with Tenon first
  const { data } = await tenon.get(\`/customers/\${userId}/features/exports\`);

  // 2. YOU handle the response — Tenon doesn't block automatically
  if (!data.canAccess) {
    return res.status(403).json({
      message: data.reason,
      upgradeRequired: true,
    });
  }

  // 3. Do the work
  const file = await exportData(userId);

  // 4. Record usage after success
  await tenon.post(\`/customers/\${userId}/usage\`, {
    eventType: "exports",
    quantity: 1,
  });

  res.json({ file });
});`}
        />

        <div>
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            All possible responses
          </p>
          <CodeBlock
            language="typescript"
            code={`// ✅ Allowed — unlimited plan
{ canAccess: true, limit: null, currentPlan: "pro" }

// ✅ Allowed — under limit
{ canAccess: true, limit: 1000, used: 847, remaining: 153, currentPlan: "hobby" }

// ❌ Feature not on this plan at all
{
  canAccess: false,
  reason: "Feature not available on hobby plan",
  currentPlan: "hobby"
}

// ❌ Usage limit reached
{
  canAccess: false,
  reason: "Monthly exports limit reached (10)",
  limit: 10,
  used: 10,
  currentPlan: "hobby"
}

// ❌ Customer is inactive (deactivated)
{
  canAccess: false,
  reason: "Customer account is inactive"
}`}
          />
        </div>

        <Callout
          type="success"
          title="Recommended pattern — check, act, record"
        >
          <p>
            Always follow this sequence: check the feature first, perform the
            action only if allowed, then record usage after success. This
            ensures limits are enforced and customers are only charged quota for
            actions that actually completed.
          </p>
        </Callout>
      </Section>

      {/* FAQ */}
      <Section id="faq" icon={HelpCircle} title="Frequently asked questions">
        <div className="space-y-3">
          <FAQ question="Does Tenon automatically block my users when they hit their limit?">
            <p>
              No. Tenon does not sit in front of your API and does not intercept
              any requests. It records usage when you report it and answers
              feature check requests when you ask. You are responsible for
              calling{" "}
              <code className="text-emerald-400">
                GET /customers/:id/features/:key
              </code>{" "}
              before every gated action and blocking the request yourself if
              Tenon returns{" "}
              <code className="text-neutral-300">canAccess: false</code>.
            </p>
          </FAQ>

          <FAQ question="Does Tenon handle payments for my customers?">
            <p>
              No. Tenon manages entitlements — what a customer is allowed to do
              based on their plan. Payments are handled entirely by you using
              Stripe, Paddle, or any provider you choose. When a payment
              succeeds or fails you call Tenon to update the customer's plan
              accordingly via{" "}
              <code className="text-emerald-400">PUT /customers/:id/plan</code>.
            </p>
          </FAQ>

          <FAQ question="What happens if I call the usage endpoint when a customer is over their limit?">
            <p>
              It records the event anyway. The usage endpoint always writes
              regardless of current usage. This is intentional — the enforcement
              is your responsibility via the feature check endpoint. If you want
              to prevent over-usage you must check before the action, not rely
              on the usage endpoint to refuse.
            </p>
          </FAQ>

          <FAQ question="When does the usage counter reset?">
            <p>
              Usage is counted from the customer's{" "}
              <code className="text-emerald-400">currentPeriodStart</code>{" "}
              timestamp. This resets automatically whenever you call{" "}
              <code className="text-emerald-400">PUT /customers/:id/plan</code>.
              There is currently no automatic monthly reset — you are
              responsible for calling the plan update endpoint to reset the
              period at the start of each billing cycle.
            </p>
          </FAQ>

          <FAQ question="What if my user is on a free plan and I want them to stay blocked after hitting the limit?">
            <p>
              Call{" "}
              <code className="text-emerald-400">
                GET /customers/:id/features/:key
              </code>{" "}
              before every action. Once usage exceeds the plan limit, this
              endpoint returns{" "}
              <code className="text-neutral-300">canAccess: false</code> for
              every subsequent check until the period resets or the plan is
              upgraded. Block the request in your own code when you receive that
              response.
            </p>
          </FAQ>

          <FAQ question="Do my customers interact with Tenon directly?">
            <p>
              No. Your customers only interact with your product. Your backend
              server calls Tenon on their behalf using your API key. Your
              customers never see Tenon, never authenticate with Tenon, and
              never know it exists.
            </p>
          </FAQ>

          <FAQ question="What happens if Tenon is down when I call the feature check?">
            <p>
              You should handle this in your own code. We recommend wrapping
              Tenon calls in a try/catch and deciding your own fallback policy —
              either fail open (allow the action) or fail closed (block it).
              Most teams fail open for read operations and fail closed for
              expensive ones. Log the failure and alert so you can investigate.
            </p>
          </FAQ>

          <FAQ question="Can I create customers before they choose a plan?">
            <p>
              Technically yes but not recommended. Every customer requires a
              planKey at creation. If you want a pre-plan state, create a "free"
              or "unactivated" plan with no features and assign that. Then
              update to the real plan after payment is confirmed.
            </p>
          </FAQ>
        </div>
      </Section>
    </div>
  );
}
