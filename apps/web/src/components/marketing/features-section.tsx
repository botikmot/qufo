import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Link2,
  UsersRound,
  WalletCards,
} from "lucide-react";

const features = [
  {
    icon: UsersRound,
    title: "Customer Management",
    description:
      "Keep customer profiles, company details, contact information, and transaction history organized in one accessible workspace.",
  },
  {
    icon: FileText,
    title: "Professional Quotations",
    description:
      "Create professional quotations with products, quantities, pricing, discounts, taxes, and terms. Everything your customers need to make a decision.",
  },
  {
    icon: CheckCircle2,
    title: "Online Customer Approval",
    description:
      "Share secure quotation links so customers can review, approve, or request changes without creating an account.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Job & Production Tracking",
    description:
      "Turn approved quotations into jobs. Monitor priorities, deadlines, production progress, and job completion from one place.",
  },
  {
    icon: WalletCards,
    title: "Payments & Balances",
    description:
      "Record deposits, partial payments, and completed transactions while QUFO keeps track of outstanding customer balances.",
  },
  {
    icon: Link2,
    title: "Customer Tracking Links",
    description:
      "Give customers a convenient way to follow their job progress online, reducing repetitive status inquiries and follow-ups.",
  },
  {
    icon: BarChart3,
    title: "Dashboard & Reports",
    description:
      "Get a clearer picture of your business with visibility into active jobs, quotations, payment activity, and outstanding balances.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.05] py-24 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[40%] h-[32rem] w-[48rem] -translate-x-1/2 rounded-full bg-blue-500/[0.05] blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-emerald-500/[0.035] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Built for your business
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-white sm:text-5xl">
            Everything your business needs
            <span className="block text-slate-500">to get work done.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            From managing customers and creating quotations to tracking jobs and
            payments, QUFO keeps your business operations organized in one
            connected workspace.
          </p>
        </div>

        {/* Feature cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="
                  group relative flex h-full flex-col overflow-hidden
                  rounded-3xl border border-white/[0.07]
                  bg-white/[0.025] p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-emerald-400/25
                  hover:bg-white/[0.045]
                  hover:shadow-[0_15px_45px_rgba(16,185,129,0.05)]
                "
              >
                {/* Decorative glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-emerald-400/[0.035] blur-3xl transition group-hover:bg-emerald-400/[0.09]" />

                <div className="relative">
                  {/* Icon */}
                  <div className="flex size-11 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.07] transition duration-300 group-hover:border-emerald-400/25 group-hover:bg-emerald-400/[0.12]">
                    <Icon className="size-5 text-emerald-300" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Conversion CTA */}
        <div className="relative max-w-4xl mx-auto mt-16 overflow-hidden rounded-[2rem] border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.09] via-[#0B1921] to-cyan-400/[0.06] px-6 py-12 text-center sm:px-12 sm:py-14">
          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-emerald-400/[0.07] blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-cyan-400/[0.06] blur-[100px]" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.08]">
              <CheckCircle2 className="size-6 text-emerald-300" />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Ready to get started?
            </p>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Bring your entire workflow together.
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Spend less time managing disconnected tools and more time growing
              your business. Start organizing your customer transactions with
              QUFO today.
            </p>

            {/* Primary CTA */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              <a
                href="/register"
                className="
                  group inline-flex min-h-12 items-center justify-center gap-2
                  rounded-xl bg-emerald-400 px-7 py-3
                  text-sm font-semibold text-slate-950
                  shadow-[0_8px_30px_rgba(16,185,129,0.15)]
                  transition duration-300
                  hover:-translate-y-0.5
                  hover:bg-emerald-300
                  hover:shadow-[0_12px_35px_rgba(16,185,129,0.25)]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-400
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-[#0B1921]
                "
              >
                Start Your 30-Day Free Trial
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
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
      </div>
    </section>
  );
}
