"use client";

import { formatNumberToCurrency } from "@/app/utils/formatNumberToCurrency";
import {
  AlertCircle,
  FolderKanban,
  LayoutDashboard,
  ReceiptText,
  RefreshCw,
  Settings,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWallet } from "../wallet/hooks/useWallet";

export const Sidebar = () => {
  const activePage = usePathname();

  const { wallet } = useWallet();

  const menuItems = [
    { page: "/dashboard/portal", name: "Dashboard", icon: LayoutDashboard },
    { page: "/dashboard/projects", name: "Projects", icon: FolderKanban },
    {
      page: "/dashboard/withdrawal-request",
      name: "Payout requests",
      icon: ReceiptText,
    },
    { page: "/dashboard/settings", name: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col justify-between hidden lg:flex h-full pt-8 pb-6 px-4 shrink-0">
      <div className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.page;
          return (
            <Link
              href={item.page}
              key={item.page}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive
                  ? "bg-magenta-50 text-brand-primary"
                  : "text-gray-500 hover:bg-gray-55/40 hover:text-brand-primary"
              }`}
            >
              <Icon
                className={`w-[20px] h-[20px] transition-transform group-hover:scale-110 ${isActive ? "text-brand-primary" : "text-gray-400 group-hover:text-brand-primary"}`}
              />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto space-y-4">
        {/* Sleek Design Wallet Balance Footer */}
        <div className="p-4 bg-gray-50/80 rounded-2xl space-y-2 border border-gray-100">
          <div className="text-[10px] font-bold uppercase tracking-wider mb-2">
            Wallet Balances
          </div>

          {wallet.isLoading ? (
            <div
              aria-busy="true"
              aria-label="Loading wallet balances"
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="h-3 w-24 rounded bg-gray-200 animate-pulse" />
                <span className="h-3 w-20 rounded bg-gray-200 animate-pulse" />
              </div>
              <div className="flex items-center justify-between border-t border-gray-200/40 pt-1.5">
                <span className="h-3 w-28 rounded bg-gray-200 animate-pulse" />
                <span className="h-3 w-16 rounded bg-gray-200 animate-pulse" />
              </div>
            </div>
          ) : wallet.isError ? (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 p-2.5"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-rose-900">
                    Wallet balances unavailable
                  </p>
                  <p className="mt-0.5 text-[10px] leading-relaxed text-rose-700">
                    Refresh to try again.
                  </p>
                  <button
                    type="button"
                    onClick={() => void wallet.refetch()}
                    disabled={wallet.isFetching}
                    className="mt-2 inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-white px-2.5 text-[10px] font-bold text-rose-800 ring-1 ring-inset ring-rose-200 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <RefreshCw
                      aria-hidden="true"
                      className={`h-3 w-3 ${wallet.isFetching ? "animate-spin" : ""}`}
                    />
                    {wallet.isFetching ? "Refreshing" : "Retry"}
                  </button>
                </div>
              </div>
            </div>
          ) : !wallet.data ? (
            <div className="rounded-xl border border-dashed border-gray-200 bg-white/70 px-3 py-3 text-center">
              <p className="text-[11px] font-semibold text-gray-700">
                No wallet balance available
              </p>
              <p className="mt-0.5 text-[10px] text-gray-500">
                Refresh to check again.
              </p>
              <button
                type="button"
                onClick={() => void wallet.refetch()}
                disabled={wallet.isFetching}
                className="mt-2 inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 text-[10px] font-bold text-brand-primary transition hover:bg-magenta-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={`h-3 w-3 ${wallet.isFetching ? "animate-spin" : ""}`}
                />
                {wallet.isFetching ? "Refreshing" : "Refresh"}
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Naira (NGN):</span>
                <span className="font-bold text-gray-900 font-display">
                  {formatNumberToCurrency(wallet.data.available.NGN, "NGN")}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-gray-200/40 pt-1.5">
                <span className="text-gray-500 font-medium">
                  Dollars (USD):
                </span>
                <span className="font-bold text-brand-primary font-mono">
                  {formatNumberToCurrency(wallet.data.available.USD, "USD")}
                </span>
              </div>
            </div>
          )}

          <Link
            href={"/dashboard/wallet"}
            className="mt-3.5 w-full py-2 px-2 bg-white border border-[#c026d3]/30 text-brand-primary hover:bg-brand-primary hover:text-white rounded-lg text-xs font-bold transition-all"
          >
            Withdraw Funds
          </Link>
        </div>

        <div className="border-t border-gray-100 pt-4 px-1.5">
          <div className="flex items-center gap-2.5 bg-gradient-to-r from-amber-50/40 to-orange-50/40 p-2.5 rounded-xl border border-amber-100/30">
            <ShieldCheck className="w-4 h-4 text-brand-secondary shrink-0" />
            <div className="text-[10px] text-amber-900 font-semibold leading-relaxed">
              Locked by Mimotar smart protection.
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
