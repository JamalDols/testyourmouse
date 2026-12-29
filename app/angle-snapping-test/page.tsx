import type { Metadata } from "next";
import { AngleSnappingTest } from "@/components/AngleSnappingTest";
import { SeoContent } from "@/components/SeoContent";

const title = "Angle Snapping Test - Check Mouse Angle Snap Online";
const description = "Free angle snapping test. Draw lines by hand and find out if your mouse is straightening them. See the result for every line. No download.";
const url = "https://testyourmouse.com/angle-snapping-test";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TestYourMouse - Angle Snapping Test" }] },
};

export default function AngleSnappingPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Angle Snapping Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Check if your mouse straightens your lines. Draw a few by hand and see how much of each one is perfectly flat.</p>
      </div>

      <AngleSnappingTest />

      <SeoContent
        path="/angle-snapping-test"
        title="Angle Snapping Test"
        description={description}
        whatIsIt={{
          title: "What is angle snapping?",
          content:
            "Angle snapping, also called angle prediction or straight line correction, is a feature that nudges your movement toward a perfect horizontal or vertical line. It can live in the sensor, in the firmware or in the mouse software.",
        }}
        whyItFails={{
          title: "Why do gamers turn it off?",
          content:
            "The pointer stops following your hand exactly. Small vertical corrections disappear while you move sideways, which makes it harder to stay on a target. It can help when drawing straight lines in an office or design program.",
        }}
        howToInterpret={{
          title: "How to read your result",
          content:
            "Nobody draws a perfect line by hand, so there should be small steps all along it. The test looks for the longest stretch that stays on the same row or column of pixels. When that stretch covers 40% of the line or more, the line turns red. If most lines are red, angle snapping is probably on. Draw slowly and don't rest the mouse against a ruler or an edge.",
        }}
        faqs={[
          {
            question: "How do I turn off angle snapping?",
            answer: "Open the software of your mouse and look for angle snapping, angle prediction or straight line correction, usually next to the DPI or sensor settings. If there is no such option, your mouse may not have the feature or may not let you change it.",
          },
          {
            question: "Can a low DPI give a false result?",
            answer: "Yes. At a low DPI or a low pointer speed each step covers more distance, so flat stretches get longer. Repeat the test at 800 DPI or more before you decide.",
          },
          {
            question: "Is angle snapping the same as mouse acceleration?",
            answer: "No. Acceleration changes how far the pointer travels depending on your speed. Angle snapping changes its direction.",
          },
        ]}
      />
    </div>
  );
}
