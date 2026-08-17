export const platforms = ["macOS", "Windows", "Linux", "iOS", "Android"];

export const shortcuts = [
  { keys: "Cmd / Ctrl + T", action: "Open new flow tab" },
  { keys: "Cmd / Ctrl + W", action: "Close active flow tab" },
  { keys: "Cmd / Ctrl + 1–9", action: "Switch to flow tab 1 through 9" },
  { keys: "Cmd / Ctrl + R", action: "Start / Pause active flow probing" },
  { keys: "Cmd / Ctrl + S", action: "Open probing parameters & settings" },
  { keys: "Cmd / Ctrl + E", action: "Open telemetry export dialog" },
  { keys: "Cmd / Ctrl + D", action: "Open target directory & favorites" },
  { keys: "Cmd / Ctrl + Shift + N", action: "Open system network diagnostics" },
];

export const techStack = [
  { name: "Flutter", detail: "Cross-platform UI framework" },
  { name: "Fluent UI", detail: "Design system" },
  { name: "fl_chart", detail: "Charts & graphs" },
  { name: "dart_ping", detail: "Sandboxed ICMP probing" },
];

export const coreFeatures = [
  {
    title: "Multi-Flow & Multi-Tab",
    description:
      "Run multiple independent traceroute and ping flows across different targets simultaneously. Add, close, switch, duplicate, or rename flow tabs with keyboard shortcuts.",
    icon: "Layers",
  },
  {
    title: "Split & Grid Views",
    description:
      "Compare routes side-by-side in a 2-flow split view, or monitor four targets at once in a 2x2 grid. Assign any open flow to any pane, and see per-slot status at a glance.",
    icon: "SplitSquareHorizontal",
  },
  {
    title: "Real-Time Hop Telemetry",
    description:
      "Live Min, Max, Avg, Last latency, and Packet Loss % for every hop along the route, with sortable columns and smart IPv4 ordering.",
    icon: "Table2",
  },
  {
    title: "Stat Overview Cards",
    description:
      "Hop count, max latency, average latency, jitter, and packet loss surfaced as glanceable cards above every flow, color-coded by severity.",
    icon: "Gauge",
  },
  {
    title: "Interactive Visualizations",
    description:
      "Animated charts for latency, packet loss, jitter, and average latency, switchable per flow, with a fullscreen chart view.",
    icon: "LineChart",
  },
  {
    title: "Hop Inspector",
    description:
      "Select any hop to see its full metric breakdown — jitter, latency, min/max, domain name, and packets sent/received — alongside a per-hop trend chart.",
    icon: "Search",
  },
  {
    title: "Timeframe Timeline & Incident Log",
    description:
      "Scrub through a flow's history on a timeline, and review an automatically generated incident log of packet loss and latency spikes.",
    icon: "History",
  },
  {
    title: "Target Directory",
    description:
      "Save frequently tested hosts with custom labels, favorite pins, and ping counters. Quick history for instant re-testing.",
    icon: "FolderHeart",
  },
  {
    title: "Diagnostics & Export",
    description:
      "Inspect network interfaces, gateway, and DNS in one click. Export telemetry as MTR-style ASCII, CSV, or structured JSON. Share a flow snapshot as an image.",
    icon: "Share2",
  },
  {
    title: "IP Geolocation Lookup",
    description:
      "Click any hop to see its IP Info card: a map, ASN, ISP/organization, anycast status, and city/region/country — resolved right from the hop table.",
    icon: "Globe",
  },
];

export const comparisonRows: [string, string | boolean, string | boolean, string | boolean][] = [
  ["Multiple targets at once", "Up to 4 in a grid", "One terminal per target", "One target"],
  ["Live charts (latency, jitter, loss)", true, false, "Text graph only"],
  ["Per-hop min/max/avg/last", true, "Varies", true],
  ["Split-screen comparison", true, false, false],
  ["Saved target directory", true, false, false],
  ["Export CSV / JSON / ASCII", true, "Varies", "Text only"],
  ["Native GUI app", true, false, false],
  ["Local-only, no telemetry", true, true, true],
  ["Free & open source", true, "Varies", true],
];
