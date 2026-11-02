import Link from "next/link";
import { KeyboardTest } from "@/components/KeyboardTest";
import { SeoContent } from "@/components/SeoContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keyboard Test - Check Every Key & Ghosting Online",
  description: "Free online keyboard tester. Press every key to check it works, see the key code, and measure key rollover to detect ghosting. No download needed.",
  keywords: ["keyboard test", "keyboard tester", "key tester online", "ghosting test", "n-key rollover test", "check keyboard keys"],
  alternates: {
    canonical: "https://testyourmouse.com/keyboard-test",
  },
  openGraph: {
    title: "Keyboard Test - Check Every Key & Ghosting Online",
    description: "Press every key to check it works and measure key rollover to detect ghosting.",
    url: "https://testyourmouse.com/keyboard-test",
    type: "website",
    images: [
      {
        url: "https://testyourmouse.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TestYourMouse - Keyboard Test",
      },
    ],
  },
};

export default function KeyboardTestPage() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-cyan-400">Keyboard Test</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Press each key on your keyboard. Keys turn green once they register. Hold several keys at once to measure rollover. Want to test speed? Try the{" "}
          <Link href="/spacebar-counter" className="text-cyan-400 underline hover:text-cyan-300">
            Spacebar Counter
          </Link>
          .
        </p>
      </div>

      <KeyboardTest />

      <SeoContent
        path="/keyboard-test"
        title="Online Keyboard Tester"
        description="A browser-based tool to check that every key on your keyboard registers and to measure how many keys can be pressed at once."
        whatIsIt={{
          title: "What is a keyboard test?",
          content:
            "A keyboard test shows every key press your computer receives. Each key on the on-screen layout lights up while pressed and turns green after it has been detected at least once, so you can quickly find dead or unresponsive keys. The tool also shows the key name and code reported by the browser, and the maximum number of keys held at the same time.",
        }}
        whyItFails={{
          title: "Why does a key not register?",
          content:
            "The most common causes are dirt or liquid under the keycap, a worn switch, a damaged cable or USB port, or low battery on a wireless keyboard. If several keys in the same area stop working together, it usually points to a damaged circuit trace. Some keys, like Print Screen or the Windows key, are captured by the operating system and may never reach the browser.",
        }}
        howToInterpret={{
          title: "How to interpret the results",
          content:
            "Every key you press should turn green. A key that stays grey after pressing it firmly is not registering. For rollover, hold down as many keys as you can: Max Rollover shows how many the keyboard reported at once. Office keyboards often stop at 2 to 6 keys in certain combinations (ghosting), while gaming keyboards with N-key rollover register every key.",
        }}
        faqs={[
          {
            question: "What is keyboard ghosting?",
            answer:
              "Ghosting happens when a keyboard cannot register a combination of keys pressed at the same time, so some presses are lost. It is common on cheap membrane keyboards. Gaming keyboards use anti-ghosting or N-key rollover (NKRO) to avoid it.",
          },
          {
            question: "What is N-key rollover?",
            answer:
              "N-key rollover means the keyboard can report any number of keys pressed simultaneously. 6-key rollover (6KRO) is the limit of the standard USB boot protocol and is enough for almost every game.",
          },
          {
            question: "Why does my rollover result stop at 6?",
            answer: "Many keyboards default to 6-key rollover over USB. Some gaming keyboards have a setting or key combination to enable full NKRO mode.",
          },
          {
            question: "Does this keyboard test work with laptops?",
            answer: "Yes. It works with any keyboard your computer recognizes, including laptop, wireless and mechanical keyboards. The layout shown is a standard US ANSI layout.",
          },
        ]}
      />
    </div>
  );
}
