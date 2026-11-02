import Link from "next/link";
import { SpacebarCounter } from "@/components/SpacebarCounter";
import { SeoContent } from "@/components/SeoContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spacebar Counter - How Fast Can You Press Space?",
  description: "Free spacebar counter and speed test. Press the space bar as fast as you can in 5, 10, 30 or 60 seconds and see your presses per second.",
  keywords: ["spacebar counter", "spacebar clicker", "spacebar speed test", "space bar test", "how fast can you press space"],
  alternates: {
    canonical: "https://testyourmouse.com/spacebar-counter",
  },
  openGraph: {
    title: "Spacebar Counter - How Fast Can You Press Space?",
    description: "Press the space bar as fast as you can and see your presses per second.",
    url: "https://testyourmouse.com/spacebar-counter",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Spacebar Counter",
      },
    ],
  },
};

export default function SpacebarCounterPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Spacebar Counter</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Pick a duration and start pressing the space bar. The timer starts on your first press. Prefer clicking? Try the{" "}
          <Link href="/cps-test" className="text-cyan-400 underline hover:text-cyan-300">
            CPS Test
          </Link>
          .
        </p>
      </div>

      <SpacebarCounter />

      <SeoContent
        path="/spacebar-counter"
        title="Spacebar Counter"
        description="A browser-based speed test that counts how many times you press the space bar in a set time."
        applicationCategory="GameApplication"
        whatIsIt={{
          title: "What is a spacebar counter?",
          content:
            "A spacebar counter measures how many times you can press the space bar in a fixed time. The result is shown as total presses and as presses per second (SPS). Holding the key down does not count: only separate presses are registered, so auto-repeat cannot inflate your score.",
        }}
        whyItFails={{
          title: "Why are some presses not counted?",
          content:
            "If presses are missed, the space bar stabilizer may be sticking or the switch may be worn. Pressing very lightly can also fail to reach the actuation point. Compare your result with a different keyboard: a large difference usually points to the hardware rather than your technique.",
        }}
        howToInterpret={{
          title: "How to interpret your score",
          content:
            "Around 5 to 7 presses per second is typical. 8 to 10 is fast. Above 10 SPS usually requires alternating two fingers or thumbs. Shorter tests give higher scores because fatigue has less time to build up, so compare results using the same duration.",
        }}
        faqs={[
          {
            question: "What is a good spacebar score in 10 seconds?",
            answer: "Between 50 and 70 presses in 10 seconds is average. Above 80 is fast, and 100 or more is excellent.",
          },
          {
            question: "Does holding the space bar count?",
            answer: "No. Held keys send repeated events, which this counter ignores. Only distinct presses count.",
          },
          {
            question: "Can I use this to check if my space bar works?",
            answer:
              "Yes. If presses are missed while you tap at a steady pace, the space bar may be failing. Use the Keyboard Test to check every other key as well.",
          },
        ]}
      />
    </div>
  );
}
