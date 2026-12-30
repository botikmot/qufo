import { CalendarDays, Infinity } from "lucide-react";

import { formatEnumLabel } from "@/utils/string";

import {
  formatSubscriptionDate,
  getSubscriptionExpiry,
} from "@/utils/subscription";

import type { DashboardResponse } from "@/types/dashboard";

type DashboardSubscriptionCardProps = {
  subscription: DashboardResponse["subscription"];
};

export function DashboardSubscriptionCard({
  subscription,
}: DashboardSubscriptionCardProps) {
  const trialing = subscription.status === "TRIALING";

  const active = subscription.status === "ACTIVE";

  const lifetime = subscription.accessType === "LIFETIME";

  const readOnly =
    subscription.status === "EXPIRED" ||
    subscription.status === "PAST_DUE" ||
    subscription.status === "CANCELLED" ||
    !subscription.status;

  const expiry = getSubscriptionExpiry(subscription);

  const daysRemaining = subscription.daysRemaining;

  return (
    <div className="qufo-surface rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-600">
            Subscription
          </p>

          <div className="mt-2 flex items-center space-x-3">
            <p className="text-lg font-semibold text-slate-200">
              {lifetime
                ? "Lifetime"
                : subscription.plan
                  ? formatEnumLabel(subscription.plan)
                  : "No plan"}
            </p>

            <span className="text-slate-500">|</span>

            <p
              className={[
                "mt-1 ml-1 text-xs",
                active
                  ? "text-emerald-400"
                  : trialing
                    ? "text-violet-300"
                    : "text-slate-500",
              ].join(" ")}
            >
              {subscription.status
                ? formatEnumLabel(subscription.status)
                : "Subscription required"}
            </p>
          </div>
        </div>

        <div className="flex size-10 items-center justify-center rounded-xl bg-violet-400/[0.07] text-violet-300">
          {lifetime ? <Infinity size={20} /> : <CalendarDays size={18} />}
        </div>
      </div>

      {/* Lifetime Access */}

      {/* {lifetime && active && (
        <div className="mt-5 rounded-xl border border-emerald-400/10 bg-emerald-400/[0.035] px-4 py-3">
          <p className="text-sm font-medium text-emerald-300">
            Lifetime access
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Your subscription never expires.
          </p>
        </div>
      )} */}

      {/* Regular Subscription Countdown */}

      {!lifetime && (trialing || active) && daysRemaining !== null && (
        <div className="mt-5 rounded-xl border border-emerald-400/10 bg-emerald-400/[0.035] px-4 py-3">
          <p className="text-sm font-medium text-slate-200">
            {daysRemaining} {daysRemaining === 1 ? "day" : "days"} remaining
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {trialing ? "Trial ends" : "Active until"}{" "}
            {formatSubscriptionDate(expiry)}
          </p>
        </div>
      )}

      {/* Read-only State */}

      {readOnly && (
        <div className="mt-5 rounded-xl border border-amber-400/10 bg-amber-400/[0.035] px-4 py-3">
          <p className="text-xs leading-5 text-amber-200/70">
            Workspace is currently read-only.
          </p>
        </div>
      )}
    </div>
  );
}
