'use client';

import {
  Code2,
  Book,
  Bug,
  Megaphone,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AnimateOnScroll, StaggerChildren } from "@/components/motion";
import { GithubIcon } from "@/components/icons";
import { GITHUB_URL } from "@/lib/links";
import { useTranslation } from 'react-i18next';

function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <pre className="my-3 overflow-x-auto rounded-lg border border-border bg-background p-4 font-mono text-xs text-foreground/90">
      {children}
    </pre>
  );
}

const ways = [
  {
    icon: Code2,
    title: "Code Contributions",
    headline: "Implement features, fix bugs, improve performance",
    whatToDo: [
      "Implement features from the roadmap or open issues",
      "Fix reported bugs",
      "Optimize probing performance and resource usage",
      "Refactor for maintainability, add tests",
    ],
    gettingStarted: (
      <>
        <p>1. Fork &amp; clone the repository.</p>
        <p>2. Install the Flutter SDK, then:</p>
        <CodeBlock>{`flutter pub get\nflutter run`}</CodeBlock>
        <p>
          3. Create a branch:{" "}
          <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-accent">
            git checkout -b feature/my-feature
          </code>
        </p>
        <p>4. Make changes, run `flutter test`.</p>
        <p>5. Open a pull request with a clear description.</p>
      </>
    ),
  },
  {
    icon: Book,
    title: "Documentation",
    headline: "Improve docs, write guides, fill in gaps",
    whatToDo: [
      "Improve the Docs page or README",
      "Write tutorials for specific workflows",
      "Document undocumented behavior you had to figure out yourself",
    ],
    gettingStarted: (
      <>
        <p>1. Identify a gap by reading the current docs.</p>
        <p>2. Write clear content, include screenshots where useful.</p>
        <p>3. Open a pull request against the repository.</p>
      </>
    ),
  },
  {
    icon: Bug,
    title: "Testing & Bug Reports",
    headline: "Find bugs, verify fixes, stress-test edge cases",
    whatToDo: [
      "Use PingRoute daily and report anything odd",
      "Reproduce issues others have reported",
      "Test across macOS, Windows, and Linux",
      "Try edge cases: unreachable hosts, IPv6, very long routes",
    ],
    gettingStarted: (
      <>
        <p>Check existing issues to avoid duplicates, then open a new one with:</p>
        <ul className="ml-5 list-disc space-y-1">
          <li>A clear title</li>
          <li>Steps to reproduce</li>
          <li>Expected vs actual behavior</li>
          <li>Your OS and PingRoute version</li>
        </ul>
        <p className="mt-2">
          Or use the{" "}
          <a href="/report-bug" className="text-accent hover:underline">
            Report Bug
          </a>{" "}
          page to pre-fill an issue.
        </p>
      </>
    ),
  },
  {
    icon: Megaphone,
    title: "Spread the Word",
    headline: "Help others discover PingRoute",
    whatToDo: [
      "Share it with people who debug networks regularly",
      "Write about your experience using it",
      "Star the repo — it genuinely helps visibility",
    ],
    gettingStarted: (
      <p>
        No process here — just tell people about it if you find it useful.
      </p>
    ),
  },
];

export default function CommunityPage() {
  const { t } = useTranslation();
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted">
              <Sparkles className="h-3.5 w-3.5 text-accent" />{t('openSourceCommunity')}</div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('joinThePingrouteCommunity')}</h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">{t('pingrouteIsBuiltInThe')}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${GITHUB_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04211f] transition hover:bg-accent-2"
              >{t('browseOpenIssues')}<ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground/90 transition hover:border-accent/50 hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" />{t('pageGithubrepo')}</a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24">
          <AnimateOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t('waysToContribute')}</h2>
              <p className="mt-4 text-muted">{t('pickWhateverMatchesYourSkills')}</p>
            </div>
          </AnimateOnScroll>

          <div className="mt-14 flex flex-col gap-8">
            {ways.map((w) => (
              <AnimateOnScroll key={w.title}>
                <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                  <div className="flex items-center gap-4 border-b border-border bg-surface-2 p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft">
                      <w.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{w.title}</h3>
                      <p className="text-sm text-accent">{w.headline}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-2">
                    <div>
                      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">{t('pageWhatyoucando')}</h4>
                      <ul className="space-y-2.5">
                        {w.whatToDo.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-muted"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">{t('pageGettingstarted')}</h4>
                      <div className="space-y-2 text-sm leading-relaxed text-muted [&_a]:text-accent">
                        {w.gettingStarted}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </section>

        {/* Code of conduct */}
        <section className="border-y border-border bg-surface/40">
          <div className="mx-auto max-w-4xl px-6 py-24">
            <AnimateOnScroll>
              <div className="mb-10 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('pageCodeofconduct')}</h2>
              </div>
              <p className="mb-8 leading-relaxed text-muted">{t('pingrouteIsCommittedToA')}</p>
            </AnimateOnScroll>

            <StaggerChildren
              className="grid grid-cols-1 gap-6 sm:grid-cols-2"
              staggerDelay={100}
              direction="fade"
            >
              <div className="rounded-xl border border-accent/30 bg-accent-soft p-6">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-accent">
                  <CheckCircle2 className="h-4 w-4" />{t('expectedBehavior')}</h3>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>{t('beRespectfulAndConsiderate')}</li>
                  <li>{t('useWelcomingInclusiveLanguage')}</li>
                  <li>{t('acceptConstructiveCriticismGracefully')}</li>
                  <li>{t('focusOnWhatSBest')}</li>
                </ul>
              </div>
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-red-500">
                  <ShieldCheck className="h-4 w-4" />{t('unacceptableBehavior')}</h3>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>{t('harassmentOrDiscriminationOfAny')}</li>
                  <li>{t('trollingInsultingOrDerogatoryComments')}</li>
                  <li>{t('personalOrPoliticalAttacks')}</li>
                  <li>{t('publishingOthersPrivateInformation')}</li>
                </ul>
              </div>
            </StaggerChildren>

            <AnimateOnScroll delay={100}>
              <p className="mt-8 rounded-xl border border-border bg-surface px-5 py-4 text-sm italic text-muted">{t('violationsCanBeReportedVia')}{" "}
                <a href="/contact" className="text-accent hover:underline">{t('pageContactpage')}</a>{t('allReportsAreTakenSeriously')}</p>
            </AnimateOnScroll>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <AnimateOnScroll>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('everyContributionMatters')}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">{t('whetherItSAPull')}</p>
            <div className="mt-8">
              <a
                href={`${GITHUB_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04211f] transition hover:bg-accent-2"
              >{t('browseOpenIssues')}<ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </>
  );
}
