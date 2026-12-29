"use client";

import { useState } from "react";
import { Coffee, Loader2 } from "lucide-react";
import { trackDonationClick } from "@/lib/analytics";
import { DONATION_PRESETS, MAX_DONATION, MIN_DONATION } from "@/lib/donation";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function DonationButton() {
  const [amount, setAmount] = useState("5");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const value = Number(amount);
  const isValid = value >= MIN_DONATION && value <= MAX_DONATION;

  const changeAmount = (next: string) => {
    setAmount(next);
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValid) {
      setError(`Enter an amount between $${MIN_DONATION} and $${MAX_DONATION}.`);
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const response = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: value }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error(data.error);
      window.location.href = data.url;
    } catch (err) {
      setError((err instanceof Error && err.message) || "Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          onClick={trackDonationClick}
          aria-label="Support TestYourMouse"
          className="group fixed bottom-4 right-4 z-40 flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-yellow-400/60 bg-[#12121a] px-3 text-sm font-medium text-yellow-400 shadow-lg shadow-black/40 transition-colors hover:border-yellow-400 hover:bg-yellow-400 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
        >
          <Coffee className="size-5 transition-transform group-hover:-rotate-12 motion-reduce:transform-none" aria-hidden="true" />
          <span className="hidden sm:inline">Support</span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] bg-[#12121a] border-yellow-400/30 text-gray-100">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl text-yellow-400">
            <Coffee className="size-6" aria-hidden="true" />
            Buy me a coffee
          </DialogTitle>
          <DialogDescription className="text-left text-gray-400">All the tests are free. A tip helps keep them that way.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="grid gap-4 pt-2">
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Suggested amounts">
            {DONATION_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={value === preset}
                onClick={() => changeAmount(String(preset))}
                className="h-12 rounded-lg border border-gray-600 text-lg text-gray-200 transition-colors hover:border-yellow-400 aria-pressed:border-yellow-400 aria-pressed:bg-yellow-400/10 aria-pressed:text-yellow-400"
              >
                ${preset}
              </button>
            ))}
          </div>

          <div className="grid gap-2">
            <label htmlFor="donation-amount" className="text-sm text-gray-400">
              Or choose your own amount
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true">
                $
              </span>
              <Input
                id="donation-amount"
                type="number"
                inputMode="decimal"
                value={amount}
                onChange={(e) => changeAmount(e.target.value)}
                aria-invalid={error !== ""}
                aria-describedby="donation-error"
                className="h-12 border-gray-600 bg-black/40 pl-8 text-lg focus-visible:ring-yellow-400/50"
                min={MIN_DONATION}
                max={MAX_DONATION}
                step="any"
              />
            </div>
          </div>

          <p id="donation-error" role="alert" className="text-sm text-red-400 empty:hidden">
            {error}
          </p>

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-yellow-400 font-bold text-gray-900 transition-colors hover:bg-yellow-300 disabled:opacity-60"
          >
            {isLoading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {isLoading ? "Opening Stripe..." : isValid ? `Tip $${value}` : "Tip"}
          </button>
          <p className="text-center text-xs text-gray-500">Secure payment with Stripe</p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
