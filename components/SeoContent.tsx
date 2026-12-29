import { Card } from "@/components/ui/card";
import { BookOpen, HelpCircle, AlertTriangle, Activity } from "lucide-react";
import { AdUnit } from "@/components/AdUnit";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

interface SeoContentProps {
  path: string;
  title: string;
  description: string;
  whatIsIt: {
    title: string;
    content: string;
  };
  whyItFails: {
    title: string;
    content: string;
  };
  howToInterpret: {
    title: string;
    content: string;
  };
  faqs: FaqItem[];
  applicationCategory?: string;
}

export function SeoContent({ path, title, description, whatIsIt, whyItFails, howToInterpret, faqs, applicationCategory = "UtilitiesApplication" }: SeoContentProps) {
  // Generate Schema.org JSON-LD
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: `https://testyourmouse.com${path}`,
    applicationCategory: applicationCategory,
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: description,
  };

  return (
    <section className="mt-16 max-w-4xl mx-auto space-y-8">
      {/* Schema Markup */}
      <JsonLd data={softwareAppSchema} />

      <div className="flex items-center gap-3 mb-6">
        <BookOpen className="w-6 h-6 text-cyan-400" />
        <h2 className="text-2xl font-semibold text-cyan-400">Useful Information</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* What is it? */}
        <Card className="p-6 bg-[#12121a] border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-medium text-gray-200">{whatIsIt.title}</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{whatIsIt.content}</p>
        </Card>

        {/* Why it fails? */}
        <Card className="p-6 bg-[#12121a] border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-medium text-gray-200">{whyItFails.title}</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{whyItFails.content}</p>
        </Card>
      </div>

      {/* How to interpret */}
      <Card className="p-6 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 border-cyan-500/30">
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-medium text-gray-200">{howToInterpret.title}</h3>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">{howToInterpret.content}</p>
      </Card>

      <AdUnit placement="content" />

      <FaqSection faqs={faqs} />

      <AdUnit placement="bottom" />
    </section>
  );
}
