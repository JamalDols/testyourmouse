import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { CookieConsent } from "@/components/CookieConsent";
import { NavLink } from "@/components/NavLink";
import { DonationButton } from "@/components/DonationButton";
import { Mouse } from "lucide-react";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, tools } from "@/lib/tools";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://testyourmouse.com"),
  title: {
    default: "TestYourMouse - Test your mouse like a pro | Free Tools",
    template: "%s | TestYourMouse",
  },
  description:
    "Professional free tools to test your mouse: CPS Test, Double Click Test, Scroll Test, Tracking & Jitter Analysis, Click Visualizer and more. Optimize your gaming setup and improve your performance.",
  keywords: [
    "mouse test",
    "cps test",
    "double click test",
    "jitter test",
    "tracking test",
    "gaming mouse",
    "test dpi",
    "polling rate",
    "mouse sensor",
    "click speed test",
    "scroll test",
    "mouse analyzer",
    "mouse tester",
    "gaming mouse test",
  ],
  authors: [{ name: "TestYourMouse" }],
  creator: "TestYourMouse",
  publisher: "TestYourMouse",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://testyourmouse.com",
    title: "TestYourMouse - Test your mouse like a pro",
    description: "Professional free tools to test your mouse: CPS Test, Double Click Test, Tracking & Jitter and more.",
    siteName: "TestYourMouse",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Professional tools to test your mouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TestYourMouse - Test your mouse like a pro",
    description: "Professional free tools to test your mouse: CPS Test, Double Click Test, Tracking & Jitter and more.",
    images: ["/opengraph-image"],
    creator: "@testyourmouse",
  },
  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: process.env.VERCEL_ENV === "production",
    googleBot: {
      index: process.env.VERCEL_ENV === "production",
      follow: process.env.VERCEL_ENV === "production",
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://testyourmouse.com",
  },
  other: {
    "google-adsense-account": "ca-pub-7341280665681657",
  },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "TestYourMouse",
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      email: "support@testyourmouse.com",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "TestYourMouse",
      description: "Free online tools to test your mouse and keyboard: CPS, double click, polling rate, DPI, reaction time, aim, scroll wheel, sensor jitter, keyboard and sensitivity conversion.",
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={jetbrainsMono.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
        <div className="min-h-screen">
          {/* Header */}
          <header className="border-b border-cyan-500/20 sticky top-0 z-50 backdrop-blur-sm bg-background/80" role="banner">
            <div className="max-w-7xl mx-auto px-4 py-6">
              <Link href="/" className="flex items-center gap-3 mb-2 hover:opacity-80 transition-opacity w-fit">
                <Mouse className="w-8 h-8 text-cyan-400" aria-hidden="true" />
                <span className="text-3xl font-medium tracking-wider text-cyan-400">TestYourMouse</span>
              </Link>
              <p className="text-cyan-400/70 text-sm">Test your mouse like a pro</p>
            </div>

            {/* Navigation */}
            <nav className="border-t border-cyan-500/20" role="navigation" aria-label="Main navigation">
              <div className="max-w-7xl mx-auto px-4">
                <ul className="flex flex-wrap gap-2 py-3 justify-center">
                  <li>
                    <NavLink href="/">Home</NavLink>
                  </li>
                  <li>
                    <NavLink href="/click-visualizer">Click Visualizer</NavLink>
                  </li>
                  <li>
                    <NavLink href="/double-click">Double Click Test</NavLink>
                  </li>
                  <li>
                    <NavLink href="/cps-test">CPS Test</NavLink>
                  </li>
                  <li>
                    <NavLink href="/scroll-test">Scroll Test</NavLink>
                  </li>
                  <li>
                    <NavLink href="/tracking-jitter">Tracking & Jitter</NavLink>
                  </li>
                  <li>
                    <NavLink href="/polling-rate-test">Polling Rate</NavLink>
                  </li>
                  <li>
                    <NavLink href="/dpi-analyzer">DPI Analyzer</NavLink>
                  </li>
                  <li>
                    <NavLink href="/reaction-time-test">Reaction Time</NavLink>
                  </li>
                  <li>
                    <NavLink href="/aim-test">Aim Test</NavLink>
                  </li>
                  <li>
                    <NavLink href="/keyboard-test">Keyboard Test</NavLink>
                  </li>
                  <li>
                    <NavLink href="/pro-tools" isPro>
                      Advanced Tools
                    </NavLink>
                  </li>
                </ul>
              </div>
            </nav>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 py-8" role="main">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-cyan-500/20 mt-16 py-8" role="contentinfo">
            <div className="max-w-7xl mx-auto px-4 text-center text-sm text-cyan-400/50">
              <nav aria-label="All mouse tests" className="mb-6">
                <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                  {tools.map((tool) => (
                    <li key={tool.href}>
                      <Link href={tool.href} className="hover:text-cyan-400 transition-colors">
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <p>© {new Date().getFullYear()} TestYourMouse.com • Made with ❤️ for gamers and tech enthusiasts</p>
              <p className="mt-2">
                <Link href="/privacy-policy" className="hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </footer>

          {/* Buy Me a Coffee Button */}
          <DonationButton />

          {/* Cookie Consent Banner */}
          <CookieConsent />
        </div>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
