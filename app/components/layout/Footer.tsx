import { Github, Twitter, Linkedin } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  Product: [
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
    { name: "Docs", path: "/docs" },
    { name: "API Reference", path: "/docs/api" },
  ],
  Developers: [
    { name: "Getting Started", path: "/docs/getting-started" },
    { name: "Authentication", path: "/docs/authentication" },
    { name: "Webhooks", path: "/docs/webhooks" },
    { name: "SDKs", path: "/docs/sdks" },
  ],
  Legal: [
    { name: "Privacy", path: "/privacy" },
    { name: "Terms", path: "/terms" },
    { name: "Security", path: "/security" },
  ],
};

const socialLinks = [
  {
    icon: <Twitter className="w-5 h-5" />,
    label: "Twitter",
    href: "https://twitter.com/tenon",
  },
  {
    icon: <Github className="w-5 h-5" />,
    label: "GitHub",
    href: "https://github.com/tenon",
  },
  {
    icon: <Linkedin className="w-5 h-5" />,
    label: "LinkedIn",
    href: "https://linkedin.com/company/tenon",
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-neutral-800 bg-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-black rounded-sm" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">
                  Tenon
                </span>
              </Link>
            </div>
            <p className="text-neutral-400 mb-8 max-w-xs leading-relaxed">
              Composable billing, subscriptions, feature gating, and usage
              metering for SaaS backends.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-center text-neutral-400 hover:border-emerald-500 hover:text-emerald-500 transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
                {category}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.path}
                      className="text-neutral-400 hover:text-emerald-400 text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-neutral-500">
          <span>© {new Date().getFullYear()} Tenon. Built in public.</span>

          <div className="flex gap-6">
            <Link
              href="https://github.com/tenon"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-500 transition-colors"
            >
              GitHub
            </Link>
            <Link
              href="/docs"
              className="hover:text-emerald-500 transition-colors"
            >
              Docs
            </Link>
            <Link
              href="/status"
              className="hover:text-emerald-500 transition-colors"
            >
              Status
            </Link>
            <Link
              href="/contact"
              className="hover:text-emerald-500 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
