import type { Metadata } from "next";
import { ReactionTimeTest } from "@/components/pro/ReactionTimeTest";
import { SeoContent } from "@/components/SeoContent";

const title = "Reaction Time Test - Measure Your Reflexes in ms";
const description = "Test your reaction time online. Click as soon as the screen turns green and see your result in milliseconds, with your average and best time.";
const url = "https://testyourmouse.com/reaction-time-test";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TestYourMouse - Reaction Time Test" }] },
};

export default function ReactionTimePage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Reaction Time Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Click to start, wait for green, then click as fast as you can.</p>
      </div>

      <ReactionTimeTest />

      <SeoContent
        path="/reaction-time-test"
        title="Reaction Time Test"
        description={description}
        whatIsIt={{
          title: "What does this test measure?",
          content:
            "It measures the time between the screen turning green and your click. That covers seeing the change, deciding to act and pressing the button, plus the delay of your monitor and mouse. The wait before green is random, so you can't anticipate it.",
        }}
        whyItFails={{
          title: "Why do my results vary?",
          content:
            "Tiredness, distraction and expecting the signal all change your time from one attempt to the next. Hardware adds a delay too: a 60 Hz monitor can take up to 16.7 ms to show a new frame, compared with about 7 ms at 144 Hz.",
        }}
        howToInterpret={{
          title: "How to read your result",
          content:
            "Do at least five attempts and look at the average, not only the best one. Most people land between 200 and 300 ms on a visual test like this. An average under 200 ms is very fast, and anything near 100 ms usually means you guessed.",
        }}
        faqs={[
          {
            question: "What is a good reaction time?",
            answer: "For a simple visual test, around 250 ms is typical. Under 200 ms is very fast.",
          },
          {
            question: "Can I improve my reaction time?",
            answer: "A little. Being rested and focused helps the most, and practice makes your results more consistent. A high refresh rate monitor also lowers the measured time.",
          },
          {
            question: "Does my mouse affect the result?",
            answer: "Slightly. Switch type, debounce time and a wireless connection can add a few milliseconds. The monitor usually matters more.",
          },
        ]}
      />
    </div>
  );
}
