"use client";

import type { UserSchema } from "@insforge/sdk";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Copy, Timer } from "lucide-react";

import {
  BILLING_PLANS,
  CYBER_MONDAY,
  cyberMondayPriceCents,
  formatUsd,
  isCyberMondayActive,
  type BillingPlan,
} from "@/lib/billing";
import { createCheckoutSession } from "@/lib/billing-api";
import { getInsforgeBrowserClient } from "@/lib/insforge-browser";

const PERKS = [
  "Every AI course and chapter",
  "Unlimited hearts for lesson attempts",
  "Unlimited companion pets",
  "Premium pet evolutions",
  "AI hints while you practice",
];

function remainingParts(now: number) {
  const distance = Math.max(0, Date.parse(CYBER_MONDAY.endsAt) - now);
  const totalSeconds = Math.floor(distance / 1000);

  return [
    { label: "Days", value: Math.floor(totalSeconds / 86400) },
    { label: "Hours", value: Math.floor((totalSeconds % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((totalSeconds % 3600) / 60) },
    { label: "Seconds", value: totalSeconds % 60 },
  ];
}

export function CyberMondayScreen() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSchema | null>(null);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [pendingPlan, setPendingPlan] = useState<BillingPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const offerActive = now === null ? isCyberMondayActive() : isCyberMondayActive(now);

  useEffect(() => {
    const kick = window.setTimeout(() => setNow(Date.now()), 0);
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.clearTimeout(kick);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadSession() {
      try {
        const client = getInsforgeBrowserClient();
        const { data } = await client.auth.getCurrentUser();
        if (!cancelled) {
          setCurrentUser(data?.user ?? null);
        }
      } catch (sessionError) {
        console.error("Failed to read the session for the sale page:", sessionError);
      } finally {
        if (!cancelled) {
          setReady(true);
        }
      }
    }

    void loadSession();
    return () => {
      cancelled = true;
    };
  }, []);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(CYBER_MONDAY.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
      setError("Copy the code CYBER40 from the page.");
    }
  }

  async function claim(plan: BillingPlan) {
    if (!offerActive) {
      return;
    }

    if (!currentUser) {
      router.push("/login?mode=sign-up&next=/cyber-monday");
      return;
    }

    try {
      setPendingPlan(plan);
      setError(null);
      const url = await createCheckoutSession(plan, { promo: CYBER_MONDAY.id });
      globalThis.location.assign(url);
    } catch (checkoutError) {
      if (checkoutError instanceof Error && checkoutError.message === "Unauthorized") {
        router.push("/login?mode=sign-up&next=/cyber-monday");
        return;
      }
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to start checkout.",
      );
      setPendingPlan(null);
    }
  }

  const countdown = now === null ? remainingParts(Date.parse(CYBER_MONDAY.endsAt)) : remainingParts(now);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#050814] text-[#f4f7ff]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(92,225,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(92,225,255,0.08)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#ff4ecd]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-[#5ce1ff]/20 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col px-4 pb-28 pt-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt=""
              width={36}
              height={36}
              priority
              className="h-9 w-9 rounded-xl object-cover"
            />
            <span className="font-heading text-lg font-bold">
              Omni <span className="text-[#5ce1ff]">AI</span>
            </span>
          </Link>
          <Link href="/#pricing" className="text-sm font-semibold text-[#9aa6c3] hover:text-white">
            Regular pricing
          </Link>
        </header>

        <section className="mx-auto mt-12 max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#5ce1ff]/40 bg-[#5ce1ff]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#5ce1ff]">
            <Timer className="h-3.5 w-3.5" />
            Cyber Monday
          </p>
          <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-[#5ce1ff] via-white to-[#ff4ecd] bg-clip-text text-transparent">
              {CYBER_MONDAY.percentOff}% off
            </span>
            <span className="mt-2 block text-white">Omni AI Plus</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#c5d0ea] sm:text-lg">
            Unlock every AI course, unlimited hearts, and companion evolutions.
            This sale price renews with the plan. The offer closes {CYBER_MONDAY.endsLabel}.
          </p>

          <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
            {countdown.map((part) => (
              <div key={part.label} className="rounded-2xl border border-white/10 bg-white/5 px-2 py-4">
                <p className="font-heading text-3xl font-bold tabular-nums sm:text-4xl">
                  {now === null ? "--" : String(part.value).padStart(2, "0")}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa6c3]">
                  {part.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => void copyCode()}
              className="inline-flex items-center gap-3 rounded-2xl border border-[#ff4ecd]/40 bg-[#ff4ecd]/10 px-4 py-3 font-mono text-sm font-bold tracking-[0.18em] text-white"
            >
              {CYBER_MONDAY.code}
              <Copy className="h-4 w-4 text-[#ff4ecd]" />
              <span className="font-sans text-xs font-semibold tracking-normal text-[#ffb3ea]">
                {copied ? "Copied" : "Copy"}
              </span>
            </button>
            <p className="text-sm text-[#9aa6c3]">Use the buttons below. Checkout already includes this code.</p>
          </div>
        </section>

        {offerActive ? null : (
          <p className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#ff4ecd]/40 bg-[#ff4ecd]/10 px-4 py-3 text-center text-sm text-white">
            This Cyber Monday offer has ended. Plus is back to the regular price on the pricing section.
          </p>
        )}

        {error ? (
          <p className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#ffb4a8]/40 bg-[#3a1616] px-4 py-3 text-center text-sm text-[#ffd0c8]">
            {error}
          </p>
        ) : null}

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          {(Object.keys(BILLING_PLANS) as BillingPlan[]).map((planKey) => {
            const plan = BILLING_PLANS[planKey];
            const saleCents = cyberMondayPriceCents(plan.priceCents);
            const yearly = planKey === "yearly";

            return (
              <article
                key={planKey}
                className={
                  yearly
                    ? "relative rounded-[2rem] border border-[#5ce1ff] bg-[#0c1428] p-7 shadow-[0_0_40px_rgba(92,225,255,0.15)]"
                    : "rounded-[2rem] border border-white/10 bg-[#0c1428]/80 p-7"
                }
              >
                {yearly ? (
                  <p className="absolute right-5 top-5 rounded-full bg-[#5ce1ff] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#04202a]">
                    Best deal
                  </p>
                ) : null}
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9aa6c3]">{plan.label} Plus</p>
                <div className="mt-4 flex items-end gap-3">
                  <p className="font-heading text-5xl font-bold">{formatUsd(saleCents)}</p>
                  <p className="mb-1 text-lg text-[#9aa6c3] line-through">{formatUsd(plan.priceCents)}</p>
                </div>
                <p className="mt-2 text-sm text-[#c5d0ea]">
                  {yearly
                    ? `${formatUsd(Math.round(saleCents / 12))} each month, billed once a year.`
                    : "Billed every month at the sale price."}
                </p>
                <ul className="mt-6 space-y-3">
                  {PERKS.map((perk) => (
                    <li key={perk} className="flex items-center gap-3 text-sm">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3cc74f]/15 text-[#7dffa2]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  disabled={!offerActive || pendingPlan !== null}
                  onClick={() => void claim(planKey)}
                  className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-[#3cc74f] px-5 py-3.5 text-sm font-bold text-[#04210a] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/40"
                >
                  {pendingPlan === planKey
                    ? "Opening checkout..."
                    : ready && currentUser
                      ? `Claim ${plan.label.toLowerCase()} Plus`
                      : `Sign up and claim ${plan.label.toLowerCase()}`}
                </button>
              </article>
            );
          })}
        </section>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-[#9aa6c3]">
          Code {CYBER_MONDAY.code} takes {CYBER_MONDAY.percentOff}% off the current Plus price.
          Monthly becomes {formatUsd(cyberMondayPriceCents(BILLING_PLANS.monthly.priceCents))} and yearly becomes {formatUsd(cyberMondayPriceCents(BILLING_PLANS.yearly.priceCents))}.
          The first three courses stay free either way.
        </p>
      </div>
    </main>
  );
}
