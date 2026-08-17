import Link from "next/link";
import { ShieldCheck, Layers3, PenTool, Gauge, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GithubIcon } from "@/components/icons";
import { GITHUB_URL } from "@/lib/links";
import { techStack } from "@/lib/content";

const principles = [
  {
    icon: ShieldCheck,
    title: "Local by default",
    description:
      "PingRoute probes your network directly from your device. There's no telemetry, no account, and no remote server in the loop — every hop, chart, and export stays on your machine.",
  },
  {
    icon: Layers3,
    title: "Built for many flows at once",
    description:
      "Most diagnostic tools show you one traceroute at a time. PingRoute was designed around comparing several routes side by side, because that's usually how real debugging happens.",
  },
  {
    icon: Gauge,
    title: "Native performance, one codebase",
    description:
      "Flutter lets PingRoute ship a genuinely native-feeling app on desktop and mobile from a single codebase, with sandboxed platform-level ICMP probing rather than shelling out to system binaries.",
  },
  {
    icon: PenTool,
    title: "Details that matter to network people",
    description:
      "Smart IPv4 sorting, an automatically generated incident log, per-hop timelines — the kind of detail that only shows up when the person building the tool is also the person staring at hop tables at 2am.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              About PingRoute
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              A modern, high-performance network diagnostic tool that
              combines the route-tracing of <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-sm">traceroute</code>/
              <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-sm">mtr</code> with real-time
              multi-flow ping telemetry.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Why PingRoute
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Diagnosing a flaky connection usually means running the same
            traceroute or ping command against several hosts, in several
            terminal tabs, trying to keep the numbers straight in your head.
            PingRoute puts that entire workflow into one window: multiple
            flows, split-screen and grid comparisons, live charts for
            latency, jitter, and packet loss, and a hop inspector that
            surfaces the metrics you&apos;d otherwise have to calculate yourself.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            It&apos;s built for the moments where you need to watch more than one
            thing at once — comparing an ISP route against a VPN route,
            checking whether a spike is local to one hop or affecting an
            entire path, or keeping an eye on several remote hosts during an
            incident.
          </p>
        </section>

        <section className="border-y border-border bg-surface/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-center text-2xl font-semibold tracking-tight">
              What guides the design
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {principles.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft">
                    <p.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Tech stack
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            PingRoute is written in Dart on Flutter, styled with Fluent UI
            for a native-feeling desktop experience, and charts everything
            with fl_chart. Network probing runs through dart_ping and
            platform-level socket bindings, sandboxed on macOS rather than
            shelling out to system binaries.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {techStack.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-border bg-surface p-5 text-center"
              >
                <div className="text-base font-semibold">{t.name}</div>
                <div className="mt-1 text-xs text-muted">{t.detail}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Open source, LGPL-2.1 licensed
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              The full source is on GitHub — read it, build it, or open an
              issue if something looks off.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04211f] transition hover:bg-accent-2"
              >
                <GithubIcon className="h-4 w-4" />
                View on GitHub
              </a>
              <Link
                href="/download"
                className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground/90 transition hover:border-accent/50 hover:text-accent"
              >
                Download
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
