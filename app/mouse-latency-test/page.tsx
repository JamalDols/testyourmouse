import type { Metadata } from "next";
import { LatencyTest } from "@/components/LatencyTest";
import { SeoContent } from "@/components/SeoContent";

const title = "Mouse Latency Test - Check Your Click Delay in ms";
const description = "Free mouse latency test. Click and see the delay in milliseconds between the press your system reports and the change on screen. No download.";
const url = "https://testyourmouse.com/mouse-latency-test";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TestYourMouse - Mouse Latency Test" }] },
};

export default function LatencyTestPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Mouse Latency Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Measure how long a click takes to reach the page and change what is on your screen.</p>
      </div>

      <LatencyTest />

      <SeoContent
        path="/mouse-latency-test"
        title="Mouse Latency Test"
        description={description}
        whatIsIt={{
          title: "What does this test measure?",
          content:
            "It measures the time between the moment your system reports a click and the moment the browser has drawn the response. That covers the operating system, the browser and the wait for the next frame. Press to page is the first part only: how long the click takes to arrive.",
        }}
        whyItFails={{
          title: "What is not included?",
          content:
            "A web page cannot see inside your mouse or your monitor. The delay of the switch, the wireless link and the time the screen takes to light up are not in the result. Measuring the full chain takes a high speed camera or a dedicated device, so be wary of any website that claims to do it.",
        }}
        howToInterpret={{
          title: "How to read your result",
          content:
            "The refresh rate of your monitor sets the floor. At 60 Hz a new frame comes every 16.7 ms, at 144 Hz every 6.9 ms and at 240 Hz every 4.2 ms, so faster screens give lower numbers. Look at the difference between fastest and slowest: a big gap means something on the computer is getting in the way.",
        }}
        faqs={[
          {
            question: "How do I reduce mouse delay?",
            answer: "Set your monitor to its highest refresh rate, close heavy tabs and programs, and turn on hardware acceleration in the browser. In games, turn off V-Sync if you can live with some tearing. For the mouse itself, use a polling rate of 1000 Hz.",
          },
          {
            question: "Are wireless mice slower than wired ones?",
            answer: "Good 2.4 GHz gaming mice are on par with wired ones. Bluetooth is slower and less regular, so use the USB receiver or the cable when response time matters.",
          },
          {
            question: "Is this the same as a reaction time test?",
            answer: "No. This test measures your computer. A reaction time test measures you: how long you take to see a signal and click.",
          },
        ]}
      />
    </div>
  );
}
