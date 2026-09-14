'use client';

import {
  FileText,
  ScrollText,
  ShieldAlert,
  Network,
  GitBranch,
  Ban,
  RefreshCw,
  Mail,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicySection from "@/components/PolicySection";
import { GITHUB_URL, LICENSE_URL, CONTACT_EMAIL } from "@/lib/links";
import { useTranslation } from 'react-i18next';

export default function TermsPage() {
  const { t } = useTranslation();
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface/40 px-6 pt-24 pb-16 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
              <FileText className="h-4 w-4" />{t('effectiveDateAugust162026')}</div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('pageTermsofuse')}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{t('plainTermsForUsingFree')}</p>
          </div>
        </section>

        <div className="mx-auto max-w-2xl px-6 py-20">
          <PolicySection title={t('title1AcceptanceOfTerms')} icon={ScrollText}>
            <p>{t('byDownloadingInstallingOrUsing')}</p>
          </PolicySection>

          <PolicySection title={t('title2OpenSourceLicense')} icon={GitBranch}>
            <p>{t('pingrouteIsFreeAndOpen')}{" "}
              <a
                href={LICENSE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >{t('gnuLesserGeneralPublicLicense')}</a>{t('yourRightsToCopyModify')}</p>
          </PolicySection>

          <PolicySection title={t('title3AppropriateUse')} icon={Network}>
            <p>{t('pingrouteSendsIcmpPingAnd')}</p>
          </PolicySection>

          <PolicySection title={t('title4NoWarranty')} icon={ShieldAlert}>
            <p>{t('pingrouteIsProvidedLdquoAs')}</p>
          </PolicySection>

          <PolicySection title={t('title5LimitationOfLiability')} icon={Ban}>
            <p>{t('toTheMaximumExtentPermitted')}</p>
          </PolicySection>

          <PolicySection title={t('title6ThirdPartyDistribution')} icon={FileText}>
            <p>{t('wherePingrouteIsDistributedThrough')}</p>
          </PolicySection>

          <PolicySection title={t('title7ChangesToThese')} icon={RefreshCw}>
            <p>{t('theseTermsMayBeUpdated')}</p>
          </PolicySection>

          <PolicySection title={t('pageTitle8contact')} icon={Mail}>
            <p>{t('questionsAboutTheseTermsCan')}{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}{t('orRaisedAsAnIssue')}{" "}
              <a
                href={`${GITHUB_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >{t('githubRepository')}</a>
              .
            </p>
          </PolicySection>
        </div>
      </main>
      <Footer />
    </>
  );
}
