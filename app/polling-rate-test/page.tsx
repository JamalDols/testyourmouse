import type { Metadata } from "next";
import { PollingRateTest } from "@/components/PollingRateTest";
import { SeoContent } from "@/components/SeoContent";

const title = "Mouse Polling Rate Test - Check Your Mouse Hz";
const description = "Check your mouse polling rate online. Move your mouse and see its real report rate in Hz: current, average and peak. Free, no download.";
const url = "https://testyourmouse.com/polling-rate-test";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TestYourMouse - Polling Rate Test" }] },
};

export default function PollingRatePage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Mouse Polling Rate Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">See how many times per second your mouse reports its position to your computer.</p>
      </div>

      <PollingRateTest />

      <SeoContent
        path="/polling-rate-test"
        title="Mouse Polling Rate Test"
        description={description}
        whatIsIt={{
          title: "What is polling rate?",
          content:
            "Polling rate is how often your mouse reports its position to the computer, measured in Hertz. At 125 Hz there is a report every 8 ms, at 1000 Hz every 1 ms and at 8000 Hz every 0.125 ms. This test counts the reports your browser receives while the mouse is moving.",
        }}
        whyItFails={{
          title: "Why is my result lower than expected?",
          content:
            "A mouse only sends reports while it moves, so slow movements read low. Browsers can also limit the result: Chrome and Edge expose the individual reports, while other browsers may group them. Power saving modes, wireless interference, USB hubs and a busy CPU can lower it too.",
        }}
        howToInterpret={{
          title: "How to read your result",
          content:
            "Move the mouse fast and without pausing for about ten seconds, then look at the peak and the closest setting. A mouse set to 1000 Hz should land near 1000. If it stays near 125, check the polling rate in your mouse software, connect it directly to the computer and try again in Chrome or Edge.",
        }}
        faqs={[
          {
            question: "Is 1000 Hz enough for gaming?",
            answer: "Yes. At 1000 Hz the mouse adds at most 1 ms between reports. Higher rates shave off fractions of a millisecond, which mostly matters on very high refresh rate monitors.",
          },
          {
            question: "Does a higher polling rate use more CPU?",
            answer: "Yes. The computer has to process every report. The cost is small at 1000 Hz, but at 4000 or 8000 Hz it can lower the frame rate in some games.",
          },
          {
            question: "Is polling rate the same as DPI?",
            answer: "No. DPI is how many counts the sensor registers per inch of movement. Polling rate is how often those counts are sent to the computer.",
          },
        ]}
      />
    </div>
  );
}
