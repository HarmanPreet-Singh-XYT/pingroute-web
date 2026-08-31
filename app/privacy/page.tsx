'use client';

import {
  ShieldCheck,
  Database,
  ServerOff,
  Settings,
  RefreshCw,
  Mail,
  Lock,
  Network,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicySection from "@/components/PolicySection";
import { CONTACT_EMAIL } from "@/lib/links";
import { useTranslation } from 'react-i18next';

export default function PrivacyPolicyPage() {
  const { t } = useTranslation();
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface/40 px-6 pt-24 pb-16 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
              <ShieldCheck className="h-4 w-4" />{t('effectiveDateAugust162026')}</div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('pagePrivacypolicy')}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{t('pingrouteIsBuiltToRun')}</p>
          </div>
        </section>

        <div className="mx-auto max-w-2xl px-6 py-20">
          <PolicySection title={t('title1DataCollection')} icon={Database}>
            <p>{t('pingrouteDoesNotCollectStore')}</p>
          </PolicySection>

          <PolicySection title={t('title2NetworkProbing')} icon={Network}>
            <p>{t('pingrouteSendsIcmpPingAnd')}</p>
          </PolicySection>

          <PolicySection title={t('title3DataStorage')} icon={Lock}>
            <p>{t('savedTargetsFavoritesPingHistory')}</p>
          </PolicySection>

          <PolicySection title={t('title4ThirdPartyServices')} icon={ServerOff}>
            <p>{t('pingrouteDoesNotIntegrateAny')}</p>
          </PolicySection>

          <PolicySection title={t('title5YourControl')} icon={Settings}>
            <p>{t('youCanDeleteSavedTargets')}</p>
          </PolicySection>

          <PolicySection title={t('title6ChangesToThis')} icon={RefreshCw}>
            <p>{t('ifThisPolicyChangesThe')}</p>
          </PolicySection>

          <PolicySection title={t('pageTitle7contact')} icon={Mail}>
            <p>{t('questionsAboutThisPolicyCan')}{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}{t('orRaisedAsAnIssue')}{" "}
              <a
                href="https://github.com/HarmanPreet-Singh-XYT/PingRoute/issues"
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
