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

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface/40 px-6 pt-24 pb-16 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
              <ShieldCheck className="h-4 w-4" />
              Effective Date: August 16, 2026
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              PingRoute is built to run entirely on your device. This page
              explains exactly what that means.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-2xl px-6 py-20">
          <PolicySection title="1. Data Collection" icon={Database}>
            <p>
              PingRoute does not collect, store, or transmit any personal
              data to external servers. The app has no analytics SDK, no
              crash reporting service, and no account system.
            </p>
          </PolicySection>

          <PolicySection title="2. Network Probing" icon={Network}>
            <p>
              PingRoute sends ICMP ping and traceroute requests directly
              from your device to the hosts you specify. These requests go
              only to the targets you enter — never to a PingRoute-operated
              server, because none exists.
            </p>
          </PolicySection>

          <PolicySection title="3. Data Storage" icon={Lock}>
            <p>
              Saved targets, favorites, ping history, application settings,
              and exported telemetry (CSV, JSON, ASCII reports) are all
              stored locally on your device. PingRoute has no mechanism to
              access this data remotely.
            </p>
          </PolicySection>

          <PolicySection title="4. Third-Party Services" icon={ServerOff}>
            <p>
              PingRoute does not integrate any third-party analytics,
              advertising, or tracking services. Distribution through the
              Microsoft Store is subject to Microsoft&apos;s own store
              policies, which are separate from this policy.
            </p>
          </PolicySection>

          <PolicySection title="5. Your Control" icon={Settings}>
            <p>
              You can delete saved targets, clear history, or reset settings
              at any time from within the app. Uninstalling PingRoute
              removes its local data along with it.
            </p>
          </PolicySection>

          <PolicySection title="6. Changes to This Policy" icon={RefreshCw}>
            <p>
              If this policy changes, the update will be reflected on this
              page with a revised effective date.
            </p>
          </PolicySection>

          <PolicySection title="7. Contact" icon={Mail}>
            <p>
              Questions about this policy can be sent to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or raised as an issue on the{" "}
              <a
                href="https://github.com/HarmanPreet-Singh-XYT/PingRoute/issues"
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                GitHub repository
              </a>
              .
            </p>
          </PolicySection>
        </div>
      </main>
      <Footer />
    </>
  );
}
