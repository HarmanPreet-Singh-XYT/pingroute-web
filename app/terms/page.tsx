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

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface/40 px-6 pt-24 pb-16 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
              <FileText className="h-4 w-4" />
              Effective Date: August 16, 2026
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Terms of Use
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Plain terms for using free, open-source software.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-2xl px-6 py-20">
          <PolicySection title="1. Acceptance of Terms" icon={ScrollText}>
            <p>
              By downloading, installing, or using PingRoute, you agree to
              these terms. If you do not agree, do not use the application.
            </p>
          </PolicySection>

          <PolicySection title="2. Open Source License" icon={GitBranch}>
            <p>
              PingRoute is free and open-source software distributed under
              the{" "}
              <a
                href={LICENSE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                GNU Lesser General Public License v2.1 (LGPL-2.1)
              </a>
              . Your rights to copy, modify, and redistribute PingRoute are
              governed by that license, which takes precedence over this
              page in the event of any conflict.
            </p>
          </PolicySection>

          <PolicySection title="3. Appropriate Use" icon={Network}>
            <p>
              PingRoute sends ICMP ping and traceroute requests to hosts you
              specify. You are responsible for ensuring you have the right
              to probe any target you enter, and for complying with the
              acceptable-use policies of your network, ISP, and any target
              network. Do not use PingRoute to conduct denial-of-service
              activity or otherwise disrupt systems you do not own or have
              permission to test.
            </p>
          </PolicySection>

          <PolicySection title="4. No Warranty" icon={ShieldAlert}>
            <p>
              PingRoute is provided &ldquo;as is&rdquo;, without warranty of
              any kind, express or implied, including but not limited to
              warranties of merchantability, fitness for a particular
              purpose, and non-infringement, as set out in the LGPL-2.1
              license. Network telemetry (latency, packet loss, hop data) is
              informational and should not be relied upon as the sole basis
              for critical infrastructure decisions.
            </p>
          </PolicySection>

          <PolicySection title="5. Limitation of Liability" icon={Ban}>
            <p>
              To the maximum extent permitted by law, the authors and
              contributors of PingRoute are not liable for any damages
              arising from the use or inability to use the application,
              including any consequences of network probing performed
              through it.
            </p>
          </PolicySection>

          <PolicySection title="6. Third-Party Distribution" icon={FileText}>
            <p>
              Where PingRoute is distributed through a third-party platform
              such as the Microsoft Store, your use is also subject to that
              platform&apos;s terms and policies.
            </p>
          </PolicySection>

          <PolicySection title="7. Changes to These Terms" icon={RefreshCw}>
            <p>
              These terms may be updated from time to time. Continued use of
              PingRoute after a change constitutes acceptance of the revised
              terms.
            </p>
          </PolicySection>

          <PolicySection title="8. Contact" icon={Mail}>
            <p>
              Questions about these terms can be sent to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or raised as an issue on the{" "}
              <a
                href={`${GITHUB_URL}/issues`}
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
