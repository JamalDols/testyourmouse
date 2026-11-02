"use client";

import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { shareableTests, type ShareableTest } from "@/lib/share";

export function ShareResult({ test, score }: { test: ShareableTest; score: number }) {
  const { name, unit } = shareableTests[test];

  const share = async () => {
    const url = `${window.location.origin}/r/${test}/${score}`;
    const text = `I scored ${score} ${unit} on the ${name}. Can you beat it?`;

    if (navigator.share) {
      try {
        await navigator.share({ title: name, text, url });
      } catch {}
      return;
    }

    await navigator.clipboard.writeText(`${text} ${url}`);
    toast.success("Link copied", { description: "Paste it anywhere to challenge your friends." });
  };

  return (
    <button
      onClick={share}
      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/50 hover:border-purple-500 text-purple-400 rounded-lg transition-colors font-mono tracking-wider"
    >
      <Share2 className="w-4 h-4" aria-hidden="true" />
      [SHARE_RESULT]
    </button>
  );
}
