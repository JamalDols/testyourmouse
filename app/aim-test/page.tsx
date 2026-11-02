import { PixelPerfectTest } from "@/components/pro/PixelPerfectTest";
import { SeoContent } from "@/components/SeoContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aim Test - Mouse Accuracy & Precision Trainer Online",
  description: "Free online aim test. Click small random targets in easy, medium or hard mode to measure your mouse accuracy and precision. No download needed.",
  keywords: ["aim test", "aim trainer online", "mouse accuracy test", "mouse precision test", "click accuracy test", "target clicking game"],
  alternates: {
    canonical: "https://testyourmouse.com/aim-test",
  },
  openGraph: {
    title: "Aim Test - Mouse Accuracy & Precision Trainer Online",
    description: "Click small random targets to measure your mouse accuracy and precision. Free, no download.",
    url: "https://testyourmouse.com/aim-test",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Aim Test",
      },
    ],
  },
};

export default function AimTestPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Aim Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Choose a difficulty and click every target as precisely as you can. Your accuracy is the share of clicks that hit a target.</p>
      </div>

      <PixelPerfectTest />

      <SeoContent
        path="/aim-test"
        title="Mouse Aim & Accuracy Test"
        description="A browser-based aim test that measures how precisely you can click small random targets with your mouse."
        applicationCategory="GameApplication"
        whatIsIt={{
          title: "What is an aim test?",
          content:
            "An aim test measures mouse precision. Targets appear at random positions and you must click them; every click that misses lowers your accuracy. Harder modes use smaller targets, which demand finer control of your hand, sensor and sensitivity settings.",
        }}
        whyItFails={{
          title: "Why is my accuracy low?",
          content:
            "Low accuracy usually comes from sensitivity that is too high, a cursor acceleration setting ('Enhance pointer precision' in Windows), a dirty or uneven mouse pad, or sensor jitter. If your cursor shakes or jumps, run the Tracking & Jitter test to rule out a hardware problem.",
        }}
        howToInterpret={{
          title: "How to interpret your score",
          content:
            "Accuracy above 90% on medium is a solid result. On hard, anything above 80% shows very good fine motor control. If you are fast but below 70%, lower your sensitivity or slow down slightly; consistent accuracy matters more than speed in most shooters.",
        }}
        faqs={[
          {
            question: "What DPI is best for aiming?",
            answer:
              "Most competitive FPS players use 400 to 1600 DPI combined with a low in-game sensitivity. What matters is the total distance your hand moves for a full turn, not the DPI number alone.",
          },
          {
            question: "Should I turn off mouse acceleration?",
            answer:
              "For gaming, yes. In Windows, disable 'Enhance pointer precision' in Mouse settings. Without acceleration the same hand movement always moves the cursor the same distance, which builds muscle memory.",
          },
          {
            question: "Is this aim test the same as an aim trainer?",
            answer:
              "It is a quick precision check. Dedicated aim trainers offer tracking and flicking scenarios; this test focuses on clean, accurate clicks and works instantly in the browser.",
          },
        ]}
      />
    </div>
  );
}
