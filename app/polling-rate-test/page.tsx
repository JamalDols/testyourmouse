import { PollingRateTest } from "@/components/PollingRateTest";
import { SeoContent } from "@/components/SeoContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mouse Polling Rate Test - Check Your Mouse Hz Online",
  description: "Free online mouse polling rate test. Measure how many times per second (Hz) your mouse reports its position and verify 125, 500, 1000, 4000 or 8000 Hz settings.",
  keywords: ["polling rate test", "mouse polling rate", "mouse hz test", "1000hz mouse test", "8000hz polling rate", "mouse rate checker", "usb polling rate"],
  alternates: {
    canonical: "https://testyourmouse.com/polling-rate-test",
  },
  openGraph: {
    title: "Mouse Polling Rate Test - Check Your Mouse Hz Online",
    description: "Measure how many times per second (Hz) your mouse reports its position. Verify 125, 500, 1000, 4000 or 8000 Hz.",
    url: "https://testyourmouse.com/polling-rate-test",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Polling Rate Test",
      },
    ],
  },
};

export default function PollingRatePage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Mouse Polling Rate Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Check the real polling rate of your mouse in Hz. Click the area below and move your mouse in fast, continuous circles.</p>
      </div>

      <PollingRateTest />

      <SeoContent
        path="/polling-rate-test"
        title="Mouse Polling Rate Test"
        description="A browser-based tool that measures how many position reports per second (Hz) your mouse sends to the computer."
        whatIsIt={{
          title: "What is mouse polling rate?",
          content:
            "Polling rate is how often your mouse reports its position to the computer, measured in Hertz (Hz). A 1000 Hz mouse sends an update every 1 millisecond, a 500 Hz mouse every 2 ms and a 125 Hz mouse every 8 ms. This test counts the individual movement reports your browser receives and converts them into reports per second.",
        }}
        whyItFails={{
          title: "Why is my polling rate lower than expected?",
          content:
            "The most common causes are: the mouse software is set to a lower rate, the mouse is plugged into a USB hub or front-panel port, the wireless receiver is far from the mouse, or the battery-saving mode is active. Browser limits also matter: Chrome and Edge expose every report through the pointerrawupdate event, while Firefox and Safari may cap readings closer to the display refresh rate.",
        }}
        howToInterpret={{
          title: "How to interpret the results",
          content:
            "Look at the Peak value after moving the mouse quickly for a few seconds. It should be close to your configured rate: about 125, 250, 500, 1000, 2000, 4000 or 8000 Hz. Readings drop when you move slowly or stop, because the mouse only reports when it moves, so the Average is always lower than the Peak. A peak far below your setting, or one that fluctuates heavily during constant fast movement, points to a USB, wireless or configuration issue.",
        }}
        faqs={[
          {
            question: "What is a good polling rate for gaming?",
            answer:
              "1000 Hz (1 ms) is the standard for gaming mice and is enough for almost every player. 4000 Hz and 8000 Hz reduce input delay further, but they use more CPU and the difference is small unless you play on a high refresh rate monitor (240 Hz or more).",
          },
          {
            question: "Which browser gives the most accurate polling rate result?",
            answer:
              "Use Google Chrome or Microsoft Edge on desktop. They support the pointerrawupdate event, which delivers every raw report from the mouse. Other browsers group movement events per screen frame, so the result can be capped near 60, 144 or 240 Hz.",
          },
          {
            question: "Does a higher polling rate improve aim?",
            answer:
              "It makes cursor movement smoother and slightly reduces latency, but it does not improve the sensor itself. Sensor quality, DPI and your mouse pad have a bigger effect on precision. Check your sensor with the Tracking & Jitter test.",
          },
          {
            question: "How do I change my mouse polling rate?",
            answer:
              "Open your mouse manufacturer's software (for example Logitech G HUB, Razer Synapse or SteelSeries GG) and look for a 'Polling Rate' or 'Report Rate' setting. Some mice also have a button on the bottom to switch between rates.",
          },
        ]}
      />
    </div>
  );
}
