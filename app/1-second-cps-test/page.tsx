import type { Metadata } from "next";
import { CPSTest } from "@/components/CPSTest";
import { SeoContent } from "@/components/SeoContent";

const title = "1 Second CPS Test - How Many Clicks in 1 Second?";
const description = "Free 1 second CPS test. Click as fast as you can for one second and see your clicks per second, your best score and your last attempts.";
const url = "https://testyourmouse.com/1-second-cps-test";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TestYourMouse - 1 Second CPS Test" }] },
};

export default function OneSecondCpsPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">1 Second CPS Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">How many times can you click in one second? Your first click starts the clock.</p>
      </div>

      <CPSTest defaultDuration={1} />

      <SeoContent
        path="/1-second-cps-test"
        title="1 Second CPS Test"
        description={description}
        whatIsIt={{
          title: "What is the 1 second CPS test?",
          content:
            "It is the shortest version of the click speed test. The timer starts with your first click and stops one second later, so the number of clicks is your CPS. It measures your burst speed, before your finger gets tired.",
        }}
        whyItFails={{
          title: "Why is my 1 second score higher?",
          content:
            "Over one second you only need a short burst. In 10 or 30 seconds fatigue slows you down, so most people score lower. Each click also counts as a full point here: one more or one less moves the result a lot.",
        }}
        howToInterpret={{
          title: "How to read your result",
          content:
            "Six or seven clicks is a normal score. Ten or more is fast, and usually takes a technique such as jitter clicking or butterfly clicking. Don't rely on a single try: do five or ten and look at the scores that repeat. For a steadier measure, use the 5 or 10 second mode.",
        }}
        faqs={[
          {
            question: "Is 10 clicks in 1 second good?",
            answer: "Yes. It is well above the usual 6 or 7, and hard to reach with normal clicking.",
          },
          {
            question: "Can a faulty mouse inflate my score?",
            answer: "Yes. A switch that double clicks adds clicks you did not make. If your score looks too good, run the Double Click Test.",
          },
          {
            question: "Which duration should I use to compare with friends?",
            answer: "Use 5 or 10 seconds. The result depends less on a lucky burst and it is easier to repeat.",
          },
        ]}
      />
    </div>
  );
}
