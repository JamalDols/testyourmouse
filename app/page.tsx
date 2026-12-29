import { Home } from "@/components/Home";
import { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "Mouse Test Online - Check Clicks, Scroll & Sensor | TestYourMouse" },
  description: "Free online mouse test. Check buttons, double clicks, scroll wheel, polling rate, CPS and sensor jitter in your browser. No download or registration.",
  alternates: { canonical: "https://testyourmouse.com" },
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://testyourmouse.com/#website",
        url: "https://testyourmouse.com",
        name: "TestYourMouse",
        description: "Professional free tools to test your mouse",
        inLanguage: "en-US",
      },
      {
        "@type": "WebApplication",
        "@id": "https://testyourmouse.com/#webapp",
        url: "https://testyourmouse.com",
        name: "TestYourMouse",
        description: "Professional suite of gaming mouse testing tools",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web Browser",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "CPS Test - Click speed test",
          "Double Click Test - Double click detector",
          "Click Visualizer - Click visualizer",
          "Scroll Test - Scroll analyzer",
          "Tracking & Jitter - Precision test",
          "Polling Rate Test - Mouse report rate in Hz",
          "Reaction Time Test - Reflexes in milliseconds",
          "Ghost Click Test - Clicks nobody made",
          "Mouse Latency Test - Click delay in milliseconds",
          "Angle Snapping Test - Line straightening detector",
          "1 Second CPS Test - Burst click speed",
          "Pro Tools - Precision, cursor speed and click rhythm",
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <Home />
    </>
  );
}
