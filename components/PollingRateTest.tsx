"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "./ui/card";
import { Gauge } from "lucide-react";

const WINDOW_MS = 500;
const MIN_SAMPLES = 10;
const COMMON_RATES = [125, 250, 500, 1000, 2000, 4000, 8000];

const closestRate = (hz: number) => COMMON_RATES.reduce((best, rate) => (Math.abs(Math.log(rate / hz)) < Math.abs(Math.log(best / hz)) ? rate : best));

export function PollingRateTest() {
  const areaRef = useRef<HTMLDivElement>(null);
  const samples = useRef<number[]>([]);
  const peakRef = useRef(0);
  const [current, setCurrent] = useState(0);
  const [peak, setPeak] = useState(0);
  const [average, setAverage] = useState(0);

  const history = useRef<number[]>([]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;

    // The browser merges mouse reports into one event per frame. pointerrawupdate (Chromium)
    // and getCoalescedEvents() give back the individual reports.
    const eventName = "onpointerrawupdate" in window ? "pointerrawupdate" : "pointermove";
    const handleMove = (event: Event) => {
      const pointer = event as PointerEvent;
      if (pointer.pointerType !== "mouse") return;
      const reports = pointer.getCoalescedEvents?.() ?? [];
      for (const report of reports.length > 0 ? reports : [pointer]) samples.current.push(report.timeStamp);
    };
    area.addEventListener(eventName, handleMove);

    const timer = window.setInterval(() => {
      const recent = samples.current;
      samples.current = [];
      const elapsed = recent.length > 1 ? recent[recent.length - 1] - recent[0] : 0;
      // Skip windows where the mouse was idle for part of the time: they would read too low.
      if (recent.length < MIN_SAMPLES || elapsed < WINDOW_MS * 0.6) {
        setCurrent(0);
        return;
      }
      const hz = Math.round(((recent.length - 1) / elapsed) * 1000);
      history.current.push(hz);
      peakRef.current = Math.max(peakRef.current, hz);
      setCurrent(hz);
      setPeak(peakRef.current);
      setAverage(Math.round(history.current.reduce((sum, value) => sum + value, 0) / history.current.length));
    }, WINDOW_MS);

    return () => {
      area.removeEventListener(eventName, handleMove);
      window.clearInterval(timer);
    };
  }, []);

  const reset = () => {
    samples.current = [];
    history.current = [];
    peakRef.current = 0;
    setCurrent(0);
    setPeak(0);
    setAverage(0);
  };

  const stats = [
    { label: "Average", value: average ? `${average} Hz` : "--" },
    { label: "Peak", value: peak ? `${peak} Hz` : "--" },
    { label: "Closest setting", value: peak ? `${closestRate(peak)} Hz` : "--" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div ref={areaRef} className="h-80 rounded-lg border-2 border-cyan-500/30 bg-[#0a0a0f] cursor-crosshair flex flex-col items-center justify-center text-center p-6">
        <Gauge className="w-12 h-12 mb-4 text-cyan-400/50" aria-hidden="true" />
        <p className="text-6xl font-mono tabular-nums text-cyan-400" data-testid="polling-rate">
          {current || "--"}
        </p>
        <p className="text-sm text-gray-500 mt-1">Hz</p>
        <p className="text-sm text-gray-400 mt-4">Move your mouse quickly in circles inside this area</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4 text-center bg-cyan-500/5 border-cyan-500/30">
            <p className="text-xs text-cyan-400/70 mb-2 tracking-wider">{stat.label}</p>
            <p className="text-2xl text-cyan-400 font-mono tabular-nums">{stat.value}</p>
          </Card>
        ))}
      </div>

      <button onClick={reset} className="w-full px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition-colors text-cyan-400">
        Reset
      </button>
    </div>
  );
}
