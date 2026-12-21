import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Link2,
  MessageSquareText,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const trackingBenefits = [
  {
    icon: Link2,
    title: "Share a simple tracking link",
    description:
      "Give customers a secure link to check their order status anytime.",
    color: "emerald",
  },
  {
    icon: RefreshCcw,
    title: "Keep progress up to date",
    description:
      "When your team updates production, customers can see the latest progress and status.",
    color: "cyan",
  },
  {
    icon: MessageSquareText,
    title: "Send customer-facing updates",
    description:
      "Share important messages without exposing internal notes or team discussions.",
    color: "blue",
  },
];

const trackingSteps = [
  {
    title: "Order confirmed",
    status: "Completed",
    state: "completed",
  },
  {
    title: "Production started",
    status: "Completed",
    state: "completed",
  },
  {
    title: "Production",
    status: "In progress",
    state: "active",
  },
];

export function TrackingSection() {
  return (
    <section
      id="tracking"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.05] py-24 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10rem] top-1/3 size-[34rem] rounded-full bg-emerald-500/[0.07] blur-[130px]" />
        <div className="absolute left-[-15rem] bottom-0 size-[25rem] rounded-full bg-cyan-500/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main content */}
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1.5">
              <Sparkles className="size-3.5 text-emerald-300" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Better customer experience
              </span>
            </div>

            <h2 className="mt-6 text-2xl font-semibold leading-[1.1] tracking-[-0.04em] text-white sm:text-4xl">
              Keep customers updated.
              <span className="mt-1 block text-slate-500">
                Without repeated follow-ups.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
              Give every customer a secure tracking link where they can follow
              their order progress, see the latest updates, and stay informed
              without needing a QUFO account.
            </p>

            {/* Benefits */}
            <div className="mt-9 space-y-6">
              {trackingBenefits.map((benefit) => {
                const Icon = benefit.icon;

                const iconColors = {
                  emerald: "bg-emerald-400/10 text-emerald-300",
                  cyan: "bg-cyan-400/10 text-cyan-300",
                  blue: "bg-blue-400/10 text-blue-300",
                };

                return (
                  <div key={benefit.title} className="flex gap-4">
                    <div
                      className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        iconColors[benefit.color as keyof typeof iconColors]
                      }`}
                    >
                      <Icon className="size-[18px]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {benefit.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Supporting trust message */}
            <div className="mt-8 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="size-4 shrink-0 text-emerald-400" />
              No customer account or registration required.
            </div>
          </div>

          {/* Right: Tracking mockup */}
          <div className="relative">
            <div className="absolute inset-x-10 bottom-[-2rem] h-24 rounded-full bg-emerald-400/10 blur-[70px]" />

            <div className="relative rounded-[1.75rem] border border-white/[0.10] bg-white/[0.035] p-2 shadow-[0_30px_100px_rgba(0,0,0,.5)] backdrop-blur-xl sm:rounded-[2rem] sm:p-3">
              <div className="overflow-hidden rounded-[1.35rem] border border-white/[0.06] bg-[#081421] sm:rounded-[1.5rem]">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-600">
                      Order Tracking
                    </p>

                    <h3 className="mt-1 text-sm font-semibold text-white sm:text-base">
                      Tarpaulin Printing
                    </h3>
                  </div>

                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300">
                    In Production
                  </div>
                </div>

                {/* Progress */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-slate-500">Current progress</p>

                      <div className="mt-1 text-4xl font-semibold tracking-tight text-white">
                        70%
                      </div>
                    </div>

                    <CheckCircle2 className="size-7 text-emerald-400" />
                  </div>

                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                  </div>

                  {/* Latest update */}
                  <div className="mt-7 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                    <div className="flex items-center gap-2">
                      <MessageSquareText className="size-3.5 text-cyan-400" />

                      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                        Latest update
                      </p>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Your order is currently in production and is progressing
                      as scheduled.
                    </p>
                  </div>

                  {/* Timeline */}
                  <div className="mt-7 space-y-5">
                    {trackingSteps.map((step) => {
                      const completed = step.state === "completed";
                      const active = step.state === "active";

                      return (
                        <div
                          key={step.title}
                          className="flex items-center gap-3"
                        >
                          <div
                            className={`size-2.5 shrink-0 rounded-full ${
                              completed
                                ? "bg-emerald-400"
                                : "bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,.7)]"
                            }`}
                          />

                          <div className="flex flex-1 items-center justify-between gap-3">
                            <span
                              className={`text-sm ${
                                active
                                  ? "font-medium text-white"
                                  : "text-slate-300"
                              }`}
                            >
                              {step.title}
                            </span>

                            <span
                              className={`text-xs ${
                                active
                                  ? "font-medium text-cyan-300"
                                  : "text-slate-600"
                              }`}
                            >
                              {step.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Customer view indicator */}
                  <div className="mt-7 flex items-center gap-2 border-t border-white/[0.06] pt-5">
                    <ShieldCheck className="size-4 text-emerald-400" />

                    <span className="text-xs text-slate-500">
                      Secure customer tracking view
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating indicator */}
            <div className="absolute -left-5 top-1/2 hidden -translate-y-1/2 lg:block">
              <div className="flex size-11 items-center justify-center rounded-full border border-emerald-400/20 bg-[#07111f] shadow-xl">
                <ArrowRight className="size-5 text-emerald-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Conversion CTA */}
        <div className="relative mt-24 max-w-4xl mx-auto overflow-hidden rounded-[2rem] border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.08] via-white/[0.025] to-cyan-400/[0.05] px-6 py-10 text-center sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-emerald-400/[0.07] blur-[90px]" />

          <div className="relative">
            <div className="mx-auto flex size-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
              <BarChart3 className="size-5 text-emerald-300" />
            </div>

            <h3 className="mx-auto mt-5 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Give your customers a better experience.
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Spend less time answering status inquiries and more time growing
              your business. Keep every customer and every job connected with
              QUFO.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#04120f] shadow-[0_8px_30px_rgba(16,185,129,.18)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Start Your Free 30-Day Trial
                <ArrowRight className="size-4" />
              </a>

              <a
                href="#features"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] px-6 py-3 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
              >
                Explore All Features
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                30-day free trial
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                No credit card required
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                Quick setup
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
