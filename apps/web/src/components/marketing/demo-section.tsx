import { ArrowRight, CheckCircle2, Clock3, MonitorPlay } from "lucide-react";

export function DemoSection() {
  return (
    <section
      id="demo"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.05] py-24 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.06] blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.07] shadow-[0_0_30px_rgba(34,211,238,.08)]">
            <MonitorPlay className="size-6 text-cyan-300" />
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Product Demo
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            See How QUFO Turns Quotations Into Completed Jobs.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Watch how QUFO takes a customer from quotation to approval,
            production, payment, and completion - without juggling spreadsheets
            or disconnected tools.
          </p>

          {/* Demo Information */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 sm:text-sm">
            <span className="flex items-center gap-2">
              <Clock3 className="size-4 text-emerald-400" />
              About 5 minutes
            </span>

            <span className="flex items-center gap-2">
              <MonitorPlay className="size-4 text-cyan-400" />
              Real QUFO workflow
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-blue-400" />
              No sign-up required to watch
            </span>
          </div>
        </div>

        {/* Video Container */}
        <div className="relative mx-auto mt-12 max-w-4xl">
          {/* Video Glow */}
          <div className="absolute inset-x-[12%] bottom-[-2rem] h-24 rounded-full bg-cyan-400/[0.08] blur-[90px]" />

          <div className="relative overflow-hidden rounded-[1.25rem] border border-white/[0.10] bg-white/[0.035] p-1.5 shadow-[0_30px_100px_rgba(0,0,0,.55)] backdrop-blur-xl sm:rounded-[1.75rem] sm:p-2.5">
            <div className="overflow-hidden rounded-[1rem] border border-white/[0.07] bg-black sm:rounded-[1.25rem]">
              {/* Browser Top Bar */}
              <div className="flex h-8 items-center border-b border-white/[0.06] bg-[#091522] px-3 sm:h-10 sm:px-4">
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-white/10 sm:size-2.5" />
                  <span className="size-2 rounded-full bg-white/10 sm:size-2.5" />
                  <span className="size-2 rounded-full bg-white/10 sm:size-2.5" />
                </div>

                <div className="mx-auto hidden rounded-lg border border-white/[0.05] bg-black/10 px-10 py-1 text-[10px] text-slate-600 sm:block">
                  qufo.im
                </div>
              </div>

              {/* Actual Product Video */}
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/dashboard_3.png"
                className="aspect-video w-full bg-black object-contain"
              >
                <source
                  src="/videos/QUFO_Product_Walkthrough_final.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video element.
              </video>
            </div>
          </div>
        </div>

        {/* Conversion CTA */}
        <div className="relative mx-auto mt-20 max-w-4xl overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.09] via-cyan-400/[0.04] to-transparent px-6 py-12 text-center sm:px-12 sm:py-14">
          {/* Background Glow */}
          <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-emerald-400/[0.07] blur-3xl" />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              YOUR BUSINESS, BETTER CONNECTED
            </p>

            <h3 className="mx-auto mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to simplify the way you run your business?
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Start managing customers, creating professional quotations,
              tracking jobs, and collecting payments - all from one connected
              workspace.
            </p>

            {/* Primary CTA */}
            <div className="mt-8">
              <a
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/10 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Start Your 30-Day Free Trial
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                No credit card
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
