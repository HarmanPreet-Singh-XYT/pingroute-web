import Link from "next/link";
import { Info, AlertTriangle, Lightbulb, HelpCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DocsSidebar, { type DocsSection } from "@/components/DocsSidebar";
import { GITHUB_URL } from "@/lib/links";

const sections: DocsSection[] = [
  { id: "getting-started", label: "1. Getting Started" },
  { id: "installation", label: "Installation", depth: 1 },
  { id: "first-flow", label: "Your First Flow", depth: 1 },
  { id: "interface", label: "Interface Tour", depth: 1 },
  { id: "core-concepts", label: "2. Core Concepts" },
  { id: "flows-tabs", label: "Flows & Tabs", depth: 1 },
  { id: "views", label: "Split & Grid Views", depth: 1 },
  { id: "hop-table", label: "Hop Table", depth: 1 },
  { id: "hop-inspector", label: "Hop Inspector", depth: 1 },
  { id: "ip-info", label: "IP Geolocation", depth: 1 },
  { id: "charts", label: "Charts & Timeline", depth: 1 },
  { id: "advanced", label: "3. Advanced Usage" },
  { id: "target-directory", label: "Target Directory", depth: 1 },
  { id: "exporting", label: "Exporting Data", depth: 1 },
  { id: "diagnostics", label: "System Diagnostics", depth: 1 },
  { id: "troubleshooting", label: "4. Troubleshooting" },
];

function Callout({
  type = "info",
  title,
  children,
}: {
  type?: "info" | "warning" | "tip";
  title?: string;
  children: React.ReactNode;
}) {
  const styles = {
    info: "border-accent/30 bg-accent-soft text-accent",
    warning: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    tip: "border-accent/30 bg-accent-soft text-accent",
  };
  const icons = { info: Info, warning: AlertTriangle, tip: Lightbulb };
  const Icon = icons[type];

  return (
    <div className={`mb-6 rounded-xl border p-4 ${styles[type]}`}>
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" />
        <div className="text-sm text-foreground/90">
          {title && <strong className="mb-1 block">{title}</strong>}
          <div className="text-muted">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-sm text-foreground/90">
      {children}
    </code>
  );
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 border-b border-border pb-2 pt-12 text-2xl font-semibold tracking-tight first:pt-0"
    >
      {children}
    </h2>
  );
}

function H3({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="scroll-mt-24 pt-8 pb-3 text-lg font-semibold">
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-sm leading-relaxed text-muted">{children}</p>;
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mb-6 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-muted">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <div className="flex-1 pt-16">
        <div className="mx-auto flex max-w-6xl lg:px-0">
          <DocsSidebar sections={sections} />

          <main className="min-w-0 flex-1 px-6 py-12 lg:px-12">
            <div className="mb-10 border-b border-border pb-8">
              <h1 className="text-4xl font-semibold tracking-tight">
                Documentation
              </h1>
              <p className="mt-4 max-w-2xl text-muted">
                Everything you need to install PingRoute, run your first
                multi-flow trace, and get the most out of the hop inspector
                and export tools.
              </p>
            </div>

            <H2 id="getting-started">1. Getting Started</H2>

            <H3 id="installation">1.1 Installation</H3>
            <P>
              Windows users can install directly from the Microsoft Store.
              macOS, Linux, iOS, and Android currently require building from
              source with the Flutter SDK. See the{" "}
              <Link href="/download" className="text-accent hover:underline">
                Download page
              </Link>{" "}
              for platform-specific instructions and prerequisites.
            </P>

            <H3 id="first-flow">1.2 Your First Flow</H3>
            <P>
              On launch, PingRoute opens with an empty flow tab. Type a
              hostname or IP into the Target Name/IP field, set a ping
              interval, and press the play button (or{" "}
              <Code>Cmd/Ctrl + R</Code>) to start probing. Hops populate as
              traceroute discovers them, and telemetry begins streaming
              immediately.
            </P>
            <Callout type="tip" title="No target yet?">
              Try a well-known public resolver like <Code>8.8.8.8</Code> or{" "}
              <Code>1.1.1.1</Code> to see a full trace without needing to
              know a specific host.
            </Callout>

            <H3 id="interface">1.3 Interface Tour</H3>
            <List
              items={[
                <span key="toolbar">
                  <strong className="text-foreground">Toolbar:</strong> play/pause,
                  target field, ping interval, latency threshold legend, and
                  quick-access icons for diagnostics, screenshot, share, and
                  settings.
                </span>,
                <span key="stats">
                  <strong className="text-foreground">Stat cards:</strong> hop
                  count, max latency, average latency, last-hop jitter, and
                  packet loss, updated live.
                </span>,
                <span key="table">
                  <strong className="text-foreground">Hop table:</strong> every
                  hop with IP, resolved name, min/max/avg/last latency, and
                  packet loss percentage.
                </span>,
                <span key="chart">
                  <strong className="text-foreground">Live chart:</strong>{" "}
                  switchable between latency, jitter, packet loss, and average
                  latency.
                </span>,
                <span key="inspector">
                  <strong className="text-foreground">Hop Inspector:</strong>{" "}
                  click any hop number for its full metric breakdown and a
                  dedicated trend chart.
                </span>,
              ]}
            />

            <H2 id="core-concepts">2. Core Concepts</H2>

            <H3 id="flows-tabs">2.1 Flows & Tabs</H3>
            <P>
              A <strong className="text-foreground">flow</strong> is a single
              traceroute + ping session against one target. Each flow lives
              in its own tab — open a new one with{" "}
              <Code>Cmd/Ctrl + T</Code>, close the active one with{" "}
              <Code>Cmd/Ctrl + W</Code>, or jump directly to tab 1&ndash;9
              with <Code>Cmd/Ctrl + 1&ndash;9</Code>.
            </P>

            <H3 id="views">2.2 Split & Grid Views</H3>
            <P>
              Switch between three layouts from the toolbar at the top of the
              window:
            </P>
            <List
              items={[
                <span key="tabs">
                  <strong className="text-foreground">Tabs</strong> — one flow
                  visible at a time, full detail.
                </span>,
                <span key="split">
                  <strong className="text-foreground">2-Flow Split</strong> —
                  two flows side by side for direct comparison.
                </span>,
                <span key="grid">
                  <strong className="text-foreground">4-Flow Grid</strong> — a
                  2x2 matrix. Each pane has a dropdown to assign any open tab
                  to that slot.
                </span>,
              ]}
            />

            <H3 id="hop-table">2.3 Hop Table</H3>
            <P>
              Click any column header (IP, Hop, Name, Min, Max, Avg, Last,
              PL%) to sort ascending, then descending, then reset. IPv4
              addresses sort numerically by octet rather than as strings, so{" "}
              <Code>10.0.0.1</Code> correctly sorts before{" "}
              <Code>172.16.0.1</Code>. Right-click a header for quick
              filter/search and sort controls, or right-click a hop row to
              copy its IP, bookmark it as a target, or launch a new flow
              probing that specific hop.
            </P>

            <H3 id="hop-inspector">2.4 Hop Inspector</H3>
            <P>
              Selecting a hop opens the Hop Inspector: jitter, latency,
              min/max, domain name, and packets sent/received for that hop
              specifically, with its own trend chart. Use the Timeframe
              Timeline to scrub through a flow&apos;s history, or the
              Incident Log to review automatically tracked packet loss and
              latency spike events.
            </P>

            <H3 id="ip-info">2.5 IP Geolocation</H3>
            <P>
              Open the IP Info card on any hop to resolve it further: a map
              of the approximate location, ASN, ISP/organization, anycast
              status, and city, region, and country. Useful for spotting
              which network operator a slow hop belongs to without leaving
              the app.
            </P>

            <H3 id="charts">2.6 Charts & Timeline</H3>
            <P>
              The live chart panel switches between latency, packet loss,
              jitter, and average latency per flow. Charts update in real
              time as new ping results arrive at the configured interval.
            </P>

            <H2 id="advanced">3. Advanced Usage</H2>

            <H3 id="target-directory">3.1 Target Directory</H3>
            <P>
              Press <Code>Cmd/Ctrl + D</Code> to open the Target Directory.
              Save frequently tested hosts with custom labels and favorite
              pins; PingRoute tracks ping counters and last-tested
              timestamps automatically. A LIFO history dropdown in the
              target bar gives instant access to recent targets without
              saving them permanently.
            </P>

            <H3 id="exporting">3.2 Exporting Data</H3>
            <P>
              Press <Code>Cmd/Ctrl + E</Code> to open the export dialog.
              Three formats are available:
            </P>
            <List
              items={[
                <span key="ascii">
                  <strong className="text-foreground">MTR ASCII</strong> —
                  clean terminal-style formatted traceroute tables.
                </span>,
                <span key="csv">
                  <strong className="text-foreground">CSV</strong> — ready
                  for spreadsheet analysis and time-series logging.
                </span>,
                <span key="json">
                  <strong className="text-foreground">JSON</strong> —
                  structured telemetry for automated pipelines.
                </span>,
              ]}
            />
            <P>
              You can also capture and share a snapshot of any flow directly
              from the toolbar&apos;s share icon.
            </P>

            <H3 id="diagnostics">3.3 System Diagnostics</H3>
            <P>
              Press <Code>Cmd/Ctrl + Shift + N</Code> to open System Network
              Diagnostics: active network interfaces, default gateway, DNS
              servers, and overall connectivity — useful context before you
              even start a trace.
            </P>

            <H2 id="troubleshooting">4. Troubleshooting</H2>
            <Callout type="warning" title="Hops showing no data">
              Some hops along a route may not respond to probes at all
              (routers configured to drop or rate-limit ICMP) — this shows
              as dashes in the table and is normal, not a bug. As long as
              later hops resolve, the trace is working correctly.
            </Callout>
            <Callout type="info" title="Elevated permissions">
              Depending on your platform, ping and traceroute may need
              elevated network permissions to open raw sockets. If probing
              fails immediately on launch, check your OS&apos;s network
              permission prompts.
            </Callout>
            <P>
              For anything not covered here, search{" "}
              <a
                href={`${GITHUB_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                existing GitHub issues
              </a>{" "}
              before filing a new one.
            </P>

            <div className="mt-14 rounded-xl border border-border bg-surface-2 p-6 text-center">
              <h3 className="flex items-center justify-center gap-2 text-sm font-semibold">
                <HelpCircle className="h-4 w-4 text-accent" />
                Need more help?
              </h3>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm">
                <Link href="/faq" className="text-accent hover:underline">
                  FAQ
                </Link>
                <span className="text-border">&middot;</span>
                <Link href="/contact" className="text-accent hover:underline">
                  Contact
                </Link>
                <span className="text-border">&middot;</span>
                <Link
                  href="/report-bug"
                  className="text-accent hover:underline"
                >
                  Report a Bug
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </>
  );
}
