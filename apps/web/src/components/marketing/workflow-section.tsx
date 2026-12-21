import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  UserRound,
  WalletCards,
} from "lucide-react";

const steps = [
  {
    icon: UserRound,
    number: "01",
    title: "Customer",
    description:
      "Organize customer details, company information, and transaction history in one place. Start every quotation with an organized customer record.",
  },
  {
    icon: FileText,
    number: "02",
    title: "Quotation",
    description:
      "Create detailed, professional quotations with items, pricing, discounts, taxes, and terms. Send them directly to customers.",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Approval",
    description:
      "Share a secure quotation link. Customers can review, approve, or request changes without creating an account.",
  },
  {
    icon: BriefcaseBusiness,
    number: "04",
    title: "Job",
    description:
      "Turn approved quotations into jobs. Monitor job progress, production status, and completion in one workspace.",
  },
  {
    icon: WalletCards,
    number: "05",
    title: "Payment",
    description:
      "Record deposits and partial payments, track outstanding balances, and keep every transaction organized.",
  },
];

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="relative border-t border-white/[0.05] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            HOW QUFO WORKS
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
            One customer. One connected workflow.
            <span className="block text-slate-500">
              From first inquiry to final payment.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            QUFO keeps every step connected - so your team spends less time
            managing information and more time getting work done.
          </p>
        </div>

        {/* Workflow Steps */}
        <div className="mt-14 grid gap-3 md:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/20 hover:bg-white/[0.04]"
              >
                <div className="absolute right-4 top-3 text-5xl font-black text-white/[0.025]">
                  {step.number}
                </div>

                <div className="flex size-10 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07]">
                  <Icon className="size-5 text-emerald-300" />
                </div>

                <h3 className="mt-5 font-semibold text-white">{step.title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Workflow Progression */}
        <div className="mx-auto mt-8 max-w-4xl text-center text-sm font-medium text-slate-500">
          Customer
          <span className="mx-2 text-emerald-400">→</span>
          Quotation
          <span className="mx-2 text-emerald-400">→</span>
          Approval
          <span className="mx-2 text-emerald-400">→</span>
          Job
          <span className="mx-2 text-emerald-400">→</span>
          Payment
          <span className="mx-2 text-emerald-400">→</span>
          Completion
        </div>

        {/* Conversion CTA */}
        <div className="relative mx-auto mt-20 max-w-4xl overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.09] via-cyan-400/[0.04] to-transparent px-6 py-12 text-center sm:px-12 sm:py-14">
          {/* Background Glow */}
          <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-emerald-400/[0.07] blur-3xl" />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              YOUR WORKFLOW, SIMPLIFIED
            </p>

            <h3 className="mx-auto mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to manage your first quotation?
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Stop juggling spreadsheets, messages, and manual follow-ups. Bring
              your entire customer workflow into one place with QUFO.
            </p>

            <div className="mt-8">
              <a
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-400/10 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Start Your 30-Day Free Trial
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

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
