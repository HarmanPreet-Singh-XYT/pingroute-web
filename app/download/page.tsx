import { Apple, MonitorSmartphone, Terminal, Smartphone, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { WindowsIcon, LinuxIcon } from "@/components/icons";
import { GITHUB_URL, MS_STORE_URL } from "@/lib/links";

const store = {
  title: "Microsoft Store",
  description:
    "The easiest way to install PingRoute on Windows. Automatic updates included.",
  icon: WindowsIcon,
  href: MS_STORE_URL,
  cta: "Get it on Microsoft Store",
  primary: true,
};

const sourcePlatforms = [
  {
    title: "macOS",
    icon: Apple,
    command: "flutter run -d macos",
    requirement: "Xcode & Command Line Tools (xcode-select --install)",
  },
  {
    title: "Windows",
    icon: WindowsIcon,
    command: "flutter run -d windows",
    requirement: "Visual Studio 2022 with Desktop development with C++",
  },
  {
    title: "Linux",
    icon: LinuxIcon,
    command: "flutter run -d linux",
    requirement: "clang, cmake, ninja-build, libgtk-3-dev",
  },
];

const mobilePlatforms = [
  { title: "iOS", icon: Apple, note: "Run via flutter run -d ios with Xcode installed." },
  { title: "Android", icon: Smartphone, note: "Run via flutter run -d android with an emulator or device attached." },
];

export default function DownloadPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Download PingRoute
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Free and open source under the LGPL-2.1 license. Available for
              macOS, Windows, Linux, iOS, and Android.
            </p>
          </div>
        </section>

        {/* Microsoft Store */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-accent/30 bg-accent-soft p-8 sm:flex-row sm:p-10">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-accent">
                <store.icon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">{store.title}</h2>
                <p className="mt-1 text-sm text-muted">{store.description}</p>
              </div>
            </div>
            <a
              href={store.href}
              target="_blank"
              rel="noreferrer"
              className="flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04211f] transition hover:bg-accent-2"
            >
              {store.cta}
            </a>
          </div>
        </section>

        {/* Build from source */}
        <section className="border-t border-border bg-surface/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight">
                Build from source
              </h2>
              <p className="mt-4 text-muted">
                PingRoute is a Flutter application. Requires the{" "}
                <a
                  href="https://docs.flutter.dev/get-started/install"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline"
                >
                  Flutter SDK
                </a>{" "}
                (3.8.0 or newer) and a native build toolchain for your target
                OS.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Terminal className="h-4 w-4 text-accent" />
                Clone & install dependencies
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-background p-4 text-sm font-mono text-foreground/90">
{`git clone ${GITHUB_URL}.git
cd PingRoute
flutter pub get`}
              </pre>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {sourcePlatforms.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <div className="flex items-center gap-2.5">
                    <p.icon className="h-5 w-5 text-accent" />
                    <h3 className="font-medium">{p.title}</h3>
                  </div>
                  <pre className="mt-4 overflow-x-auto rounded-lg bg-background p-3 text-xs font-mono text-foreground/90">
                    {p.command}
                  </pre>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {p.requirement}
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2 text-sm font-medium">
                <MonitorSmartphone className="h-4 w-4 text-accent" />
                Mobile (iOS & Android)
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {mobilePlatforms.map((p) => (
                  <div key={p.title} className="flex gap-3">
                    <p.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <div className="text-sm font-medium">{p.title}</div>
                      <p className="mt-1 text-xs text-muted">{p.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-auto mt-6 max-w-2xl">
              <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-5 text-sm text-muted">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  Run <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-foreground/90">flutter test</code> to
                  execute the test suite after installing dependencies.
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
