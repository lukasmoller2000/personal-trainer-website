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
  { value: "6", label: "Workouts, A and B" },
  { value: "3–6", label: "Days a week, your pick" },
  { value: "20", label: "Easy exercise swaps" },
];

const blocks = [
  {
    weeks: "Weeks 1–5",
    title: "Build momentum",
    text: "Find your starting weights in week 1, keep the reps clean, and add a rep or a small jump in weight when you earn it.",
  },
  {
    weeks: "Week 6 · optional",
    title: "Lighter recovery week",
    text: "Feeling beat up? Cut the sets in half and train easy. Feeling good? Keep going. You will not lose muscle from one easy week.",
  },
  {
    weeks: "Weeks 7–12",
    title: "Chase new PRs",
    text: "Stay with the same exercises and push for your strongest, cleanest sets of the whole 12 weeks.",
  },
];

const schedules = [
  {
    title: "3 days / week",
    label: "Simple and busy-proof",
    text: "Push A, Pull A, Legs A. Want variety? Run the A workouts one week and the B workouts the next.",
  },
  {
    title: "4–5 days / week",
    label: "Most popular",
    text: "Rotate Push → Pull → Legs → Rest, then pick up with the B workouts. Miss a day and you just continue where you left off.",
  },
  {
    title: "6 days / week",
    label: "Full Push / Pull / Legs",
    text: "Push A, Pull A, Legs A, then Push B, Pull B, Legs B, then a full rest day. Best if you recover well between sessions.",
  },
];

const quickStart = [
  "Read pages 2–3 of the PDF: how hard sets should feel, the 5-minute warm-up, and simple double progression.",
  "Open the tracker in Excel, or upload it to Google Drive and open with Google Sheets. Fill in Start & Overview.",
  "Check page 8 for exercise swaps, pick the schedule that fits your week, and start your first workout.",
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
              <span className="mt-2 block text-sage">Push Pull</span>
              <span className="mt-2 block">Legs</span>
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
                11-page PDF + 5-tab Excel/Google Sheets tracker. Yours to keep and re-run.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2.2rem] border border-sage/15 lg:-inset-5" />
            <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/10">
              <Image
                src="/images/blueprint-cover.png"
                alt="Cover of the 12-Week Push / Pull / Legs PDF"
                width={1020}
                height={1320}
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
              Most plans sound smart and still get quit.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-ink/70 md:text-lg">
            <p>
              Confusing charts, gym jargon, and a new program every two weeks. People guess their
              weights, skip the logbook, and wonder why nothing changes.
            </p>
            <p>
              The <strong className="font-semibold text-ink">{BLUEPRINT_TITLE}</strong> is the
              opposite: Push, Pull, Legs, proven exercises, hard working sets, and a simple way to
              beat last week&apos;s numbers.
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
            Same six workouts. Clear progress over 12 weeks.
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
            Weekly schedule
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
            Push / Pull / Legs, on the days you can actually train.
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {schedules.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-sand bg-cream p-6 md:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">
                  {item.label}
                </p>
                <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 md:text-base">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink/65">
            You have Push A, Pull A, Legs A and Push B, Pull B, Legs B. Stick to the schedule you
            can keep. Consistency beats a perfect plan every time.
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
              Five minutes from download to day 1.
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
            One-time payment. PDF guide and training tracker delivered immediately after checkout.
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
