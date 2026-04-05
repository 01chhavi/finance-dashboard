"use client";

import { Moon, Sun, Shield, Eye, Menu } from "lucide-react";
import { useFinanceStore } from "@/store/useFinanceStore";
import { Role } from "@/types";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { TrendingUp, LayoutDashboard, ArrowLeftRight, Lightbulb } from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { label: "Insights", href: "/insights", icon: Lightbulb },
];

export default function Header() {
  const { role, darkMode, setRole, toggleDarkMode } = useFinanceStore();
  const [mounted, setMounted] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle("dark", darkMode);
    }
  }, [darkMode, mounted]);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 md:px-6 h-14 flex items-center justify-between gap-4">
        {/* Mobile logo + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setMobileNavOpen((v) => !v)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <Menu size={18} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center">
              <TrendingUp size={12} className="text-white" />
            </div>
            <span className="font-bold text-sm text-slate-900 dark:text-white">FinTrack</span>
          </div>
        </div>

        {/* Desktop page title spacer */}
        <div className="hidden md:block" />

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Role switcher */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
            <button
              onClick={() => setRole("viewer")}
              className={clsx(
                "flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-all duration-150",
                role === "viewer"
                  ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              <Eye size={12} />
              Viewer
            </button>
            <button
              onClick={() => setRole("admin")}
              className={clsx(
                "flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-all duration-150",
                role === "admin"
                  ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              <Shield size={12} />
              Admin
            </button>
          </div>

          {/* Dark mode */}
          {mounted && (
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              title="Toggle dark mode"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile nav drawer */}
      {mobileNavOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-black/40" onClick={() => setMobileNavOpen(false)}>
          <nav
            className="w-56 bg-white dark:bg-slate-800 h-full px-3 py-6 flex flex-col gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-3 mb-6">
              <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center">
                <TrendingUp size={14} className="text-white" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white">FinTrack</span>
            </div>
            {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileNavOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
                  )}
                >
                  <Icon size={16} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
