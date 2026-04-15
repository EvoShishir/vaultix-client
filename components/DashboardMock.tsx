"use client";

import Image from "next/image";
import { useState } from "react";

const bars = [42, 68, 55, 82, 63, 90, 74, 58, 86, 70, 94, 80];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const sidebarItems = [
  { icon: "⬡", label: "Dashboard", active: true },
  { icon: "↗", label: "Revenue" },
  { icon: "◈", label: "Transactions" },
  { icon: "◎", label: "Analytics" },
  { icon: "⊹", label: "Reports" },
];

const mgmtItems = [
  { icon: "⊕", label: "Budgets" },
  { icon: "◷", label: "Forecasts" },
  { icon: "⊛", label: "Settings" },
];

const kpis = [
  { label: "Total Revenue", value: "$284,500", delta: "+12.4%", pos: true },
  { label: "Net Profit", value: "$96,200", delta: "+8.1%", pos: true },
  { label: "Burn Rate", value: "$18,300", delta: "-3.2%", pos: false },
];

const kpis2 = [
  {
    label: "Active Customers",
    value: "4,812",
    delta: "+6.7% this month",
    pos: true,
  },
  {
    label: "Avg. Order Value",
    value: "$320",
    delta: "+2.1% vs last mo",
    pos: true,
  },
  { label: "Churn Rate", value: "2.4%", delta: "-0.3pts improved", pos: true },
];

const transactions = [
  {
    icon: "◈",
    name: "Stripe Payout",
    date: "Apr 5, 2025",
    amount: "+$12,400",
    pos: true,
  },
  {
    icon: "⊕",
    name: "AWS Invoice",
    date: "Apr 4, 2025",
    amount: "-$3,210",
    pos: false,
  },
  {
    icon: "↗",
    name: "Enterprise Sale",
    date: "Apr 3, 2025",
    amount: "+$28,000",
    pos: true,
  },
  {
    icon: "◎",
    name: "Payroll Run",
    date: "Apr 1, 2025",
    amount: "-$41,500",
    pos: false,
  },
];

const revenueChannels = [
  { label: "Enterprise", pct: 72, color: "#378ADD" },
  { label: "Mid-Market", pct: 51, color: "#1D9E75" },
  { label: "SMB", pct: 38, color: "#EF9F27" },
  { label: "Self-serve", pct: 21, color: "#D4537E" },
];

const channelStats = [
  { key: "MRR", val: "$23,708" },
  { key: "ARR Run-rate", val: "$284,500" },
  { key: "NRR", val: "114%" },
];

const teamPerformance = [
  { key: "Deals Closed", val: "48", badge: "+9 MoM", badgeType: "green" },
  { key: "Pipeline Value", val: "$1.2M" },
  { key: "Quota Attainment", val: "107%" },
  { key: "Avg. Sales Cycle", val: "18 days" },
  { key: "Win Rate", val: "63%", badge: "-2pts", badgeType: "amber" },
];

const budgetUtilization = [
  { label: "Engineering", pct: 84, color: "#378ADD" },
  { label: "Marketing", pct: 61, color: "#1D9E75" },
  { label: "Sales", pct: 92, color: "#E24B4A" },
  { label: "Operations", pct: 45, color: "#EF9F27" },
  { label: "G&A", pct: 33, color: "#7F77DD" },
];

export default function DashboardMock() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState(2);

  return (
    <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-hero">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-5 py-3.5 bg-white border-b border-border">
        <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        <div className="flex-1" />
        <div className="bg-white border border-border rounded-md px-3 py-0.5 text-[10.5px] text-muted">
          vaultix.app/dashboard
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "210px 1fr" }}>
        {/* Sidebar */}
        <div className="border-r border-border bg-white px-3.5 py-4 flex flex-col gap-1">
          <p className="text-[9px] uppercase tracking-[0.1em] text-mutedLight mb-2 pl-2 font-semibold">
            Overview
          </p>
          {sidebarItems.map(({ icon, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg cursor-pointer ${
                active
                  ? "bg-accentLight border border-borderStrong"
                  : "hover:bg-white/60"
              }`}
            >
              <span
                className={`text-sm ${active ? "text-accent" : "text-mutedLight"}`}
              >
                {icon}
              </span>
              <span
                className={`text-[12.5px] ${active ? "text-accentDark font-bold" : "text-muted"}`}
              >
                {label}
              </span>
              {active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
              )}
            </div>
          ))}

          <p className="text-[9px] uppercase tracking-[0.1em] text-mutedLight mt-4 mb-1 pl-2 font-semibold">
            Management
          </p>
          {mgmtItems.map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg cursor-pointer hover:bg-white/60"
            >
              <span className="text-sm text-mutedLight">{icon}</span>
              <span className="text-[12.5px] text-muted">{label}</span>
            </div>
          ))}

          <div className="mt-auto p-2.5 rounded-xl bg-white border border-border">
            <div className="flex items-center gap-2">
              <Image
                src={"/male-1.webp"}
                alt="male"
                width={44}
                height={44}
                className="w-7 h-7 rounded-full object-cover"
              />
              <div>
                <p className="text-[11.5px] font-semibold text-textMain">
                  Alex Johnson
                </p>
                <p className="text-[10px] text-muted">Pro Plan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main area */}
        <div className="p-4 flex flex-col gap-3.5">
          {/* Header row */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-textMain">
                Financial Overview
              </p>
              <p className="text-[10.5px] text-muted">FY 2025 · Jan – Dec</p>
            </div>
            <div className="flex gap-1.5">
              {["1W", "1M", "3M", "YTD"].map((t, i) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(i)}
                  className={`px-2.5 py-1 rounded-md text-[10.5px] border transition-all ${
                    activeTab === i
                      ? "bg-accentLight border-borderStrong text-accent font-bold"
                      : "bg-white border-border text-muted"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* KPI cards */}
          {/* <div className="grid grid-cols-3 gap-2.5">
            {kpis.map(({ label, value, delta, pos }) => (
              <div
                key={label}
                className="bg-white border border-border rounded-xl p-3"
              >
                <p className="text-[9.5px] text-muted mb-1.5">{label}</p>
                <p className="text-[17px] font-black text-textMain tracking-tight">
                  {value}
                </p>
                <p
                  className={`text-[10.5px] font-semibold mt-1 ${pos ? "text-accent" : "text-red"}`}
                >
                  {delta} vs last yr
                </p>
              </div>
            ))}
          </div> */}

          {/* KPI cards row 2 */}
          <div className="grid grid-cols-3 gap-2.5">
            {kpis2.map(({ label, value, delta, pos }) => (
              <div
                key={label}
                className="bg-white border border-border rounded-xl p-3"
              >
                <p className="text-[9.5px] text-muted mb-1.5">{label}</p>
                <p className="text-[17px] font-black text-textMain tracking-tight">
                  {value}
                </p>
                <p
                  className={`text-[10.5px] font-semibold mt-1 ${pos ? "text-accent" : "text-red"}`}
                >
                  {delta}
                </p>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-white border border-border rounded-xl p-3.5">
            <p className="text-[10.5px] text-muted mb-2.5">Monthly Revenue</p>
            <div className="flex items-end gap-1.5 h-24">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 h-full flex items-end cursor-pointer"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div
                    className="w-full rounded-t-[3px] transition-all duration-200"
                    style={{
                      height: `${h}%`,
                      background:
                        hovered === i
                          ? "#0BA86E"
                          : i === 11
                            ? "linear-gradient(to top, #0BA86E, #0BA86ECC)"
                            : "linear-gradient(to top, rgba(11,168,110,0.38), rgba(11,168,110,0.18))",
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-1.5 mt-1.5">
              {months.map((m, i) => (
                <div
                  key={i}
                  className="flex-1 text-center text-[8.5px] text-mutedLight"
                >
                  {m}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom sections */}
          <div className="grid grid-cols-2 gap-3.5">
            {/* Recent Transactions */}
            <div className="bg-white border border-border rounded-xl p-3.5">
              <p className="text-[10.5px] text-muted mb-3">
                Recent Transactions
              </p>
              <div className="space-y-3">
                {transactions.map(({ icon, name, date, amount, pos }) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 pb-2 border-b border-border last:border-b-0"
                  >
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs ${pos ? "bg-accentLight text-accent" : "bg-red-50 text-red"}`}
                    >
                      {icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-[12px] font-medium text-textMain">
                        {name}
                      </p>
                      <p className="text-[9px] text-mutedLight">{date}</p>
                    </div>
                    <p
                      className={`text-[12px] font-medium ${pos ? "text-accent" : "text-red"}`}
                    >
                      {amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue by Channel */}
            <div className="bg-white border border-border rounded-xl p-3.5">
              <p className="text-[10.5px] text-muted mb-3">
                Revenue by Channel
              </p>
              <div className="space-y-3 mb-4">
                {revenueChannels.map(({ label, pct, color }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-[11px] text-muted w-16 flex-shrink-0">
                      {label}
                    </span>
                    <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-textMain w-8 text-right">
                      {pct}%
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 space-y-2">
                {channelStats.map(({ key, val }) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-[11px] text-muted">{key}</span>
                    <span className="text-[12px] font-medium text-textMain">
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance and Budget */}
          {/* <div className="grid grid-cols-2 gap-3.5"> */}
          {/* Team Performance */}
          {/* <div className="bg-white border border-border rounded-xl p-3.5">
              <p className="text-[10.5px] text-muted mb-3">Team Performance</p>
              <div className="space-y-2">
                {teamPerformance.map(({ key, val, badge, badgeType }) => (
                  <div
                    key={key}
                    className="flex justify-between items-center pb-2 border-b border-border last:border-b-0"
                  >
                    <span className="text-[11px] text-muted">{key}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-medium text-textMain">
                        {val}
                      </span>
                      {badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                            badgeType === "green"
                              ? "bg-green-50 text-green-700"
                              : badgeType === "amber"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-gray-50 text-gray-700"
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div> */}

          {/* Budget Utilization */}
          {/* <div className="bg-white border border-border rounded-xl p-3.5">
              <p className="text-[10.5px] text-muted mb-3">
                Budget Utilization
              </p>
              <div className="space-y-3">
                {budgetUtilization.map(({ label, pct, color }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-[11px] text-muted w-16 flex-shrink-0">
                      {label}
                    </span>
                    <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-textMain w-8 text-right">
                      {pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
