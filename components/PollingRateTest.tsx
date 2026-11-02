"use client";

import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Gauge, TrendingUp, Activity } from "lucide-react";
import { ShareResult } from "./ShareResult";

const WINDOW_MS = 500;

/**
 * Counts unique pointer report timestamps per window. Uses pointerrawupdate (Chromium) or
 * coalesced pointermove events so the result reflects the mouse polling rate, not the display refresh rate.
 */
export function PollingRateTest() {
  const [isActive, setIsActive] = useState(false);
  const [current, setCurrent] = useState(0);
  const [peak, setPeak] = useState(0);
  const [readings, setReadings] = useState<number[]>([]);
  const areaRef = useRef<HTMLDivElement>(null);
  const samplesRef = useRef(0);
  const lastTimestampRef = useRef(0);

  useEffect(() => {
    const area = areaRef.current;
    if (!isActive || !area) return;

    const eventName = "onpointerrawupdate" in window ? "pointerrawupdate" : "pointermove";

    const handlePointer = (e: PointerEvent) => {
      const events = e.getCoalescedEvents?.() ?? [];
      for (const ev of events.length > 0 ? events : [e]) {
        if (ev.timeStamp !== lastTimestampRef.current) {
          lastTimestampRef.current = ev.timeStamp;
          samplesRef.current++;
        }
      }
    };

    const interval = setInterval(() => {
      const hz = Math.round((samplesRef.current * 1000) / WINDOW_MS);
      samplesRef.current = 0;
      setCurrent(hz);
      if (hz > 0) {
        setPeak((prev) => Math.max(prev, hz));
        setReadings((prev) => [...prev, hz].slice(-60));
      }
    }, WINDOW_MS);

    area.addEventListener(eventName as "pointermove", handlePointer);
    return () => {
      area.removeEventListener(eventName as "pointermove", handlePointer);
      clearInterval(interval);
    };
  }, [isActive]);

  const start = () => {
    samplesRef.current = 0;
    setCurrent(0);
    setPeak(0);
    setReadings([]);
    setIsActive(true);
  };

  const average = readings.length > 0 ? Math.round(readings.reduce((a, b) => a + b, 0) / readings.length) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card
        ref={areaRef}
        className="h-96 relative overflow-hidden bg-[#0a0a0f] border-2 border-cyan-500/30 hover:border-cyan-500/50 transition-colors cursor-crosshair touch-none"
        onClick={() => !isActive && start()}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(rgba(0, 217, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 217, 255, 0.2) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
          {isActive ? (
            <>
              <p className="text-6xl text-cyan-400 font-mono tabular-nums">{current}</p>
              <p className="text-sm text-gray-500 font-mono mt-2">Hz — keep moving the mouse in fast circles</p>
            </>
          ) : (
            <>
              <Gauge className="w-12 h-12 text-cyan-400 mb-4" aria-hidden="true" />
              <p className="text-cyan-400 font-mono">Click here to start, then move your mouse quickly inside this area</p>
            </>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <div className="flex items-center justify-center gap-2 mb-2 text-xs text-gray-400 font-mono">
            <TrendingUp className="w-4 h-4 text-green-400" aria-hidden="true" />
            PEAK
          </div>
          <p className="text-2xl text-green-400 font-mono tabular-nums">{peak || "---"}</p>
          <p className="text-xs text-gray-500 font-mono">Hz</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <div className="flex items-center justify-center gap-2 mb-2 text-xs text-gray-400 font-mono">
            <Activity className="w-4 h-4 text-purple-400" aria-hidden="true" />
            AVERAGE
          </div>
          <p className="text-2xl text-purple-400 font-mono tabular-nums">{average || "---"}</p>
          <p className="text-xs text-gray-500 font-mono">Hz</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <div className="flex items-center justify-center gap-2 mb-2 text-xs text-gray-400 font-mono">
            <Gauge className="w-4 h-4 text-cyan-400" aria-hidden="true" />
            SAMPLES
          </div>
          <p className="text-2xl text-cyan-400 font-mono tabular-nums">{readings.length}</p>
          <p className="text-xs text-gray-500 font-mono">windows</p>
        </Card>
      </div>

      {!isActive && peak > 0 && (
        <div className="text-center">
          <ShareResult test="polling-rate" score={peak} />
        </div>
      )}

      {isActive && (
        <button
          onClick={() => setIsActive(false)}
          className="w-full px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 rounded-lg transition-colors text-cyan-400 tracking-wider font-mono"
        >
          [STOP]
        </button>
      )}
    </div>
  );
}
