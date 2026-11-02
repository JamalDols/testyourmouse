import Link from "next/link";
import { SensitivityConverter } from "@/components/SensitivityConverter";
import { SeoContent } from "@/components/SeoContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sensitivity Converter & eDPI Calculator - CS2, Valorant, Apex, Overwatch",
  description: "Convert your mouse sensitivity between CS2, Valorant, Apex Legends, Overwatch 2 and Call of Duty. Calculate eDPI and cm/360 instantly. Free and accurate.",
  keywords: ["sensitivity converter", "edpi calculator", "cs2 to valorant sensitivity", "valorant to cs2 sens", "cm/360 calculator", "game sensitivity converter"],
  alternates: {
    canonical: "https://testyourmouse.com/sensitivity-converter",
  },
  openGraph: {
    title: "Sensitivity Converter & eDPI Calculator",
    description: "Convert mouse sensitivity between CS2, Valorant, Apex, Overwatch 2 and CoD. Calculate eDPI and cm/360.",
    url: "https://testyourmouse.com/sensitivity-converter",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Sensitivity Converter",
      },
    ],
  },
};

export default function SensitivityConverterPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Sensitivity Converter & eDPI Calculator</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Keep the same aim when switching games. Not sure what your real DPI is? Measure it with the{" "}
          <Link href="/dpi-analyzer" className="text-cyan-400 underline hover:text-cyan-300">
            DPI Analyzer
          </Link>
          .
        </p>
      </div>

      <SensitivityConverter />

      <SeoContent
        path="/sensitivity-converter"
        title="Game Sensitivity Converter & eDPI Calculator"
        description="Converts mouse sensitivity between popular shooters and calculates eDPI and centimeters per 360° turn."
        whatIsIt={{
          title: "How does the sensitivity converter work?",
          content:
            "Every game turns your mouse movement into camera rotation using its own multiplier, called yaw. CS2, Apex Legends, TF2 and Quake Champions use 0.022 degrees per count, Valorant uses 0.07, and Overwatch 2 and modern Call of Duty use 0.0066. The converter keeps the rotation per count identical, so your converted value turns the camera exactly the same distance for the same hand movement.",
        }}
        whyItFails={{
          title: "Why does it still feel different?",
          content:
            "Field of view (FOV), frame rate, mouse acceleration and in-game smoothing all change how sensitivity feels even when the 360° distance is identical. Make sure 'Enhance pointer precision' is off in Windows and raw input is enabled in the game. A different FOV makes the same sensitivity feel faster or slower, even though the full turn distance is the same.",
        }}
        howToInterpret={{
          title: "eDPI and cm/360 explained",
          content:
            "eDPI is your mouse DPI multiplied by in-game sensitivity. It is only comparable between players of the same game. cm/360 is the physical distance your mouse must travel for a full 360° turn and is comparable across all games. Most CS2 and Valorant pros use between 30 and 60 cm/360; lower values mean faster sensitivity.",
        }}
        faqs={[
          {
            question: "How do I convert CS2 sensitivity to Valorant?",
            answer: "Divide your CS2 sensitivity by 3.18. For example, 1.5 in CS2 is about 0.471 in Valorant. Your DPI stays the same.",
          },
          {
            question: "How do I convert Valorant sensitivity to CS2?",
            answer: "Multiply your Valorant sensitivity by 3.18. For example, 0.4 in Valorant is about 1.273 in CS2.",
          },
          {
            question: "Is Apex Legends sensitivity the same as CS2?",
            answer: "Yes. Both use a yaw of 0.022, so the same sensitivity value and DPI give the same 360° distance.",
          },
          {
            question: "What is a good eDPI for CS2?",
            answer: "Most professional CS2 players use an eDPI between 600 and 1200, for example 800 DPI at 1.0 sensitivity (800 eDPI).",
          },
          {
            question: "What is a good eDPI for Valorant?",
            answer: "Most professional Valorant players use an eDPI between 200 and 400, for example 800 DPI at 0.35 sensitivity (280 eDPI).",
          },
        ]}
      />
    </div>
  );
}
