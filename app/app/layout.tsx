"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Code2,
  CreditCard,
  Activity,
  ShieldCheck,
  UserCircle,
  Menu,
  LogOut,
  ChevronDown,
  Check,
  Plus,
} from "lucide-react";
import { useAuthStore, useOrganizationStore } from "../stores";
import { LoadingScreen } from "../components/layout/LoadingScreen";

const navigation = [
  { name: "Overview", href: "/app", icon: LayoutDashboard },
  {
    name: "Organization",
    href: "/app/org",
    icon: Building2,
    children: [
      { name: "Settings", href: "/app/org/settings" },
      { name: "Members", href: "/app/org/members" },
      { name: "Invitations", href: "/app/org/invites" },
    ],
  },
  {
    name: "Developer",
    href: "/app/developer/api-keys",
    icon: Code2,
    children: [
      { name: "API keys", href: "/app/developer/api-keys" },
      { name: "Documentation", href: "/app/developer/docs" },
    ],
  },
  {
    name: "Usage",
    href: "/app/usage",
    icon: Activity,
    children: [
      { name: "Overview", href: "/app/usage" },
      { name: "Event Logs", href: "/app/usage/events" },
    ],
  },
  {
    name: "Billing",
    href: "/app/billing/overview",
    icon: CreditCard,
  },
  {
    name: "Security",
    href: "/app/security",
    icon: ShieldCheck,
  },
  {
    name: "Account",
    href: "/app/account",
    icon: UserCircle,
    children: [
      { name: "Profile", href: "/app/account/profile" },
      { name: "Security", href: "/app/account/security" },
    ],
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const { authUser } = useAuthStore();
  const {
    organization,
    userOrganizations,
    fetchUserOrganizations,
    setOrganization,
  } = useOrganizationStore();

  useEffect(() => {
    let mounted = true;

    const initializeDashboard = async () => {
      // Don't proceed if no auth user
      if (!authUser) {
        if (mounted) setIsLoading(false);
        return;
      }

      try {
        // Fetch organizations for the user
        await fetchUserOrganizations();
      } catch (error) {
        console.error("Failed to initialize dashboard:", error);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    initializeDashboard();

    return () => {
      mounted = false;
    };
  }, [authUser, fetchUserOrganizations]);

  // Show loading while initializing
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Don't render if no user (should be redirected by ClientLayout, but just in case)
  if (!authUser) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-transparent">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-black/40 backdrop-blur-md border-r border-neutral-800/50 
        transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-7 h-7 bg-emerald-500 rounded flex items-center justify-center">
                <div className="w-3.5 h-3.5 bg-black rounded-sm" />
              </div>
              <span className="text-lg font-bold tracking-tight">Tenon</span>
            </Link>
          </div>

          {/* ORG SWITCHER SECTION */}
          <div className="p-4 relative">
            <button
              onClick={() => setShowOrgDropdown(!showOrgDropdown)}
              className="w-full flex items-center justify-between p-2 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-all"
            >
              <div className="flex items-center gap-2 truncate">
                <div className="w-6 h-6 rounded bg-emerald-500 shrink-0 flex items-center justify-center text-[10px] font-bold text-black uppercase">
                  {organization?.name ? organization.name.substring(0, 2) : "O"}
                </div>
                <span className="text-sm font-bold text-white truncate">
                  {organization?.name || "Select Org"}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-neutral-500 transition-transform ${
                  showOrgDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {showOrgDropdown && (
              <div className="absolute top-full left-4 right-4 mt-2 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl z-50 overflow-hidden">
                <div className="py-2 max-h-60 overflow-y-auto">
                  {userOrganizations.map((org) => (
                    <button
                      key={org.id}
                      onClick={() => {
                        setOrganization(org);
                        setShowOrgDropdown(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-2 hover:bg-neutral-800 text-sm transition-colors"
                    >
                      <span
                        className={
                          organization?.id === org.id
                            ? "text-emerald-500 font-bold"
                            : "text-neutral-400"
                        }
                      >
                        {org.name}
                      </span>
                      {organization?.id === org.id && (
                        <Check className="w-4 h-4 text-emerald-500" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="border-t border-neutral-800 p-2">
                  <button className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-bold text-neutral-400 hover:text-white transition-colors">
                    <Plus className="w-3.5 h-3.5" /> Create New Org
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar pb-4">
            {navigation.map((item) => {
              // Fixed active state logic
              let isActive = false;

              if (item.href === "/app") {
                // For Overview, only match exact "/app" path
                isActive = pathname === "/app";
              } else if (item.children) {
                // For items with children, check if any child route matches
                isActive = item.children.some(
                  (child) =>
                    pathname === child.href ||
                    pathname.startsWith(child.href + "/"),
                );
              } else {
                // For items without children, check exact match or starts with
                isActive =
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/");
              }

              return (
                <div key={item.name} className="space-y-1">
                  <Link
                    href={item.children ? item.children[0].href : item.href}
                    className={`
                      flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                      ${
                        isActive
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "text-neutral-400 hover:text-white hover:bg-neutral-900/50"
                      }
                    `}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Link>

                  {/* Nested Sub-menu */}
                  {item.children && isActive && (
                    <div className="ml-4 pl-4 border-l border-neutral-800/50 space-y-1 my-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className={`
                            block px-3 py-1.5 text-xs rounded-md transition-colors
                            ${
                              pathname === sub.href
                                ? "text-emerald-500 font-semibold bg-emerald-500/5"
                                : "text-neutral-500 hover:text-neutral-300"
                            }
                          `}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Bottom Profile Section */}
          <div className="p-4 border-t border-neutral-800/50">
            <button
              onClick={() => {
                // Add logout functionality here
                useAuthStore.getState().logout();
              }}
              className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-rose-500/10 group transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-[10px] font-bold text-neutral-400">
                  {authUser?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">
                    {authUser?.name || "User"}
                  </p>
                  <p className="text-[10px] text-neutral-500 leading-none mt-1">
                    {authUser?.email || ""}
                  </p>
                </div>
              </div>
              <LogOut className="w-4 h-4 text-neutral-500 group-hover:text-rose-500 transition-colors" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b border-neutral-800/50 bg-black/50 backdrop-blur-md">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-neutral-400" />
          </button>
          <span className="text-sm font-bold tracking-tight">Tenon</span>
          <div className="w-6" />
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
