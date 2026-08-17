import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { GITHUB_URL, LICENSE_URL, CONTACT_EMAIL } from "@/lib/links";

const columns = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/features" },
      { name: "Gallery", href: "/gallery" },
      { name: "Shortcuts", href: "/shortcuts" },
      { name: "Download", href: "/download" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Docs", href: "/docs" },
      { name: "FAQ", href: "/faq" },
      { name: "About", href: "/about" },
      { name: "GitHub Repo", href: GITHUB_URL, external: true },
    ],
  },
  {
    title: "Community",
    links: [
      { name: "Community & Contributing", href: "/community" },
      { name: "Contact", href: "/contact" },
      { name: "Report a Bug", href: "/report-bug" },
      { name: "Submit Feedback", href: "/feedback" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Use", href: "/terms" },
      { name: "LGPL-2.1 License", href: LICENSE_URL, external: true },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/images/icon.png"
                alt="PingRoute"
                width={26}
                height={26}
                className="rounded-md"
              />
              <span className="text-sm font-semibold tracking-tight">
                PingRoute
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              A modern, multi-flow network diagnostic tool combining
              traceroute and real-time ping telemetry. 100% local, no
              analytics.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-sm text-foreground/90 transition hover:border-accent/50 hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" />
                Star on GitHub
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-sm text-foreground/90 transition hover:border-accent/50 hover:text-accent"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) =>
                  "external" in link && link.external ? (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted transition hover:text-accent"
                      >
                        {link.name}
                      </a>
                    </li>
                  ) : (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-muted transition hover:text-accent"
                      >
                        {link.name}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted sm:flex-row">
          <span>&copy; {currentYear} PingRoute. Open source under LGPL-2.1.</span>
          <span>Built with Flutter</span>
        </div>
      </div>
    </footer>
  );
}
