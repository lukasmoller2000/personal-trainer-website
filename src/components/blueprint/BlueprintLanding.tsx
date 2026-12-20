import Image from "next/image";
import { Check } from "lucide-react";
import { BlueprintCheckoutButton } from "@/components/blueprint/BlueprintCheckoutButton";
import { BlueprintChrome } from "@/components/blueprint/BlueprintChrome";
import { BlueprintStickyCta } from "@/components/blueprint/BlueprintStickyCta";
import {
  BLUEPRINT_FAQ,
  BLUEPRINT_INCLUDED,
  BLUEPRINT_PRICE_LABEL,
  BLUEPRINT_SHORT_DESCRIPTION,
  BLUEPRINT_TITLE,
} from "@/lib/blueprint";

const stats = [
  { value: "12", label: "Structured weeks" },
  { value: "3", label: "Progressive mesocycles" },
  { value: "5-day", label: "ULPPL split, 2× frequency" },
  { value: "32+", label: "Verified exercise swaps" },
];

const blocks = [
  {
    weeks: "Block 1 · Weeks 1–4",
    title: "Foundation & Volume Accumulation",
    text: "12–15 sets per muscle, 3 → 2 RIR. Dial in full-ROM execution and baseline working weights.",
  },
  {
    weeks: "Block 2 · Weeks 5–8",
    title: "Mechanical Tension & Intensification",
    text: "Heavier 5–8 rep brackets, Myo-Reps, and Lengthened Partials on the final isolation sets.",
  },
  {
    weeks: "Block 3 · Weeks 9–12",
    title: "Overreaching Peak & Deload",
    text: "Push safe movements to 1–0 RIR in Weeks 9–11, then a structured Week 12 deload.",
  },
];

const week = [
  { day: "Mon", session: "Upper" },
  { day: "Tue", session: "Lower" },
  { day: "Wed", session: "Rest" },
  { day: "Thu", session: "Push" },
  { day: "Fri", session: "Pull" },
  { day: "Sat", session: "Legs" },
  { day: "Sun", session: "Rest" },
];

const quickStart = [
  "Read pages 2–4 of the PDF: Double Progression, RIR, and the 5-minute ramp-up warm-up.",
  "Open the tracker in Excel, or upload it to Google Drive and open with Google Sheets. Fill in Dashboard & Setup.",
  "Check pages 11–12 for exercise swaps, lock in your week, and start Block 1, Day 1.",
];

export function BlueprintLanding() {
  return (
    <div lang="en">
      <BlueprintChrome />
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="hero-ambient pointer-events-none absolute inset-0" />
        <div className="container-custom relative grid items-center gap-12 pt-28 pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)] lg:gap-16 lg:pt-32 lg:pb-24">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-sage uppercase">
              Lukas Møller · @lukasvmj_fit
            </p>
            <h1 className="font-display mt-5 text-[2.15rem] font-extrabold italic uppercase leading-[0.92] tracking-tight sm:text-5xl lg:text-[3.15rem]">
              12-Week
              <span className="mt-2 block text-sage">Hypertrophy</span>
              <span className="mt-2 block">Blueprint</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg">
              {BLUEPRINT_SHORT_DESCRIPTION}
            </p>
            <div className="mt-8 flex flex-wrap items-end gap-x-4 gap-y-2">
              <p className="font-display text-4xl font-extrabold italic tracking-tight text-white">
                {BLUEPRINT_PRICE_LABEL}
              </p>
              <p className="pb-1 text-sm text-white/55">One-time payment · Instant download</p>
            </div>
            <div className="mt-8">
              <BlueprintCheckoutButton />
              <p className="mt-3 text-sm text-white/50">
                14-page PDF + 5-tab Excel/Google Sheets tracker. Yours to keep and re-run.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2.2rem] border border-sage/15 lg:-inset-5" />
            <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/10">
              <Image
                src="/images/blueprint-cover.png"
                alt="Cover of the 12-Week Hypertrophy Blueprint PDF"
                width={720}
                height={960}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-sand bg-white">
        <div className="container-custom grid grid-cols-2 gap-6 py-10 md:grid-cols-4 md:py-12">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-extrabold italic tracking-tight text-ink">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-ink/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
              The problem
            </p>
            <h2 className="font-display mt-4 text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
              Most lifters spin their wheels for years.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-ink/70 md:text-lg">
            <p>
              They hop programs every two weeks, guess their weights, and never track progressive
              overload. The physique stays the same because the logbook never moves.
            </p>
            <p>
              The <strong className="font-semibold text-ink">{BLUEPRINT_TITLE}</strong> gives you
              the exact structure I use to build lean muscle without fluff or 2-hour junk-volume
              workouts.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-custom">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
            What&apos;s included
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
            The guide, the tracker, and the rules to actually progress.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {BLUEPRINT_INCLUDED.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-sand bg-cream p-6 md:p-8"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-ink">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/65 md:text-base">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
            12-week roadmap
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
            Three mesocycles. One clear progression.
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {blocks.map((block) => (
              <div key={block.weeks} className="rounded-[1.75rem] bg-ink p-6 text-cream md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage">
                  {block.weeks}
                </p>
                <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight">
                  {block.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{block.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-custom">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
            Weekly split
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
            5-day ULPPL, with a 4-day busy-week adaptation.
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {week.map((item) => (
              <div
                key={item.day}
                className="rounded-2xl border border-sand bg-cream px-4 py-5 text-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">
                  {item.day}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-ink">{item.session}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink/65">
            If travel, work, or exams limit you to 4 days, run Upper, Lower, a merged Push/Pull
            day, and Legs. You keep 2× weekly frequency without skipping a beat.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
              Quick start
            </p>
            <h2 className="font-display mt-4 text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
              Five minutes from download to Day 1.
            </h2>
          </div>
          <ol className="space-y-4">
            {quickStart.map((step, index) => (
              <li
                key={step}
                className="flex gap-4 rounded-[1.5rem] border border-sand bg-white p-5"
              >
                <span className="font-display text-2xl font-extrabold italic text-sage">
                  0{index + 1}
                </span>
                <p className="text-sm leading-relaxed text-ink/70 md:text-base">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-custom max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">FAQ</p>
          <h2 className="font-display mt-4 text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
            Straight answers before you buy.
          </h2>
          <div className="mt-10 space-y-4">
            {BLUEPRINT_FAQ.map((item) => (
              <details
                key={item.q}
                className="rounded-[1.5rem] border border-sand bg-cream px-5 py-4"
              >
                <summary className="cursor-pointer font-medium text-ink">{item.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 md:text-base">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-28">
        <div className="container-custom max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            Instant download
          </p>
          <h2 className="font-display mt-4 text-4xl font-extrabold italic uppercase leading-[0.92] tracking-tight sm:text-5xl">
            {BLUEPRINT_PRICE_LABEL}
            <span className="mt-2 block text-sage">Start this week.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
            One-time payment. PDF guide and interactive tracker delivered immediately after
            checkout.
          </p>
          <div className="mt-8 flex justify-center">
            <BlueprintCheckoutButton />
          </div>
        </div>
      </section>

      <BlueprintStickyCta />
      <div className="h-24 md:hidden" />
    </div>
  );
}
