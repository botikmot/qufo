import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/[0.05] py-24 sm:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.05] blur-[130px]" />

        <div className="absolute bottom-0 right-[-8rem] size-72 rounded-full bg-cyan-500/[0.04] blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-[#0c1d24] via-[#0a1721] to-[#091522] px-6 py-14 text-center shadow-[0_30px_100px_rgba(0,0,0,.4)] sm:px-12 sm:py-20">
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-emerald-400/[0.07] blur-[100px]" />

          <div className="pointer-events-none absolute -right-20 bottom-[-8rem] size-72 rounded-full bg-cyan-400/[0.05] blur-[100px]" />

          <div className="relative">
            {/* Icon */}
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.07] shadow-[0_0_30px_rgba(52,211,153,.06)]">
              <MessageCircle className="size-5 text-emerald-300" />
            </div>

            {/* Label */}
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Let&apos;s Talk
            </p>

            {/* Heading */}
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Let&apos;s make your workflow
              <span className="block text-slate-500">
                work better with QUFO.
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
              Have questions about QUFO? Want to see how it fits your business?
              Our team is happy to help you get started and find the right
              workflow for your operations.
            </p>

            {/* CTA buttons */}
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* Secondary CTA */}
              <a
                href="mailto:support@qufo.im?subject=QUFO%20Inquiry"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-emerald-400/20 hover:bg-white/[0.07] sm:w-auto"
              >
                <Mail className="size-4 text-emerald-300 transition-transform group-hover:scale-110" />
                Contact Support
              </a>

              {/* Primary CTA */}
              <Link
                href="/register"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-[#04110d] shadow-[0_0_40px_rgba(52,211,153,.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 sm:w-auto"
              >
                Start Your Free Trial
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Email contact */}
            <div className="mt-9">
              <p className="text-xs text-slate-500">
                Prefer email? Reach us directly at
              </p>

              <a
                href="mailto:support@qufo.im"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
              >
                support@qufo.im
                <ArrowRight className="size-3.5 -rotate-45" />
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/[0.06] pt-7">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                30-day free trial
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                No credit card required
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Sparkles className="size-3.5 text-cyan-400" />
                Simple business workflow
              </div>
            </div>
          </div>
        </div>

        {/* Bottom reassurance */}
        <p className="mt-8 text-center text-xs leading-6 text-slate-600">
          Whether you&apos;re exploring QUFO or ready to get started, we&apos;re
          here to help.
        </p>
      </div>
    </section>
  );
}
