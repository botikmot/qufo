import Link from "next/link";
import {
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const faqs = [
  {
    question: "What is QUFO?",
    answer:
      "QUFO is an all-in-one business workflow management platform that helps you manage customers, create professional quotations, collect approvals, track jobs, record payments, and monitor business performance from one connected workspace.",
  },
  {
    question: "Who is QUFO for?",
    answer:
      "QUFO is designed for service and production businesses such as printing shops, signage businesses, fabrication shops, customized product businesses, and other companies that manage customer orders from quotation to completion.",
  },
  {
    question: "Is QUFO only for printing businesses?",
    answer:
      "Not at all. While QUFO works especially well for printing and production businesses, it can also support other service-based businesses that need to manage quotations, customer approvals, jobs, payments, and order progress.",
  },
  {
    question: "How does the 30-day free trial work?",
    answer:
      "You get access to the complete QUFO workflow for 30 days without entering credit card details. You can explore the platform and test it using your actual business workflow before deciding whether to subscribe.",
  },
  {
    question: "What happens after the free trial?",
    answer:
      "After your 30-day trial, you can continue using QUFO through the available monthly subscription. If you decide it is not the right fit for your business, you can simply choose not to continue.",
  },
  {
    question: "Is there a setup fee?",
    answer:
      "No. QUFO currently has no setup fee. You can create your workspace and start organizing your business operations during your free trial.",
  },
  {
    question: "Do my customers need a QUFO account?",
    answer:
      "No. Your customers do not need to register or create a QUFO account. They can review quotations, approve or request changes, and track their orders through the customer links you share with them.",
  },
  {
    question: "Can QUFO handle partial payments?",
    answer:
      "Yes. You can record deposits, partial payments, and full payments. QUFO keeps track of the total amount paid and the remaining balance for each transaction.",
  },
  {
    question: "Can customers track their orders?",
    answer:
      "Yes. QUFO provides customer tracking links where customers can view job progress, current status, and customer-facing updates without accessing your internal business information.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. QUFO currently operates on a monthly subscription model without requiring a long-term contract.",
  },
  {
    question: "Who owns the business data stored in QUFO?",
    answer:
      "You retain ownership of the business and customer information you enter into QUFO. Your data belongs to your business, while QUFO provides the platform to help you manage it.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden border-t border-white/[0.05] py-24 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[32rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.04] blur-[130px]" />

        <div className="absolute bottom-0 right-[-10rem] size-80 rounded-full bg-emerald-500/[0.035] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.07] shadow-[0_0_30px_rgba(34,211,238,.06)]">
            <HelpCircle className="size-5 text-cyan-300" />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Questions?
            <span className="block text-slate-500">
              We&apos;ve got answers.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Everything you need to know about QUFO, how it works, and how it can
            help simplify your business operations.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.035] open:border-emerald-400/20 open:bg-white/[0.04]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 text-left sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="hidden text-xs font-medium tabular-nums text-slate-600 sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-sm font-medium leading-6 text-slate-200 transition-colors group-hover:text-white sm:text-base">
                    {faq.question}
                  </span>
                </div>

                {/* Accordion indicator */}
                <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-white/[0.07] bg-white/[0.03] transition-all duration-300 group-hover:border-emerald-400/20 group-open:border-emerald-400/20 group-open:bg-emerald-400/10">
                  <span className="absolute h-px w-3 bg-slate-400 transition-colors group-open:bg-emerald-300" />

                  <span className="absolute h-3 w-px bg-slate-400 transition-all duration-200 group-open:rotate-90 group-open:opacity-0" />
                </span>
              </summary>

              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="border-t border-white/[0.05] px-5 py-5 sm:px-6">
                    <p className="text-sm leading-7 text-slate-400">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-14 max-w-3xl">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.07] to-white/[0.02] p-6 sm:p-8">
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-emerald-400/[0.08] blur-[80px]" />

            <div className="relative flex flex-col items-center text-center">
              <div className="flex size-11 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.08]">
                <Sparkles className="size-5 text-emerald-300" />
              </div>

              <h3 className="mt-5 text-xl font-semibold text-white sm:text-2xl">
                Ready to simplify your workflow?
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">
                Stop juggling spreadsheets and disconnected tools. Bring your
                customers, quotations, jobs, and payments together with QUFO.
              </p>

              <Link
                href="/register"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-[#04110d] shadow-[0_0_35px_rgba(52,211,153,.15)] transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 sm:w-auto"
              >
                Start Your 30-Day Free Trial
                <ArrowRight className="size-4" />
              </Link>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-emerald-400" />
                  No credit card required
                </span>

                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-400" />
                  30 days free
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact reassurance */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-500">
          <MessageCircle className="size-4 text-cyan-400" />
          Still need help?
          <Link
            href="#contact"
            className="font-medium text-cyan-400 transition hover:text-cyan-300"
          >
            Get in touch with us
            <ArrowRight className="ml-1 inline size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
