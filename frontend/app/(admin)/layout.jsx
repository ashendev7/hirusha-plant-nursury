"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, Leaf, Users, LogOut } from "lucide-react";

const menu = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Plant Management", href: "/admin/plants", icon: Leaf },
  { name: "User Management", href: "/admin/users", icon: Users },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true); // ⭐ ADD

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token && pathname !== "/admin/login") {
      router.replace("/admin/login"); // better than push
    } else {
      setCheckingAuth(false); // allow render
    }
  }, [pathname, router]);

  // 🚫 STOP UI FROM RENDERING BEFORE AUTH CHECK
  if (checkingAuth) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-green-800 to-emerald-900 text-white p-6 flex flex-col">
        <h1 className="text-xl font-bold mb-10">🌿 Hirusha Admin</h1>

        <nav className="flex-1 space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition ${
                  active ? "bg-white/20 shadow" : "hover:bg-white/10"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <button className="mt-6 flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition font-semibold">
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
