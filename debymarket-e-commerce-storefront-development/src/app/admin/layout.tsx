import Link from "next/link";
import type { ReactNode } from "react";

export const metadata = {
  title: "Admin — Debymarket",
};

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/orders", label: "Commandes", icon: "" },
  { href: "/admin/products", label: "Produits", icon: "️" },
  { href: "/admin/analytics", label: "Analytics", icon: "" },
  { href: "/", label: "Voir la boutique", icon: "" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-ink-950 text-white min-h-screen p-6 fixed">
          <Link href="/admin" className="flex items-center gap-2 mb-8">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center font-bold">
              D
            </div>
            <span className="font-display text-lg font-semibold">Debymarket</span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded ml-1">Admin</span>
          </Link>
          <nav className="space-y-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </aside>
        {/* Main */}
        <main className="flex-1 ml-64 p-8">{children}</main>
      </div>
    </div>
  );
}
