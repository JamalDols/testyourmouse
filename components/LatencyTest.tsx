"use client";

import { useState } from "react";
import { Card } from "./ui/card";
import { Timer } from "lucide-react";

interface Sample {
  received: number;
  shown: number;
}

const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const format = (value: number | undefined) => (value === undefined ? "--" : `${value.toFixed(1)} ms`);

export function LatencyTest() {
  const [samples, setSamples] = useState<Sample[]>([]);
  const [flash, setFlash] = useState(false);

  const handleDown = (event: React.PointerEvent) => {
    // timeStamp is set when the system reports the press, before the page hears about it
    const pressedAt = event.timeStamp;
    const received = Math.max(0, performance.now() - pressedAt);
    setFlash((previous) => !previous);
    // A task queued from inside the next frame runs once that frame has been handed over for painting
    requestAnimationFrame(() => {
      setTimeout(() => {
        const shown = Math.max(0, performance.now() - pressedAt);
        setSamples((previous) => [...previous, { received, shown }].slice(-50));
      }, 0);
    });
  };

  const shown = samples.map((sample) => sample.shown);
  const stats = [
    { label: "Average", value: shown.length ? average(shown) : undefined },
    { label: "Fastest", value: shown.length ? Math.min(...shown) : undefined },
    { label: "Slowest", value: shown.length ? Math.max(...shown) : undefined },
    { label: "Press to page", value: samples.length ? average(samples.map((sample) => sample.received)) : undefined },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        type="button"
        onPointerDown={handleDown}
        className={`w-full h-80 rounded-lg border-2 border-cyan-500/50 flex flex-col items-center justify-center p-6 touch-manipulation select-none ${flash ? "bg-cyan-500/30" : "bg-[#0a0a0f]"}`}
      >
        <Timer className="w-12 h-12 mb-4 text-cyan-400/50" aria-hidden="true" />
        <span className="text-6xl font-mono tabular-nums text-cyan-400" data-testid="latency">
          {format(shown.at(-1))}
        </span>
        <span className="text-sm text-gray-400 mt-4">Click here at least 10 times. The background changes with every click</span>
      </button>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4 text-center bg-cyan-500/5 border-cyan-500/30">
            <p className="text-xs text-cyan-400/70 mb-2 tracking-wider">{stat.label}</p>
            <p className="text-2xl text-cyan-400 font-mono tabular-nums">{format(stat.value)}</p>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-gray-400">
          {samples.length} {samples.length === 1 ? "click" : "clicks"} measured
        </p>
        <button onClick={() => setSamples([])} className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition-colors text-cyan-400">
          Reset
        </button>
      </div>
    </div>
  );
}
