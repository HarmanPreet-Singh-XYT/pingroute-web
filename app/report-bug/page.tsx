"use client";

import { Bug, ShieldAlert, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import IssueForm, { type IssueField } from "@/components/IssueForm";
import { AnimateOnScroll } from "@/components/motion";
import { GITHUB_URL, CONTACT_EMAIL } from "@/lib/links";

const severities = [
  { level: "Critical", color: "#ef4444", desc: "App won't launch, crashes, or data loss." },
  { level: "High", color: "#f97316", desc: "A major feature is broken with no workaround." },
  { level: "Medium", color: "#eab308", desc: "A feature is partially broken; a workaround exists." },
  { level: "Low", color: "#22c55e", desc: "Minor or cosmetic issue." },
];

const fields: IssueField[] = [
  { name: "title", label: "Bug title", type: "text", required: true, placeholder: "Hop table doesn't sort IPv4 addresses correctly" },
  { name: "severity", label: "Severity", type: "select", options: severities.map((s) => s.level) },
  { name: "platform", label: "Platform", type: "select", options: ["macOS", "Windows", "Linux", "iOS", "Android"] },
  { name: "version", label: "PingRoute version", type: "text", placeholder: "e.g. 1.0.0 (Settings → About)" },
  { name: "steps", label: "Steps to reproduce", type: "textarea", required: true, rows: 4, placeholder: "1. Open a flow to 8.8.8.8\n2. Sort the IP column\n3. ..." },
  { name: "expected", label: "Expected behavior", type: "textarea", rows: 2 },
  { name: "actual", label: "Actual behavior", type: "textarea", rows: 2 },
];

function buildTitle(v: Record<string, string>) {
  const tag = v.severity ? `[${v.severity}] ` : "";
  return `${tag}${v.title || "Bug report"}`;
}

function buildBody(v: Record<string, string>) {
  return `### Bug Description
${v.title || "_"}

### Severity
${v.severity || "_"}

### Platform
${v.platform || "_"}

### PingRoute Version
${v.version || "_"}

### Steps to Reproduce
${v.steps || "_"}

### Expected Behavior
${v.expected || "_"}

### Actual Behavior
${v.actual || "_"}
`;
}

export default function ReportBugPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted">
              <Bug className="h-3.5 w-3.5 text-accent" />
              Help us improve
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Report a bug
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Found something that isn&apos;t working right? A clear report
              is the fastest way to get it fixed.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 py-20">
          <AnimateOnScroll>
            <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                <p className="text-sm text-foreground/90">
                  <strong>Security vulnerability?</strong> Please don&apos;t
                  file a public issue. Email{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-accent hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  directly instead.
                </p>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={80}>
            <IssueForm
              fields={fields}
              labels={["bug"]}
              buildTitle={buildTitle}
              buildBody={buildBody}
              submitLabel="Open Bug Report on GitHub"
            />
          </AnimateOnScroll>

          <AnimateOnScroll delay={140}>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {severities.map((s) => (
                <div
                  key={s.level}
                  className="rounded-xl border border-border bg-surface p-4"
                  style={{ borderLeftColor: s.color, borderLeftWidth: 3 }}
                >
                  <span
                    className="mb-1.5 inline-block rounded px-2 py-0.5 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: s.color }}
                  >
                    {s.level}
                  </span>
                  <p className="text-xs text-muted">{s.desc}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <div className="mt-10 rounded-xl border border-border bg-surface-2 p-5">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                Before you report
              </h3>
              <ul className="space-y-1.5 text-sm text-muted">
                <li>Search existing issues to avoid duplicates</li>
                <li>Confirm you&apos;re on the latest version</li>
                <li>Note your OS and PingRoute version</li>
              </ul>
              <a
                href={`${GITHUB_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm text-accent hover:underline"
              >
                Browse existing issues →
              </a>
            </div>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </>
  );
}
