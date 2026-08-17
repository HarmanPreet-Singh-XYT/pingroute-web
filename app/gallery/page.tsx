import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const shots = [
  {
    src: "/images/screenshot-1.png",
    w: 3420,
    h: 2130,
    title: "Single-Flow View with Hop Inspector",
    description:
      "A single traceroute to 8.8.8.8 with stat overview cards, a sortable 12-hop table, live latency chart, and the Hop Inspector open on the final hop.",
  },
  {
    src: "/images/screenshot-2.png",
    w: 1920,
    h: 1009,
    title: "4-Flow Grid View (Dark)",
    description:
      "Four independent flows — google.com, twitch.tv, cal.com, and 8.8.8.8 — monitored simultaneously in a 2x2 grid, each with its own stats, hop table, and chart.",
  },
  {
    src: "/images/screenshot-3.png",
    w: 1920,
    h: 1080,
    title: "Overlapping Flow Windows",
    description:
      "Grid view and tab view shown together, comparing cal.com, figma.com, chatgpt.com, and claude.ai with the Hop Inspector and Incident Log open.",
  },
  {
    src: "/images/screenshot-4.png",
    w: 1592,
    h: 864,
    title: "Dark Mode Traceroute",
    description:
      "A 20-hop trace to google.com in dark mode, showing the Hop Inspector, Incident Log with 49 recorded events, and the packet loss trend chart.",
  },
  {
    src: "/images/screenshot-5.png",
    w: 1591,
    h: 859,
    title: "IP Geolocation Lookup (Light)",
    description:
      "The IP Info card for a hop on the route to claude.ai, showing a map, ASN, ISP/organization, anycast status, and city, region, and country.",
  },
  {
    src: "/images/screenshot-6.png",
    w: 1594,
    h: 866,
    title: "IP Geolocation Lookup (Dark)",
    description:
      "The same IP Info lookup in dark mode, resolving a hop on the route to google.com to its ASN, ISP, and location.",
  },
];

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Gallery
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              A closer look at PingRoute&apos;s interface across single-flow,
              split, and grid layouts, in both light and dark mode.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col gap-16">
            {shots.map((shot) => (
              <figure key={shot.src}>
                <div className="overflow-hidden rounded-xl border border-border">
                  <Image
                    src={shot.src}
                    alt={shot.title}
                    width={shot.w}
                    height={shot.h}
                    className="w-full"
                  />
                </div>
                <figcaption className="mt-4">
                  <h2 className="text-lg font-medium">{shot.title}</h2>
                  <p className="mt-1.5 text-sm text-muted">
                    {shot.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
