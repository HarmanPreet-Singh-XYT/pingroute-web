"use client";

import Link from "next/link";
import { Mail, Bug, MessageSquareText, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import IssueForm, { type IssueField } from "@/components/IssueForm";
import { AnimateOnScroll } from "@/components/motion";
import { GITHUB_URL, CONTACT_EMAIL } from "@/lib/links";

const fields: IssueField[] = [
  { name: "subject", label: "Subject", type: "text", required: true, placeholder: "What's this about?" },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: ["General question", "Feature idea", "Documentation issue", "Something else"],
  },
  { name: "message", label: "Message", type: "textarea", required: true, rows: 6, placeholder: "Tell us what's on your mind..." },
];

function buildTitle(v: Record<string, string>) {
  const tag = v.category ? `[${v.category}] ` : "";
  return `${tag}${v.subject || "Contact form message"}`;
}

function buildBody(v: Record<string, string>) {
  return `### Category
${v.category || "_"}

### Message
${v.message || "_"}
`;
}

const otherPaths = [
  {
    icon: Bug,
    title: "Found a bug?",
    description: "Use the dedicated bug report form for faster triage.",
    href: "/report-bug",
    label: "Report a bug",
  },
  {
    icon: MessageSquareText,
    title: "Have an idea?",
    description: "Suggest a feature or improvement through the feedback form.",
    href: "/feedback",
    label: "Submit feedback",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted">
              <Mail className="h-3.5 w-3.5 text-accent" />
              Get in touch
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Contact
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Questions, ideas, or anything else that doesn&apos;t fit a bug
              report — this opens a GitHub issue so it&apos;s tracked in the
              open.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 py-20">
          <AnimateOnScroll>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mb-8 flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5 transition hover:border-accent/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft">
                  <Mail className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <div className="text-sm font-medium">Prefer email?</div>
                  <div className="text-xs text-muted">
                    For anything private, sensitive, or security-related.
                  </div>
                </div>
              </div>
              <span className="shrink-0 font-mono text-sm text-accent">
                {CONTACT_EMAIL}
              </span>
            </a>

            <IssueForm
              fields={fields}
              labels={["question"]}
              buildTitle={buildTitle}
              buildBody={buildBody}
              submitLabel="Open on GitHub"
            />
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherPaths.map((p) => (
                <Link
                  key={p.title}
                  href={p.href}
                  className="group rounded-xl border border-border bg-surface p-5 transition hover:border-accent/40"
                >
                  <p.icon className="mb-3 h-5 w-5 text-accent" />
                  <h3 className="text-sm font-semibold">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted">{p.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent">
                    {p.label}
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={160}>
            <p className="mt-10 text-center text-sm text-muted">
              Prefer to browse instead?{" "}
              <a
                href={`${GITHUB_URL}/discussions`}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                GitHub Discussions
              </a>{" "}
              or{" "}
              <a
                href={`${GITHUB_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                existing issues
              </a>
              .
            </p>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </>
  );
}
