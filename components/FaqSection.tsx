import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";

export interface FaqItem {
  question: string;
  answer: string;
}

// Native <details>: collapsed answers stay in the HTML, unlike the Radix accordion.
export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="space-y-4">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <h2 className="text-xl font-medium text-gray-200 pl-2">Frequently Asked Questions</h2>
      <div>
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-b border-cyan-500/20 last:border-b-0">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-4 py-4 text-sm font-medium text-gray-300 hover:text-cyan-400 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDown className="size-4 shrink-0 translate-y-0.5 text-gray-500 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="px-4 pb-4 text-sm text-gray-400">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
