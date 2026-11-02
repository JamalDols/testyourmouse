import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getRating, parseShare } from "@/lib/share";
import { Card } from "@/components/ui/card";

type Props = { params: Promise<{ test: string; score: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { test, score } = await params;
  const result = parseShare(test, score);
  if (!result) notFound();

  const title = `${result.score} ${result.config.unit} on the ${result.config.name}`;
  const description = `${getRating(result.test, result.score)}. Take the free ${result.config.name} on TestYourMouse and see if you can beat it.`;

  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: result.config.href },
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SharedResultPage({ params }: Props) {
  const { test, score } = await params;
  const result = parseShare(test, score);
  if (!result) notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-8 text-center bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-2 border-cyan-500/50 space-y-6">
        <p className="text-sm text-cyan-400/70 font-mono tracking-wider">SOMEONE_CHALLENGED_YOU</p>
        <h1 className="text-2xl text-gray-200">{result.config.name} result</h1>
        <p className="text-7xl text-cyan-400 font-mono tabular-nums">
          {result.score}
          <span className="text-3xl text-purple-400 ml-2">{result.config.unit}</span>
        </p>
        <p className="text-lg text-gray-300">{getRating(result.test, result.score)}</p>
        <Link
          href={result.config.href}
          className="inline-block px-8 py-4 bg-cyan-500/20 hover:bg-cyan-500/30 border-2 border-cyan-500/50 hover:border-cyan-500 text-cyan-400 rounded-lg transition-all font-mono tracking-wider"
        >
          [BEAT_THIS_SCORE]
        </Link>
        <p className="text-sm text-gray-500">
          Free, no registration.{" "}
          <Link href="/" className="text-cyan-400 underline hover:text-cyan-300">
            See all mouse tests
          </Link>
        </p>
      </Card>
    </div>
  );
}
