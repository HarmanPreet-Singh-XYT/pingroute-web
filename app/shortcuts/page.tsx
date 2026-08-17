import { Layers, Play, Settings2, Compass } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const groups = [
  {
    icon: Layers,
    title: "Flow & Tab Management",
    items: [
      { keys: "Cmd / Ctrl + T", action: "Open new flow tab" },
      { keys: "Cmd / Ctrl + W", action: "Close active flow tab" },
      { keys: "Cmd / Ctrl + 1–9", action: "Switch to flow tab 1 through 9" },
    ],
  },
  {
    icon: Play,
    title: "Probing Controls",
    items: [
      { keys: "Cmd / Ctrl + R", action: "Start / Pause active flow probing" },
      { keys: "Cmd / Ctrl + S", action: "Open probing parameters & settings" },
    ],
  },
  {
    icon: Compass,
    title: "Data & Export",
    items: [
      { keys: "Cmd / Ctrl + E", action: "Open telemetry export dialog" },
      { keys: "Cmd / Ctrl + D", action: "Open target directory & favorites" },
    ],
  },
  {
    icon: Settings2,
    title: "System",
    items: [
      { keys: "Cmd / Ctrl + Shift + N", action: "Open system network diagnostics" },
    ],
  },
];

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex items-center rounded-md border border-border bg-surface-2 px-2 py-1 text-xs font-mono text-foreground/90">
      {children}
    </kbd>
  );
}

export default function ShortcutsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Keyboard Shortcuts
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Every core action in PingRoute has a shortcut, so managing
              flows never interrupts watching the data. On Windows and
              Linux, use Ctrl in place of Cmd.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-20">
          <div className="flex flex-col gap-12">
            {groups.map((g) => (
              <div key={g.title}>
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft">
                    <g.icon className="h-4 w-4 text-accent" />
                  </div>
                  <h2 className="text-lg font-semibold">{g.title}</h2>
                </div>
                <div className="overflow-hidden rounded-xl border border-border">
                  {g.items.map((item, i) => (
                    <div
                      key={item.keys}
                      className={`flex items-center justify-between px-5 py-3.5 text-sm ${
                        i % 2 === 0 ? "bg-surface" : "bg-surface-2"
                      }`}
                    >
                      <span className="text-muted">{item.action}</span>
                      <Kbd>{item.keys}</Kbd>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick workflow */}
        <section className="border-t border-border bg-surface/40">
          <div className="mx-auto max-w-3xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight">
              A typical workflow
            </h2>
            <ol className="mt-6 space-y-5">
              {[
                {
                  step: "Open a flow",
                  detail:
                    "Press Cmd/Ctrl+T, enter a hostname or IP as the target, and set your ping interval.",
                },
                {
                  step: "Start probing",
                  detail:
                    "Press Cmd/Ctrl+R to start. Hop rows populate as traceroute discovers each hop, and telemetry begins streaming.",
                },
                {
                  step: "Compare routes",
                  detail:
                    "Switch to 2-Flow Split or 4-Flow Grid view to run more targets side by side, assigning any open tab to any pane.",
                },
                {
                  step: "Inspect a hop",
                  detail:
                    "Click a hop number to open the Hop Inspector for its full metric breakdown and trend chart.",
                },
                {
                  step: "Export or save",
                  detail:
                    "Press Cmd/Ctrl+E to export as ASCII, CSV, or JSON, or Cmd/Ctrl+D to save the target to your directory for next time.",
                },
              ].map((s, i) => (
                <li key={s.step} className="flex gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-medium">{s.step}</div>
                    <p className="mt-1 text-sm text-muted">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
