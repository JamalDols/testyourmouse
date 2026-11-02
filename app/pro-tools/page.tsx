import type { Metadata } from "next";
import Link from "next/link";
import { ProTools } from "@/components/ProTools";

export const metadata: Metadata = {
  title: "Advanced Mouse Tools - Reaction Time, Aim & Sensor Analysis",
  description: "Free advanced mouse testing tools: reaction time test, aim accuracy test, sensor velocity analysis and click interval graph. No registration needed.",
  keywords: ["pro mouse tools", "advanced mouse test", "reaction time test", "sensor analysis", "professional mouse tester"],
  alternates: {
    canonical: "https://testyourmouse.com/pro-tools",
  },
  openGraph: {
    title: "Advanced Mouse Tools - Reaction Time, Aim & Sensor Analysis",
    description: "Free advanced mouse testing tools: reaction time, aim accuracy, sensor analysis and click interval graph.",
    url: "https://testyourmouse.com/pro-tools",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Pro Tools",
      },
    ],
  },
};

export default function ProToolsPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Advanced Mouse Tools</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Free advanced tests for gamers and hardware enthusiasts. Each tool also has its own page:{" "}
          <Link href="/reaction-time-test" className="text-cyan-400 underline hover:text-cyan-300">
            Reaction Time Test
          </Link>
          ,{" "}
          <Link href="/aim-test" className="text-cyan-400 underline hover:text-cyan-300">
            Aim Test
          </Link>{" "}
          and{" "}
          <Link href="/polling-rate-test" className="text-cyan-400 underline hover:text-cyan-300">
            Polling Rate Test
          </Link>
          .
        </p>
      </div>

      <ProTools />
    </div>
  );
}
