"use client";

import { authStore } from "@/lib/storage";
import { LayoutDashboard, List, LogOut, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/listings", label: "Listings", icon: List },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = () => {
    authStore.logout();
    router.replace("/admin/login");
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside
        className="flex-shrink-0 md:w-60"
        style={{ background: "hsl(var(--primary))" }}
      >
        {/* Brand */}
        <div className="border-b px-5 py-5" style={{ borderColor: "hsl(0 0% 100% / 0.08)" }}>
          <Link href="/" className="text-base font-bold text-white" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic" }}>
            Watch House
          </Link>
          <p className="mt-0.5 text-xs font-medium uppercase tracking-widest" style={{ color: "hsl(43 74% 60%)" }}>Admin Panel</p>
        </div>

        {/* Nav */}
        <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
          {links.map((link) => {
            const active =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? "hsl(43 74% 50% / 0.15)" : "transparent",
                  color: active ? "hsl(43 74% 65%)" : "hsl(0 0% 100% / 0.6)",
                  borderLeft: active ? "2px solid hsl(43 74% 55%)" : "2px solid transparent",
                }}
              >
                <link.icon className="h-4 w-4 flex-shrink-0" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 md:mt-auto">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
            style={{ color: "hsl(0 0% 100% / 0.45)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "hsl(0 0% 100% / 0.9)")}
            onMouseLeave={e => (e.currentTarget.style.color = "hsl(0 0% 100% / 0.45)")}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 bg-background p-4 sm:p-6 md:p-8">{children}</main>
    </div>
  );
}
