import { ReactionTimeTest } from "@/components/pro/ReactionTimeTest";
import { SeoContent } from "@/components/SeoContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reaction Time Test - Measure Your Click Reaction Speed in ms",
  description: "Free reaction time test. Click as soon as the screen turns green and measure your reaction speed in milliseconds. Compare your average and best times with gamer benchmarks.",
  keywords: ["reaction time test", "reaction speed test", "click reaction test", "human benchmark reaction time", "gamer reaction time", "reflex test"],
  alternates: {
    canonical: "https://testyourmouse.com/reaction-time-test",
  },
  openGraph: {
    title: "Reaction Time Test - Measure Your Click Reaction Speed in ms",
    description: "Click as soon as the screen turns green and measure your reaction speed in milliseconds.",
    url: "https://testyourmouse.com/reaction-time-test",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Reaction Time Test",
      },
    ],
  },
};

export default function ReactionTimePage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Reaction Time Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Click to start, wait for the screen to turn green, then click as fast as you can. Your reaction time is shown in milliseconds.</p>
      </div>

      <ReactionTimeTest />

      <SeoContent
        path="/reaction-time-test"
        title="Reaction Time Test"
        description="A browser-based test that measures the time between a visual cue and your mouse click, in milliseconds."
        whatIsIt={{
          title: "What is a reaction time test?",
          content:
            "A reaction time test measures how long it takes you to respond to a visual signal. The screen changes color after a random delay of 2 to 5 seconds and the timer stops the moment you press the mouse button. The result includes your own reaction plus the latency of your mouse, computer and monitor.",
        }}
        whyItFails={{
          title: "Why is my reaction time slow?",
          content:
            "Tiredness, distraction and anticipation all add milliseconds. Hardware adds delay too: a 60 Hz monitor can add up to about 16 ms compared with a 240 Hz one, wireless mice in power-saving mode respond slower, and some browsers add input delay. Run the test several times and focus on your average rather than a single attempt.",
        }}
        howToInterpret={{
          title: "How to interpret your reaction time",
          content:
            "Under 200 ms is excellent and typical of trained competitive players. 200 to 250 ms is good and close to the average for young adults. 250 to 300 ms is average. Above 300 ms usually points to fatigue, distraction or a slow display. Use the average of 5 or more attempts as your real score.",
        }}
        faqs={[
          {
            question: "What is the average human reaction time?",
            answer:
              "The average visual reaction time for adults in online click tests is around 250 ms. Professional esports players commonly score between 150 and 200 ms.",
          },
          {
            question: "Can I improve my reaction time?",
            answer:
              "Yes, to a degree. Regular practice, good sleep, a high refresh rate monitor and a wired or low-latency wireless mouse all lower your measured time. Most people see a small improvement after a few days of practice.",
          },
          {
            question: "Why does clicking too early reset the test?",
            answer:
              "The delay before the green screen is random so you cannot predict it. Clicking before the signal means you guessed rather than reacted, so that attempt is discarded.",
          },
        ]}
      />
    </div>
  );
}
