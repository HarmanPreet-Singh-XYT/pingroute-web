import I18nProvider from '../components/I18nProvider';
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PingRoute — Multi-Flow Network Diagnostics",
    template: "%s — PingRoute",
  },
  description:
    "PingRoute is a modern, high-performance network diagnostic and multi-flow telemetry tool. Real-time ping, traceroute, jitter, and packet loss visualization for macOS, Windows, Linux, and mobile.",
  metadataBase: new URL("https://pingroute.harmanita.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "PingRoute — Multi-Flow Network Diagnostics",
    description:
      "Real-time ping, traceroute, jitter, and packet loss visualization across multiple targets at once.",
    images: ["/images/screenshot-3.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PingRoute — Multi-Flow Network Diagnostics",
    description:
      "Real-time ping, traceroute, jitter, and packet loss visualization across multiple targets at once.",
    images: ["/images/screenshot-3.png"],
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.theme;
    var dark = stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <I18nProvider>
          {children}
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
