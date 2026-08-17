import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, SplitSquareHorizontal, Table2, Gauge, LineChart, Search, Globe, History, FolderHeart, Share2, type LucideIcon } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

type Section = {
  icon: LucideIcon;
  title: string;
  description: string;
  align: "left" | "right";
  image?: string;
  imageW?: number;
  imageH?: number;
  alt?: string;
};

const sections: Section[] = [
  {
    icon: Layers,
    title: "Multi-Flow & Multi-Tab Architecture",
    description:
      "Run multiple independent traceroute and ping flows against different targets at the same time. Add a tab with Cmd/Ctrl+T, close it with Cmd/Ctrl+W, jump straight to flow 1–9, duplicate, or rename — the tab bar is built for juggling a dozen targets without losing track.",
    image: "/images/screenshot-4.png",
    imageW: 1592,
    imageH: 864,
    alt: "PingRoute tab bar with a single active flow tab targeting google.com",
    align: "right" as const,
  },
  {
    icon: SplitSquareHorizontal,
    title: "Split & 4-Flow Grid Views",
    description:
      "Switch between a focused single-tab view, a 2-flow side-by-side split for A/B comparisons, or a full 2x2 grid to watch four targets at once. Any open flow can be assigned to any pane through the slot dropdown, and each pane shows its own live status.",
    image: "/images/screenshot-2.png",
    imageW: 1920,
    imageH: 1009,
    alt: "PingRoute 4-flow grid view with four independent traceroute panels",
    align: "left" as const,
  },
  {
    icon: Table2,
    title: "Real-Time Hop Telemetry",
    description:
      "Every hop reports live Min, Max, Avg, Last latency, and Packet Loss %. Click a column header to sort ascending, descending, or reset — IPv4 addresses sort numerically by octet, not as strings, so 10.0.0.1 correctly comes before 172.16.0.1.",
    image: "/images/screenshot-3.png",
    imageW: 1920,
    imageH: 1080,
    alt: "PingRoute multi-window comparison of traceroute flows across different targets",
    align: "right" as const,
  },
  {
    icon: Gauge,
    title: "Stat Overview Cards",
    description:
      "Hop count, max latency, average latency, last-hop jitter, and packet loss are surfaced as cards above the hop table, color-coded so a spike or loss event is visible before you even scan the rows.",
    align: "left" as const,
  },
  {
    icon: LineChart,
    title: "Interactive Visualizations",
    description:
      "Animated charts track latency, packet loss, jitter, and average latency over time. Switch the active metric per flow and expand any chart to a fullscreen view for a closer look at trends.",
    align: "right" as const,
  },
  {
    icon: Search,
    title: "Hop Inspector, Timeline & Incident Log",
    description:
      "Select any hop number to open the Hop Inspector: jitter, latency, min/max, domain name, and packets sent/received, with a dedicated trend chart. The Timeframe Timeline lets you scrub through a flow's history, and the Incident Log automatically tracks packet loss and latency spike events.",
    image: "/images/screenshot-1.png",
    imageW: 3420,
    imageH: 2130,
    alt: "PingRoute hop inspector panel showing per-hop jitter, latency, and packet statistics",
    align: "left" as const,
  },
  {
    icon: Globe,
    title: "IP Geolocation Lookup",
    description:
      "Click a hop's IP to open its IP Info card: a map, ASN, ISP/organization, anycast status, and city, region, and country — resolved without leaving the app.",
    image: "/images/screenshot-6.png",
    imageW: 1594,
    imageH: 866,
    alt: "PingRoute IP Info card showing a map, ASN, ISP, and location for a hop, in dark mode",
    align: "right" as const,
  },
  {
    icon: FolderHeart,
    title: "Target Directory & Quick History",
    description:
      "Save frequently tested hostnames and IPs with custom labels and favorite pins. Ping counters and last-tested timestamps help you track what you monitor most, and a LIFO history dropdown makes re-testing instant.",
    align: "right" as const,
  },
  {
    icon: History,
    title: "System Diagnostics",
    description:
      "One click surfaces active network interfaces, the default gateway, DNS servers, and overall system connectivity — useful context before you even start a trace.",
    align: "left" as const,
  },
  {
    icon: Share2,
    title: "Multi-Format Export & Share",
    description:
      "Export telemetry as an MTR-style ASCII report, CSV for spreadsheets, or structured JSON for automated pipelines. Capture and share a snapshot of any flow directly from the toolbar.",
    align: "right" as const,
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Everything you need to diagnose a network
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              PingRoute goes past a single traceroute — it&apos;s a workspace
              for watching many routes at once and understanding exactly
              where they degrade.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col gap-24">
            {sections.map((s) => (
              <div
                key={s.title}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 ${
                  s.align === "left" ? "" : ""
                }`}
              >
                <div className={s.align === "left" ? "lg:order-2" : ""}>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft">
                    <s.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {s.description}
                  </p>
                </div>
                <div className={s.align === "left" ? "lg:order-1" : ""}>
                  {s.image ? (
                    <div className="overflow-hidden rounded-xl border border-border">
                      <Image
                        src={s.image}
                        alt={s.alt ?? s.title}
                        width={s.imageW}
                        height={s.imageH}
                        className="w-full"
                      />
                    </div>
                  ) : (
                    <div className="bg-grid flex aspect-[4/3] items-center justify-center rounded-xl border border-border bg-surface">
                      <s.icon className="h-16 w-16 text-accent/30" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to see it on your own network?
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/download"
                className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04211f] transition hover:bg-accent-2"
              >
                Download PingRoute
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/gallery"
                className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground/90 transition hover:border-accent/50 hover:text-accent"
              >
                Browse the gallery
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
