import Link from "next/link";
import { HelpCircle, ShieldCheck, Layers, Download, GitBranch, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AccordionItem from "@/components/Accordion";
import { AnimateOnScroll } from "@/components/motion";
import { GITHUB_URL, MS_STORE_URL } from "@/lib/links";

const groups = [
  {
    icon: HelpCircle,
    title: "General",
    items: [
      {
        q: "What does PingRoute actually do?",
        a: "It combines traceroute and ping into one app: for a target hostname or IP, it discovers each network hop and continuously pings it, showing live latency, jitter, and packet loss per hop. You can run several of these at once in tabs, a split view, or a 4-flow grid.",
      },
      {
        q: "How is this different from just running traceroute and ping in a terminal?",
        a: "Same underlying technique, different workflow. PingRoute gives you live charts, sortable hop tables, a saved target directory, side-by-side comparison of multiple targets, and export to CSV/JSON/ASCII — without juggling terminal tabs.",
      },
      {
        q: "Does PingRoute require admin/root privileges?",
        a: "Ping and traceroute traditionally need raw socket access, which can require elevated privileges depending on platform. PingRoute uses sandboxed, platform-appropriate probing (see the Privacy section below) rather than shelling out to system binaries where possible.",
      },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Data",
    items: [
      {
        q: "Does PingRoute send my data anywhere?",
        a: "No. There's no analytics SDK, no crash reporting service, and no account system. Probing requests go directly from your device to the hosts you type in — never to a PingRoute-operated server, because none exists.",
      },
      {
        q: "Where is my saved target directory and history stored?",
        a: "Locally on your device. Saved targets, favorites, ping history, and settings never leave your machine unless you explicitly export them.",
      },
      {
        q: "Is PingRoute open source?",
        a: "Yes, the full source is on GitHub under the LGPL-2.1 license. You can read exactly what it does rather than take our word for it.",
      },
    ],
  },
  {
    icon: Layers,
    title: "Features",
    items: [
      {
        q: "How many targets can I monitor at once?",
        a: "Up to four simultaneously in the 4-Flow Grid view, or two side by side in Split view. You can also keep an unlimited number of flows open as tabs and switch between them.",
      },
      {
        q: "Can I export the data I collect?",
        a: "Yes — as an MTR-style ASCII report, CSV for spreadsheets, or structured JSON for automated pipelines. You can also capture and share a snapshot of any flow directly from the toolbar.",
      },
      {
        q: "What's the Hop Inspector?",
        a: "Click any hop number in the table to open a panel with that hop's full metric breakdown — jitter, latency, min/max, domain name, packets sent/received — plus a dedicated trend chart for just that hop.",
      },
    ],
  },
  {
    icon: Download,
    title: "Platforms & Installation",
    items: [
      {
        q: "What platforms does PingRoute support?",
        a: "macOS, Windows, Linux, iOS, and Android. Windows users can install directly from the Microsoft Store; other platforms currently require building from source.",
      },
      {
        q: "Is there a Microsoft Store version?",
        a: `Yes — see the ${MS_STORE_URL.includes("apps.microsoft.com") ? "Download page" : "store listing"} for the direct link. It's the easiest way to install on Windows with automatic updates.`,
      },
      {
        q: "What do I need to build it myself?",
        a: "The Flutter SDK (3.8.0+) plus your platform's native toolchain: Xcode on macOS, Visual Studio 2022 with C++ workload on Windows, or clang/cmake/ninja-build/libgtk-3-dev on Linux. Full steps are on the Download page.",
      },
    ],
  },
  {
    icon: GitBranch,
    title: "Contributing & Support",
    items: [
      {
        q: "How do I report a bug?",
        a: "Use the Report Bug page, which opens a pre-filled GitHub issue, or file one directly on GitHub.",
      },
      {
        q: "Can I contribute code or documentation?",
        a: "Yes — see the Community page for ways to contribute, whether that's code, docs, testing, or just filing well-written issues.",
      },
      {
        q: "What license is PingRoute under?",
        a: "GNU Lesser General Public License v2.1 (LGPL-2.1). See the Terms of Use and Privacy Policy pages for details.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Everything about how PingRoute works, what it does with your
              data, and how to get involved.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-20">
          <div className="flex flex-col gap-12">
            {groups.map((g) => (
              <AnimateOnScroll key={g.title}>
                <div>
                  <div className="mb-2 flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft">
                      <g.icon className="h-4 w-4 text-accent" />
                    </div>
                    <h2 className="text-lg font-semibold">{g.title}</h2>
                  </div>
                  <div className="rounded-xl border border-border bg-surface px-5">
                    {g.items.map((item) => (
                      <AccordionItem key={item.q} question={item.q}>
                        {item.a}
                      </AccordionItem>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll delay={100}>
            <div className="mt-14 rounded-xl border border-border bg-surface-2 p-6 text-center">
              <p className="text-sm text-muted">
                Didn&apos;t find what you were looking for?
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  Contact us
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="text-border">&middot;</span>
                <a
                  href={`${GITHUB_URL}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  Browse GitHub Issues
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </>
  );
}
