import type { Metadata } from "next";
import { Suspense } from "react";
import { ProTools } from "@/components/ProTools";
import { SeoContent } from "@/components/SeoContent";

export const metadata: Metadata = {
  title: "Pro Mouse Tools - Aim, Sensor & Reaction Tests",
  description: "Free advanced mouse tests: reaction time, click precision on small targets, cursor speed and time between clicks. No payment or registration.",
  keywords: ["pro mouse tools", "advanced mouse test", "reaction time test", "sensor analysis", "professional mouse tester"],
  alternates: {
    canonical: "https://testyourmouse.com/pro-tools",
  },
  openGraph: {
    title: "Pro Tools - Advanced Mouse Testing",
    description: "Professional features for advanced mouse testing and analysis.",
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
        <h1 className="text-4xl font-bold text-cyan-400">Pro Mouse Tools</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Four advanced tests for reflexes, precision, cursor speed and click rhythm. All free.</p>
      </div>

      <Suspense>
        <ProTools />
      </Suspense>

      <SeoContent
        path="/pro-tools"
        title="Pro Mouse Tools"
        description="Free advanced mouse tests: reaction time, precision, cursor speed and click rhythm."
        whatIsIt={{
          title: "What is included?",
          content:
            "Reaction measures how fast you click after a signal. Precision asks you to hit 20 targets in three sizes. Sensor shows your cursor speed in pixels per second. Latency charts the time between consecutive clicks.",
        }}
        whyItFails={{
          title: "Why do results change between sessions?",
          content:
            "Your DPI, pointer speed, mouse pad and monitor refresh rate all affect these tests. Change one setting at a time and repeat the same test, or you won't know which change made the difference.",
        }}
        howToInterpret={{
          title: "How to compare two setups",
          content:
            "Run each test several times with your current setup and note the average. Change one thing, such as DPI, and repeat. A small difference between two single attempts is usually noise; a difference that holds across several attempts is worth keeping.",
        }}
        faqs={[
          { question: "Are the Pro Tools free?", answer: "Yes. All the tools are free and need no registration." },
          { question: "Can a website read my mouse DPI?", answer: "No. Browsers don't expose the DPI of a mouse. You can check it in the software of your mouse." },
        ]}
      />
    </div>
  );
}
