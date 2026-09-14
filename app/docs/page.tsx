'use client';

import Link from "next/link";
import { Info, AlertTriangle, Lightbulb, HelpCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DocsSidebar, { type DocsSection } from "@/components/DocsSidebar";
import { GITHUB_URL } from "@/lib/links";
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  return (
    <>
      <Navbar />
      <div className="flex-1 pt-16">
        <div className="mx-auto flex max-w-6xl lg:px-0">
          <DocsSidebar sections={sections} />

          <main className="min-w-0 flex-1 px-6 py-12 lg:px-12">
            <div className="mb-10 border-b border-border pb-8">
              <h1 className="text-4xl font-semibold tracking-tight">{t('pageDocumentation')}</h1>
              <p className="mt-4 max-w-2xl text-muted">{t('everythingYouNeedToInstall')}</p>
            </div>

            <H2 id="getting-started">{t('pageGettingstarted')}</H2>

            <H3 id="installation">{t('page1installation')}</H3>
            <P>{t('windowsUsersCanInstallDirectly')}{" "}
              <Link href="/download" className="text-accent hover:underline">{t('pageDownloadpage')}</Link>{" "}{t('forPlatformSpecificInstructionsAnd')}</P>

            <H3 id="first-flow">{t('page2yourfirstflow')}</H3>
            <P>{t('onLaunchPingrouteOpensWith')}{" "}
              <Code>{t('pageCmdctrlr')}</Code>{t('toStartProbingHopsPopulate')}</P>
            <Callout type="tip" title={t('titleNoTargetYet')}>{t('tryAWellKnownPublic')}<Code>8.8.8.8</Code>{t('pageOr')}{" "}
              <Code>1.1.1.1</Code>{t('toSeeAFullTrace')}</Callout>

            <H3 id="interface">{t('page3interfacetour')}</H3>
            <List
              items={[
                <span key="toolbar">
                  <strong className="text-foreground">{t('pageToolbar')}</strong>{t('playPauseTargetFieldPing')}</span>,
                <span key="stats">
                  <strong className="text-foreground">{t('pageStatcards')}</strong>{t('hopCountMaxLatencyAverage')}</span>,
                <span key="table">
                  <strong className="text-foreground">{t('pageHoptable')}</strong>{t('everyHopWithIpResolved')}</span>,
                <span key="chart">
                  <strong className="text-foreground">{t('pageLivechart')}</strong>{" "}{t('switchableBetweenLatencyJitterPacket')}</span>,
                <span key="inspector">
                  <strong className="text-foreground">{t('pageHopinspector')}</strong>{" "}{t('clickAnyHopNumberFor')}</span>,
              ]}
            />

            <H2 id="core-concepts">{t('pageCoreconcepts')}</H2>

            <H3 id="flows-tabs">{t('page1flowstabs')}</H3>
            <P>
              A <strong className="text-foreground">{t('pageFlow')}</strong>{t('isASingleTraceroutePing')}{" "}
              <Code>{t('pageCmdctrlt')}</Code>{t('closeTheActiveOneWith')}{" "}
              <Code>{t('pageCmdctrlw')}</Code>{t('orJumpDirectlyToTab')}<Code>{t('pageCmdctrl1ndash9')}</Code>.
            </P>

            <H3 id="views">{t('2SplitGridViews')}</H3>
            <P>{t('switchBetweenThreeLayoutsFrom')}</P>
            <List
              items={[
                <span key="tabs">
                  <strong className="text-foreground">{t('pageTabs')}</strong>{t('oneFlowVisibleAtA')}</span>,
                <span key="split">
                  <strong className="text-foreground">{t('pageFlowsplit')}</strong>{t('twoFlowsSideBySide')}</span>,
                <span key="grid">
                  <strong className="text-foreground">{t('pageFlowgrid')}</strong>{t('a2x2MatrixEachPane')}</span>,
              ]}
            />

            <H3 id="hop-table">{t('page3hoptable')}</H3>
            <P>{t('clickAnyColumnHeaderIp')}{" "}
              <Code>10.0.0.1</Code>{t('correctlySortsBefore')}{" "}
              <Code>172.16.0.1</Code>{t('rightClickAHeaderFor')}</P>

            <H3 id="hop-inspector">{t('page4hopinspector')}</H3>
            <P>{t('selectingAHopOpensThe')}</P>

            <H3 id="ip-info">{t('page5ipgeolocation')}</H3>
            <P>{t('openTheIpInfoCard')}</P>

            <H3 id="charts">{t('6ChartsTimeline')}</H3>
            <P>{t('theLiveChartPanelSwitches')}</P>

            <H2 id="advanced">{t('pageAdvancedusage')}</H2>

            <H3 id="target-directory">{t('1TargetDirectory')}</H3>
            <P>{t('pagePress')}<Code>{t('pageCmdctrld')}</Code>{t('toOpenTheTargetDirectory')}</P>

            <H3 id="exporting">{t('page2exportingdata')}</H3>
            <P>{t('pagePress')}<Code>{t('pageCmdctrle')}</Code>{t('toOpenTheExportDialog')}</P>
            <List
              items={[
                <span key="ascii">
                  <strong className="text-foreground">{t('pageMtrascii')}</strong>{t('cleanTerminalStyleFormattedTraceroute')}</span>,
                <span key="csv">
                  <strong className="text-foreground">{t('pageCsv')}</strong>{t('readyForSpreadsheetAnalysisAnd')}</span>,
                <span key="json">
                  <strong className="text-foreground">{t('pageJson')}</strong>{t('structuredTelemetryForAutomatedPipelines')}</span>,
              ]}
            />
            <P>{t('youCanAlsoCaptureAnd')}</P>

            <H3 id="diagnostics">{t('3SystemDiagnostics')}</H3>
            <P>{t('pagePress')}<Code>{t('pageCmdctrlshiftn')}</Code>{t('toOpenSystemNetworkDiagnostics')}</P>

            <H2 id="troubleshooting">{t('troubleshooting')}</H2>
            <Callout type="warning" title={t('titleHopsShowingNoData')}>{t('someHopsAlongARoute')}</Callout>
            <Callout type="info" title={t('titleElevatedPermissions')}>{t('dependingOnYourPlatformPing')}</Callout>
            <P>{t('forAnythingNotCoveredHere')}{" "}
              <a
                href={`${GITHUB_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >{t('existingGithubIssues')}</a>{" "}{t('beforeFilingANewOne')}</P>

            <div className="mt-14 rounded-xl border border-border bg-surface-2 p-6 text-center">
              <h3 className="flex items-center justify-center gap-2 text-sm font-semibold">
                <HelpCircle className="h-4 w-4 text-accent" />{t('pageNeedmorehelp')}</h3>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm">
                <Link href="/faq" className="text-accent hover:underline">{t('pageFaq')}</Link>
                <span className="text-border">{t('pageMiddot')}</span>
                <Link href="/contact" className="text-accent hover:underline">{t('pageContact')}</Link>
                <span className="text-border">{t('pageMiddot')}</span>
                <Link
                  href="/report-bug"
                  className="text-accent hover:underline"
                >{t('pageReportabug')}</Link>
              </div>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </>
  );
}
