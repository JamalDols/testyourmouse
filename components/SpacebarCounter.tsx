"use client";

import { useState, useEffect, useRef } from "react";
import { Card } from "./ui/card";
import { Timer, Trophy } from "lucide-react";

const DURATIONS = [5, 10, 30, 60];

export function SpacebarCounter() {
  const [duration, setDuration] = useState(10);
  const [count, setCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [isActive, setIsActive] = useState(false);
  const [lastResult, setLastResult] = useState<number | null>(null);
  const [best, setBest] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      e.preventDefault();
      if (e.repeat) return;
      if (!isActive) {
        countRef.current = 0;
        setTimeLeft(duration);
        setIsActive(true);
      }
      countRef.current++;
      setCount(countRef.current);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isActive, duration]);

  useEffect(() => {
    if (!isActive) return;
    if (timeLeft === 0) {
      const sps = Number((countRef.current / duration).toFixed(2));
      setLastResult(sps);
      setBest((prev) => Math.max(prev, sps));
      setIsActive(false);
      return;
    }
    const timeout = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timeout);
  }, [isActive, timeLeft, duration]);

  const selectDuration = (d: number) => {
    if (isActive) return;
    setDuration(d);
    setTimeLeft(d);
    setCount(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-8 text-center bg-[#12121a] border-cyan-500/30 space-y-6">
        <div className="flex gap-2 justify-center">
          {DURATIONS.map((d) => (
            <button
              key={d}
              onClick={() => selectDuration(d)}
              disabled={isActive}
              className={`px-4 py-2 rounded-lg transition-colors font-mono ${
                duration === d ? "bg-cyan-500/20 text-cyan-400 border-2 border-cyan-500" : "bg-cyan-500/5 border border-cyan-500/30 text-gray-400 hover:bg-cyan-500/10 hover:text-cyan-400"
              } disabled:opacity-50`}
            >
              {d}s
            </button>
          ))}
        </div>

        <div className="h-40 flex flex-col items-center justify-center rounded-lg border-2 border-cyan-500/50 bg-gradient-to-br from-cyan-500/10 to-purple-500/10">
          <p className="text-6xl text-cyan-400 font-mono tabular-nums">{count}</p>
          <p className="text-sm text-gray-400 font-mono mt-2">{isActive ? "keep pressing SPACE" : "press SPACE to start"}</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-cyan-500/5 border border-cyan-500/30 rounded-lg">
            <p className="text-xs text-cyan-400/70 mb-1 tracking-wider">TIME_LEFT</p>
            <div className="flex items-center justify-center gap-2">
              <Timer className="w-5 h-5 text-cyan-400" aria-hidden="true" />
              <p className="text-2xl font-mono tabular-nums text-cyan-400">{timeLeft}s</p>
            </div>
          </div>
          <div className="p-4 bg-purple-500/5 border border-purple-500/30 rounded-lg">
            <p className="text-xs text-purple-400/70 mb-1 tracking-wider">LAST_SPS</p>
            <p className="text-2xl font-mono tabular-nums text-purple-400">{lastResult ?? "---"}</p>
          </div>
          <div className="p-4 bg-yellow-500/5 border border-yellow-500/30 rounded-lg">
            <p className="text-xs text-yellow-400/70 mb-1 tracking-wider">BEST_SPS</p>
            <div className="flex items-center justify-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" aria-hidden="true" />
              <p className="text-2xl font-mono tabular-nums text-yellow-400">{best || "---"}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
