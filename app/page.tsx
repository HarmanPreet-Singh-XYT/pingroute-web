import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  X,
  Minus,
  Terminal,
  Radar,
  GitBranch,
  Download,
  Waypoints,
  Layers,
  SplitSquareHorizontal,
  Table2,
  Gauge,
  LineChart,
  Search,
  History,
  FolderHeart,
  Share2,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GithubIcon, WindowsIcon } from "@/components/icons";
import { GITHUB_URL, MS_STORE_URL } from "@/lib/links";
import { coreFeatures, platforms, shortcuts, techStack, comparisonRows } from "@/lib/content";
import PingDashboard from "@/components/PingDashboard";
import { AnimateOnScroll, StaggerChildren, FloatingOrb, AnimatedCounter } from "@/components/motion";
import { softwareApplicationJsonLd } from "@/lib/seo";

const featureIcons: Record<string, LucideIcon> = {
  Layers,
  SplitSquareHorizontal,
  Table2,
  Gauge,
  LineChart,
  Search,
  History,
  FolderHeart,
  Share2,
};

function Shortcut({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex items-center rounded-md border border-border bg-surface-2 px-2 py-1 text-xs font-mono text-foreground/90">
      {children}
    </kbd>
  );
}

function ComparisonCell({ value, highlight }: { value: string | boolean; highlight?: boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className={`mx-auto h-4 w-4 ${highlight ? "text-accent" : "text-accent"}`} />
    ) : (
      <X className="mx-auto h-4 w-4 text-muted/50" />
    );
  }
  return (
    <span className={`text-xs ${highlight ? "font-semibold text-foreground" : "text-muted"}`}>
      {value}
    </span>
  );
}

const showcaseItems = [
  {
    src: "/images/screenshot-1.png",
    w: 3420,
    h: 2130,
    title: "Hop Inspector",
    description:
      "Select any hop to see jitter, latency, min/max, domain name, and packets sent/received, with a dedicated trend chart.",
  },
  {
    src: "/images/screenshot-2.png",
    w: 1920,
    h: 1009,
    title: "4-Flow Grid",
    description:
      "Four independent flows monitored at once, each with its own stats, hop table, and live chart.",
  },
  {
    src: "/images/screenshot-4.png",
    w: 1592,
    h: 864,
    title: "Incident Log",
    description:
      "A 20-hop trace with automatically tracked packet loss and latency spike events, in dark mode.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationJsonLd()),
        }}
      />
      <Navbar />
      <main className="flex-1 overflow-x-clip pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <FloatingOrb className="-top-48 -right-48 h-[520px] w-[520px] bg-accent/25 animate-float-slow" />
          <FloatingOrb className="-bottom-40 -left-40 h-[420px] w-[420px] bg-cyan-500/15 animate-float-slow" />
          <div className="bg-grid absolute inset-0" />

          <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 text-center sm:pt-28">
            <AnimateOnScroll direction="fade">
              <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
                100% local probing &mdash; no analytics, no remote logging
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={80}>
              <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                Trace every hop.{" "}
                <span className="shimmer-text">Watch every flow.</span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll delay={160}>
              <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
                PingRoute combines traceroute and real-time ping telemetry
                into one fast, native app &mdash; multi-flow tabs,
                split-screen comparison, jitter and packet loss
                visualization, all running locally.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={240}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={MS_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04211f] shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-2 hover:shadow-xl hover:shadow-accent/30 active:translate-y-0"
                >
                  <WindowsIcon className="h-4 w-4" />
                  Get it on Microsoft Store
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent active:translate-y-0"
                >
                  <GithubIcon className="h-4 w-4" />
                  Build from source
                </a>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={320}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted">
                {platforms.map((p) => (
                  <span key={p} className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-muted/60" />
                    {p}
                  </span>
                ))}
              </div>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll delay={200}>
            <div className="relative mx-auto max-w-5xl px-6 pb-20 sm:pb-28">
              <PingDashboard />
            </div>
          </AnimateOnScroll>
        </section>

        {/* Technical credibility strip */}
        <section className="border-b border-border bg-surface/60">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <StaggerChildren
              className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4"
              staggerDelay={100}
            >
              <div>
                <div className="text-3xl font-semibold mono-tabular">
                  <AnimatedCounter end={4} suffix="x" />
                </div>
                <div className="mt-1 text-xs text-muted">
                  Targets monitored at once in Grid view
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold mono-tabular">
                  <AnimatedCounter end={5} />
                </div>
                <div className="mt-1 text-xs text-muted">
                  Platforms: macOS, Windows, Linux, iOS, Android
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold mono-tabular">
                  <AnimatedCounter end={3} />
                </div>
                <div className="mt-1 text-xs text-muted">
                  Export formats: ASCII, CSV, JSON
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold mono-tabular">
                  <AnimatedCounter end={0} />
                </div>
                <div className="mt-1 text-xs text-muted">
                  Bytes of telemetry sent off your device
                </div>
              </div>
            </StaggerChildren>
          </div>
        </section>

        {/* Sticky-stacking showcase */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <AnimateOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                A closer look
              </h2>
              <p className="mt-4 text-muted">
                Real screens from the real app &mdash; the detail is in the
                hop tables, not the marketing copy.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="mt-16 hidden lg:block">
            {showcaseItems.map((item, i) => (
              <div
                key={item.title}
                className="sticky pb-8"
                style={{ top: `${88 + i * 18}px`, zIndex: i + 1 }}
              >
                <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl ring-8 ring-background">
                  <div className="border-b border-border bg-surface-2 px-5 py-3">
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="mt-0.5 text-xs text-muted">
                      {item.description}
                    </div>
                  </div>
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={item.w}
                    height={item.h}
                    className="block w-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-6 lg:hidden">
            {showcaseItems.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 80}>
                <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
                  <div className="border-b border-border bg-surface-2 px-5 py-3">
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="mt-0.5 text-xs text-muted">
                      {item.description}
                    </div>
                  </div>
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={item.w}
                    height={item.h}
                    className="block w-full"
                  />
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <div className="relative mt-8 text-center lg:mt-20">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              View full gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-border bg-surface/40">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <AnimateOnScroll>
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Built for people who read hop tables for fun
                </h2>
                <p className="mt-4 text-muted">
                  Every feature is designed around one workflow: watch
                  multiple network paths at once, and understand exactly
                  where they break.
                </p>
              </div>
            </AnimateOnScroll>
            <StaggerChildren
              className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              staggerDelay={70}
            >
              {coreFeatures.slice(0, 6).map((f) => {
                const Icon = featureIcons[f.icon];
                return (
                  <div
                    key={f.title}
                    className="group relative overflow-hidden rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl"
                  >
                    <div className="absolute top-0 right-0 -mr-4 -mt-4 h-24 w-24 rounded-bl-full bg-gradient-to-br from-accent/10 to-transparent transition-transform duration-500 group-hover:scale-150" />
                    <div className="relative mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="relative text-base font-medium">
                      {f.title}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-muted">
                      {f.description}
                    </p>
                  </div>
                );
              })}
            </StaggerChildren>
            <div className="mt-10 text-center">
              <Link
                href="/features"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                See all features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <AnimateOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                From zero to trace in seconds
              </h2>
              <p className="mt-4 text-muted">
                No accounts, no config files &mdash; open the app and start
                probing.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-4">
            <div className="absolute top-7 left-0 hidden h-px w-full bg-gradient-to-r from-transparent via-border to-transparent sm:block" />
            {[
              { icon: Download, title: "Install", text: "Grab it from the Microsoft Store or build from source for macOS and Linux." },
              { icon: Terminal, title: "Enter a target", text: "Type a hostname or IP, set your ping interval, and press start." },
              { icon: Radar, title: "Watch it trace", text: "Hops populate live with min/max/avg/last latency and packet loss." },
              { icon: GitBranch, title: "Compare & export", text: "Split, grid, inspect a hop, or export the run as CSV, JSON, or ASCII." },
            ].map((step, i) => (
              <AnimateOnScroll key={step.title} delay={i * 120}>
                <div className="group relative flex flex-col items-center text-center">
                  <div className="z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface shadow-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-accent/50 group-hover:shadow-lg">
                    <step.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section className="border-y border-border bg-surface/40">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <AnimateOnScroll>
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  More than a terminal command
                </h2>
                <p className="mt-4 text-muted">
                  traceroute and ping are the foundation &mdash; PingRoute is
                  the workspace built around them.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={120}>
              <div className="mt-12 overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[640px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface-2">
                      <th className="p-4 text-left font-medium text-muted">
                        Capability
                      </th>
                      <th className="bg-accent-soft p-4 text-center font-semibold text-accent">
                        PingRoute
                      </th>
                      <th className="p-4 text-center font-medium text-muted">
                        mtr
                      </th>
                      <th className="p-4 text-center font-medium text-muted">
                        traceroute + ping
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row, i) => (
                      <tr
                        key={row[0] as string}
                        className={`border-b border-border last:border-0 transition-colors hover:bg-surface-2/60 ${
                          i % 2 === 0 ? "bg-surface" : "bg-surface/60"
                        }`}
                      >
                        <td className="p-4 text-foreground/90">{row[0]}</td>
                        <td className="bg-accent-soft/40 p-4 text-center">
                          <ComparisonCell value={row[1]} highlight />
                        </td>
                        <td className="p-4 text-center">
                          <ComparisonCell value={row[2]} />
                        </td>
                        <td className="p-4 text-center">
                          <ComparisonCell value={row[3]} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AnimateOnScroll>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
              <Minus className="h-3 w-3" />
              PingRoute doesn&apos;t replace mtr or traceroute &mdash; it
              wraps the same probing techniques in a multi-flow GUI.
            </p>
          </div>
        </section>

        {/* Shortcuts */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <AnimateOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Keyboard-first
              </h2>
              <p className="mt-4 text-muted">
                Every core action has a shortcut, so flow management never
                interrupts the data.
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-xl border border-border">
              {shortcuts.map((s, i) => (
                <div
                  key={s.keys}
                  className={`flex items-center justify-between px-5 py-3.5 text-sm transition-colors hover:bg-accent-soft/40 ${
                    i % 2 === 0 ? "bg-surface" : "bg-surface-2"
                  }`}
                >
                  <span className="text-muted">{s.action}</span>
                  <Shortcut>{s.keys}</Shortcut>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
          <div className="mt-8 text-center">
            <Link
              href="/shortcuts"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              Full shortcuts reference
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Open source / tech stack, dark contrast block */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <AnimateOnScroll>
            <div className="relative overflow-hidden rounded-3xl bg-[#0a0a0c] p-8 text-white shadow-2xl md:p-14">
              <FloatingOrb className="-top-20 -right-20 h-72 w-72 bg-accent/25 animate-float" />
              <FloatingOrb className="-bottom-24 -left-24 h-72 w-72 bg-cyan-500/15 animate-float" />
              <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-accent">
                    <Waypoints className="h-3.5 w-3.5" />
                    Open Source
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Built in the open, LGPL-2.1 licensed
                  </h2>
                  <p className="mt-4 leading-relaxed text-zinc-400">
                    Every line of PingRoute is on GitHub. There&apos;s no
                    telemetry to audit because there isn&apos;t any &mdash;
                    probing happens locally, and the code is there to prove
                    it.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
                    >
                      <GithubIcon className="h-4 w-4" />
                      View on GitHub
                    </a>
                    <Link
                      href="/about"
                      className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/10"
                    >
                      Why PingRoute
                    </Link>
                  </div>
                </div>
                <div>
                  <h3 className="mb-6 text-sm font-medium text-zinc-400">
                    Built with
                  </h3>
                  <StaggerChildren
                    className="grid grid-cols-2 gap-4"
                    staggerDelay={80}
                    direction="right"
                  >
                    {techStack.map((t) => (
                      <div
                        key={t.name}
                        className="group rounded-xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white/[0.07]"
                      >
                        <div className="font-semibold text-white">
                          {t.name}
                        </div>
                        <div className="mt-1 text-xs text-zinc-400">
                          {t.detail}
                        </div>
                      </div>
                    ))}
                  </StaggerChildren>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </section>

        {/* Closing CTA */}
        <AnimateOnScroll>
          <section className="relative overflow-hidden bg-gradient-to-r from-accent-2 via-accent to-cyan-500 px-6 py-24 text-center text-[#04211f]">
            <div className="bg-grid absolute inset-0 opacity-20" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to trace your network?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[#04211f]/80">
                Free, open source, and 100% local. No account, no
                subscription, no catch.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/download"
                  className="flex items-center gap-2 rounded-full bg-[#04211f] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Download options
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-[#04211f]/30 px-5 py-2.5 text-sm font-medium text-[#04211f] transition hover:-translate-y-0.5 hover:bg-[#04211f]/10"
                >
                  <GithubIcon className="h-4 w-4" />
                  Star on GitHub
                </a>
              </div>
            </div>
          </section>
        </AnimateOnScroll>
      </main>
      <Footer />
    </>
  );
}
