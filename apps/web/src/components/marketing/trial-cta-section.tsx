import Link from "next/link";
import {
  ArrowRight,
  Check,
  Globe2,
  MapPin,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

const includedFeatures = [
  "Customer management",
  "Professional quotations",
  "Online quotation approval",
  "Job & production tracking",
  "Payments & balance tracking",
  "Customer tracking links",
  "Dashboard & reports",
  "Business settings",
];

const trustItems = [
  "No credit card required",
  "No setup fee",
  "Cancel anytime",
];

export function TrialCtaSection() {
  return (
    <section
      id="pricing"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.05] py-24 sm:py-32"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.07] blur-[140px]" />

        <div className="absolute right-[-10rem] top-[15%] size-72 rounded-full bg-cyan-500/[0.05] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-4 py-2 text-xs font-medium text-emerald-300">
            <Sparkles className="size-3.5" />
            Early Access Pricing
          </div>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            One plan. Everything you need.
            <span className="block text-slate-500">
              Start free. Grow with QUFO.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Get full access to every QUFO feature with a 30-day free trial. No
            complicated plans, no upfront payment. Just one connected workspace
            for your business.
          </p>
        </div>

        {/* Pricing card */}
        <div className="mx-auto mt-12 max-w-2xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-b from-emerald-400/[0.07] via-[#091b20] to-[#091522] p-6 shadow-[0_40px_100px_rgba(0,0,0,.45)] sm:p-8">
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-emerald-400/10 blur-[90px]" />

            <div className="relative">
              {/* Plan header */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-400/10">
                      <Zap className="size-4 text-emerald-300" />
                    </div>

                    <div>
                      <p className="text-base font-semibold text-white">
                        QUFO Business
                      </p>

                      <p className="mt-0.5 text-xs text-slate-500">
                        One complete business workspace
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    Everything your business needs to manage customers,
                    quotations, jobs, and payments.
                  </p>
                </div>

                <div className="w-fit shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                  30 Days Free
                </div>
              </div>

              {/* Trial highlight */}
              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.06] p-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10">
                  <ShieldCheck className="size-5 text-emerald-300" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Start with 30 days completely free.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Full feature access from day one. No credit card required.
                  </p>
                </div>
              </div>

              {/* Pricing */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {/* Philippines */}
                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.055] p-5 transition duration-300 hover:border-emerald-400/35">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                    <MapPin className="size-3.5 text-emerald-400" />
                    Philippines
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                      ₱499
                    </span>

                    <span className="text-sm text-slate-500">/ month</span>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    Local monthly pricing
                  </p>
                </div>

                {/* International */}
                <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.035] p-5 transition duration-300 hover:border-cyan-400/30">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                    <Globe2 className="size-3.5 text-cyan-400" />
                    International
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                      $9
                    </span>

                    <span className="text-sm text-slate-500">/ month</span>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    International monthly pricing
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                Your first 30 days are free. Billing starts only after your free
                trial.
              </p>

              <div className="my-8 h-px bg-white/[0.07]" />

              {/* Included features */}
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                    Everything included
                  </p>

                  <span className="text-xs font-medium text-emerald-300">
                    All features unlocked
                  </span>
                </div>

                <div className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                  {includedFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex min-w-0 items-start gap-2.5 text-sm text-slate-300"
                    >
                      <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10">
                        <Check className="size-3 text-emerald-300" />
                      </div>

                      <span className="leading-5">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary CTA */}
              <Link
                href="/register"
                className="group mt-9 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-4 text-sm font-bold text-[#04110d] shadow-[0_0_40px_rgba(52,211,153,.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 hover:shadow-[0_0_45px_rgba(52,211,153,.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#091522]"
              >
                Start Your 30-Day Free Trial
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Trust indicators */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                {trustItems.map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-1.5 text-xs text-slate-500"
                  >
                    <Check className="size-3 text-emerald-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Early access reassurance */}
          <div className="mt-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-5 text-center">
            <div className="mx-auto flex size-9 items-center justify-center rounded-xl bg-emerald-400/[0.07]">
              <Sparkles className="size-4 text-emerald-300" />
            </div>

            <p className="mt-3 text-sm font-semibold text-slate-300">
              Get in early. Build better with QUFO.
            </p>

            <p className="mx-auto mt-2 max-w-lg text-xs leading-6 text-slate-500">
              Join us during Early Access and get full access to QUFO while we
              continue improving the platform with feedback from real
              businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
