import { Home } from "@/components/Home";
import { FaqList, type FaqItem } from "@/components/SeoContent";
import { SITE_URL, tools } from "@/lib/tools";
import { HelpCircle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Mouse Test Online - Free CPS, Double Click, Polling Rate & Jitter Tests | TestYourMouse",
  },
  description:
    "Test your mouse online for free: CPS test, double click test, polling rate (Hz), reaction time, aim accuracy, scroll wheel and sensor jitter. No download or registration.",
};

const faqs: FaqItem[] = [
  {
    question: "How can I test my mouse online?",
    answer:
      "Open any tool on TestYourMouse in your browser and use your mouse normally. The Click Visualizer checks every button, the Double Click Test detects faulty switches, the Polling Rate Test measures Hz, the Scroll Test checks the wheel and the Tracking & Jitter Test checks the sensor. Nothing needs to be installed.",
  },
  {
    question: "How do I know if my mouse is double clicking?",
    answer:
      "Use the Double Click Test and click the test area at a normal pace about 100 times. If any double clicks are registered when you only pressed once, the micro-switch is starting to fail.",
  },
  {
    question: "How do I check my mouse polling rate?",
    answer:
      "Open the Polling Rate Test in Chrome or Edge, click the test area and move the mouse in fast circles. The peak value should be close to your configured rate, such as 500, 1000 or 8000 Hz.",
  },
  {
    question: "What is a good CPS score?",
    answer: "Average clicking speed is 6-7 clicks per second. 8-10 CPS is good for casual gaming and 12 CPS or more is competitive level.",
  },
  {
    question: "Is TestYourMouse free?",
    answer: "Yes. Every tool is free, requires no registration and runs entirely in your browser. Test data is not sent to any server.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      url: SITE_URL,
      name: "TestYourMouse",
      description: "Free online mouse testing tools for clicks, buttons, polling rate, reaction time, aim, scroll wheel and sensor jitter.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: tools.map((tool) => `${tool.name}: ${tool.description}`),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Home />
      <section className="max-w-5xl mx-auto mt-12 space-y-4" aria-labelledby="faq-heading">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-cyan-400" aria-hidden="true" />
          <h2 id="faq-heading" className="text-2xl text-cyan-400">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqList faqs={faqs} />
      </section>
    </>
  );
}
