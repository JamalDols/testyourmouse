import type { Metadata } from "next";
import { GhostClickTest } from "@/components/GhostClickTest";
import { SeoContent } from "@/components/SeoContent";

const title = "Ghost Click Test - Does Your Mouse Click by Itself?";
const description = "Free ghost click test. Let go of the mouse and detect clicks it sends on its own, which button sends them and when. No download.";
const url = "https://testyourmouse.com/ghost-click-test";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TestYourMouse - Ghost Click Test" }] },
};

export default function GhostClickPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Ghost Click Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Find out if your mouse clicks on its own. Let go of it and this page listens for any click that nobody made.</p>
      </div>

      <GhostClickTest />

      <SeoContent
        path="/ghost-click-test"
        title="Ghost Click Test"
        description={description}
        whatIsIt={{
          title: "What is a ghost click?",
          content:
            "A ghost click is a click your computer receives when nobody pressed the button. It can open links, close windows or fire in a game while your hand is off the mouse. This test waits for a few seconds, then records every press that reaches the page until the time runs out.",
        }}
        whyItFails={{
          title: "Why does my mouse click by itself?",
          content:
            "The usual cause is a worn or dirty switch that makes contact without being pressed. A button shell that rests on the switch, a damaged cable, a low battery and moisture can do the same. If the clicks also happen with the mouse unplugged, look at the touchpad, the touchscreen or an auto-clicker program.",
        }}
        howToInterpret={{
          title: "How to read your result",
          content:
            "Any click detected during the test is a ghost click. Run it for 120 seconds, because an intermittent fault can stay quiet for a while. If one button appears again and again, that switch is the likely cause. Cursor drift counts the pixels the pointer moved on its own: a few can come from a vibrating desk, a constant drift points to the sensor or the surface.",
        }}
        faqs={[
          {
            question: "Is a ghost click the same as a double click problem?",
            answer: "No. With a double click fault, one real press is registered twice. A ghost click happens with no press at all. A worn switch can cause both, so it is worth running the Double Click Test too.",
          },
          {
            question: "How do I fix ghost clicks?",
            answer: "Try another USB port or a fresh battery, clean around the button with compressed air and test the mouse on another computer. If the clicks follow the mouse, the switch needs replacing. Check the warranty first.",
          },
          {
            question: "Can this test detect clicks in other windows?",
            answer: "No. A browser page only receives clicks made on it. Keep this tab in front with the pointer over the page while the test runs.",
          },
        ]}
      />
    </div>
  );
}
