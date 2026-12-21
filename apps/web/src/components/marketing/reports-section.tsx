import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  PhilippinePeso,
  WalletCards,
} from "lucide-react";
import type { ComponentType } from "react";

const metrics = [
  {
    icon: BriefcaseBusiness,
    label: "Active Jobs",
    value: "18",
    detail: "+4 this month",
  },
  {
    icon: PhilippinePeso,
    label: "Revenue",
    value: "₱84,500",
    detail: "+12.4%",
  },
  {
    icon: WalletCards,
    label: "Outstanding",
    value: "₱21,300",
    detail: "6 open balances",
  },
  {
    icon: BarChart3,
    label: "Completion Rate",
    value: "92%",
    detail: "+5.2%",
  },
];

const monthlyActivity = [
  { month: "Jan", height: 36 },
  { month: "Feb", height: 48 },
  { month: "Mar", height: 42 },
  { month: "Apr", height: 68 },
  { month: "May", height: 58 },
  { month: "Jun", height: 78 },
  { month: "Jul", height: 65 },
  { month: "Aug", height: 88 },
  { month: "Sep", height: 73 },
  { month: "Oct", height: 93 },
  { month: "Nov", height: 81 },
  { month: "Dec", height: 100 },
];

const insights = [
  "Monitor active jobs and production progress.",
  "Keep track of collected payments and outstanding balances.",
  "Understand your business activity from one dashboard.",
];

export function ReportsSection() {
  return (
    <section
      id="reports"
      className="relative overflow-hidden border-y border-white/[0.05] bg-white/[0.012] py-24 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-12rem] top-1/2 size-[35rem] -translate-y-1/2 rounded-full bg-blue-500/[0.05] blur-[130px]" />
        <div className="absolute right-[-10rem] bottom-0 size-[28rem] rounded-full bg-emerald-500/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Dashboard visual */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-x-10 bottom-[-2rem] h-24 rounded-full bg-emerald-400/[0.08] blur-[70px]" />

              <div className="relative rounded-[1.75rem] border border-white/[0.09] bg-[#091522]/90 p-3 shadow-[0_30px_100px_rgba(0,0,0,.5)] backdrop-blur-xl sm:rounded-[2rem] sm:p-4">
                {/* Dashboard header */}
                <div className="mb-4 flex items-center justify-between px-1">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                      Business overview
                    </p>

                    <h3 className="mt-1 text-sm font-semibold text-white">
                      Dashboard
                    </h3>
                  </div>

                  <span className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-[10px] text-slate-400">
                    Sample data
                  </span>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  {metrics.map((metric) => (
                    <MetricCard
                      key={metric.label}
                      icon={metric.icon}
                      label={metric.label}
                      value={metric.value}
                      detail={metric.detail}
                    />
                  ))}
                </div>

                {/* Activity chart */}
                <div className="mt-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-slate-500">
                        Business activity
                      </p>

                      <p className="mt-1 text-sm font-semibold text-white">
                        Monthly overview
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      Activity
                    </div>
                  </div>

                  {/* Chart bars */}
                  <div className="relative mt-7">
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-5">
                      {[1, 2, 3].map((line) => (
                        <div
                          key={line}
                          className="border-t border-dashed border-white/[0.05]"
                        />
                      ))}
                    </div>

                    <div className="relative flex h-36 items-end gap-1.5 sm:gap-2">
                      {monthlyActivity.map((item) => (
                        <div
                          key={item.month}
                          className="group relative flex h-full flex-1 items-end"
                        >
                          <div
                            className="w-full rounded-t-md bg-gradient-to-t from-emerald-500/20 to-emerald-400/75 transition duration-300 group-hover:from-emerald-400/50 group-hover:to-cyan-400"
                            style={{ height: `${item.height}%` }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex justify-between text-[9px] text-slate-600 sm:text-[10px]">
                      {monthlyActivity.map((item) => (
                        <span key={item.month}>{item.month}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom insight */}
                <div className="mt-3 flex items-center gap-3 rounded-2xl border border-emerald-400/10 bg-emerald-400/[0.04] p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10">
                    <CheckCircle2 className="size-4 text-emerald-300" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-white">
                      Everything in one place
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Jobs, payments, and business performance at a glance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Business visibility
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.04em] text-white sm:text-5xl">
              Know your business.
              <span className="mt-1 block text-slate-500">
                Make better decisions.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
              Get a clearer picture of your business with one centralized
              dashboard. Monitor jobs, revenue, collected payments, and
              outstanding balances without checking multiple records.
            </p>

            <div className="mt-8 space-y-5">
              {insights.map((insight) => (
                <div key={insight} className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/10">
                    <CheckCircle2 className="size-3.5 text-emerald-300" />
                  </div>

                  <p className="text-sm leading-6 text-slate-400">{insight}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-emerald-400/30 pl-4">
              <p className="text-sm leading-6 text-slate-500">
                Less time gathering information. More time understanding your
                business and moving it forward.
              </p>
            </div>
          </div>
        </div>

        {/* Conversion CTA */}
        <div className="relative mt-24 max-w-4xl mx-auto overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.035] via-white/[0.02] to-emerald-400/[0.06] px-6 py-10 text-center sm:px-12 sm:py-12">
          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-emerald-400/[0.06] blur-[90px]" />

          <div className="relative">
            <div className="mx-auto flex size-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
              <BarChart3 className="size-5 text-emerald-300" />
            </div>

            <h3 className="mx-auto mt-5 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Bring your entire business into focus.
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Start managing your customers, quotations, jobs, and payments from
              one connected workspace.
            </p>

            <div className="mt-7">
              <a
                href="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#04120f] shadow-[0_8px_30px_rgba(16,185,129,.18)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Start Your Free 30-Day Trial
                <ArrowRight className="size-4" />
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                No credit card required
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                Quick setup
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                30-day free trial
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type MetricCardProps = {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  detail: string;
};

function MetricCard({ icon: Icon, label, value, detail }: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition duration-300 hover:border-emerald-400/20 hover:bg-white/[0.04] sm:rounded-3xl sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/[0.08]">
          <Icon className="size-4 text-emerald-300" />
        </div>

        <span className="text-right text-[9px] leading-4 text-emerald-300 sm:text-[11px]">
          {detail}
        </span>
      </div>

      <p className="mt-5 text-[10px] uppercase tracking-[0.12em] text-slate-500 sm:text-xs">
        {label}
      </p>

      <p className="mt-1 break-words text-xl font-semibold tracking-tight text-white sm:text-2xl">
        {value}
      </p>
    </div>
  );
}
