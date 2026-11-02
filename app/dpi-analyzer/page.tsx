import Link from "next/link";
import { DpiAnalyzer } from "@/components/DpiAnalyzer";
import { SeoContent } from "@/components/SeoContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "DPI Analyzer - Check Your Real Mouse DPI Online",
  description: "Measure your mouse's real DPI online. Move your mouse a known distance with a ruler and get the true DPI, using raw input in Chrome and Edge. Free, no download.",
  keywords: ["dpi analyzer", "mouse dpi test", "check mouse dpi", "real dpi test", "mouse dpi checker", "what is my mouse dpi"],
  alternates: {
    canonical: "https://testyourmouse.com/dpi-analyzer",
  },
  openGraph: {
    title: "DPI Analyzer - Check Your Real Mouse DPI Online",
    description: "Move your mouse a known distance and get the true DPI of your sensor.",
    url: "https://testyourmouse.com/dpi-analyzer",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - DPI Analyzer",
      },
    ],
  },
};

export default function DpiAnalyzerPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">DPI Analyzer</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Set the distance you will move, click the area, slide your mouse in a straight line along a ruler and click again. Once you know your DPI, use the{" "}
          <Link href="/sensitivity-converter" className="text-cyan-400 underline hover:text-cyan-300">
            Sensitivity Converter
          </Link>{" "}
          to calculate your eDPI.
        </p>
      </div>

      <DpiAnalyzer />

      <SeoContent
        path="/dpi-analyzer"
        title="Mouse DPI Analyzer"
        description="A browser-based tool that measures a mouse's real DPI by counting sensor movement over a known physical distance."
        whatIsIt={{
          title: "What is a DPI analyzer?",
          content:
            "DPI (dots per inch), also called CPI (counts per inch), is how many movement counts your mouse sensor reports for each inch it travels. This analyzer locks the pointer, counts every movement report while you move the mouse a measured distance, and divides the counts by the distance in inches. In Chrome and Edge it uses raw input, so Windows pointer speed and acceleration do not affect the result.",
        }}
        whyItFails={{
          title: "Why is my measured DPI different from the setting?",
          content:
            "Small deviations of 2% to 5% are normal: many sensors are not perfectly calibrated, and the mouse pad surface and lift-off distance also matter. Larger differences usually come from measurement errors, such as not moving exactly the set distance, or from the browser applying OS pointer speed when raw input is not available.",
        }}
        howToInterpret={{
          title: "How to get an accurate reading",
          content:
            "Use a ruler and a long distance (10 cm or more) to reduce error. Move in a straight line, keep the mouse flat on the pad and run the test 3 to 5 times; the analyzer averages your last runs. If your result is consistently off by more than 5% from the DPI set in your mouse software, your sensor is likely miscalibrated, which explains why your aim feels different on another mouse at the same settings.",
        }}
        faqs={[
          {
            question: "How do I find out my mouse DPI without software?",
            answer: "Use this DPI Analyzer: set a distance, click the test area, move your mouse exactly that distance along a ruler, and click again. The tool calculates DPI from the movement counts.",
          },
          {
            question: "Is DPI the same as CPI?",
            answer: "Yes, for mice the terms are used interchangeably. CPI (counts per inch) is technically more accurate, but most manufacturers advertise DPI.",
          },
          {
            question: "What DPI should I use for gaming?",
            answer: "Most competitive FPS players use 400, 800 or 1600 DPI and adjust the in-game sensitivity. Higher DPI is not more accurate by itself; very high values can add jitter on some sensors.",
          },
          {
            question: "Which browser should I use?",
            answer:
              "Chrome or Edge. They support raw (unadjusted) pointer movement. In other browsers, set Windows pointer speed to 6/11 and turn off 'Enhance pointer precision' so the operating system does not scale the movement.",
          },
        ]}
      />
    </div>
  );
}
