"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "./ui/card";
import { MousePointerClick } from "lucide-react";

const DURATIONS = [30, 60, 120];
const HANDS_OFF_SECONDS = 3;
const BUTTON_NAMES = ["Left", "Middle", "Right", "Back", "Forward"];

type Phase = "idle" | "handsOff" | "running" | "done";

interface GhostClick {
  id: number;
  button: string;
  second: string;
}

export function GhostClickTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [duration, setDuration] = useState(DURATIONS[0]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [clicks, setClicks] = useState<GhostClick[]>([]);
  const [drift, setDrift] = useState(0);
  const nextId = useRef(0);

  const start = () => {
    setClicks([]);
    setDrift(0);
    setSecondsLeft(HANDS_OFF_SECONDS);
    setPhase("handsOff");
  };

  // Countdown for both the hands-off pause and the test itself
  useEffect(() => {
    if (phase !== "handsOff" && phase !== "running") return;
    const total = phase === "handsOff" ? HANDS_OFF_SECONDS : duration;
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const left = total - (performance.now() - startedAt) / 1000;
      if (left > 0) {
        setSecondsLeft(Math.ceil(left));
      } else if (phase === "handsOff") {
        setSecondsLeft(duration);
        setPhase("running");
      } else {
        setSecondsLeft(0);
        setPhase("done");
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [phase, duration]);

  // Nobody is touching the mouse, so any press on the page is a ghost click
  useEffect(() => {
    if (phase !== "running") return;
    const startedAt = performance.now();
    const handleDown = (event: MouseEvent) => {
      event.preventDefault();
      const click = {
        id: nextId.current++,
        button: BUTTON_NAMES[event.button] ?? `Button ${event.button + 1}`,
        second: ((performance.now() - startedAt) / 1000).toFixed(1),
      };
      setClicks((previous) => [click, ...previous]);
    };
    const handleMove = (event: MouseEvent) => {
      const distance = Math.hypot(event.movementX, event.movementY);
      if (distance > 0) setDrift((previous) => previous + distance);
    };
    const block = (event: Event) => event.preventDefault();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhase("idle");
    };
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", block);
    window.addEventListener("contextmenu", block);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", block);
      window.removeEventListener("contextmenu", block);
      window.removeEventListener("keydown", handleKey);
    };
  }, [phase]);

  const isBusy = phase === "handsOff" || phase === "running";
  const status = {
    idle: "Press start, then let go of the mouse",
    handsOff: "Let go of the mouse now",
    running: "Listening. Don't touch the mouse. Press Esc to stop",
    done: clicks.length === 0 ? "No ghost clicks detected" : `${clicks.length} ghost ${clicks.length === 1 ? "click" : "clicks"} detected`,
  }[phase];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-8 text-center bg-[#12121a] border-cyan-500/30">
        <div className="flex gap-2 justify-center mb-6" role="group" aria-label="Test duration">
          {DURATIONS.map((option) => (
            <button
              key={option}
              onClick={() => setDuration(option)}
              disabled={isBusy}
              aria-pressed={duration === option}
              className={`px-4 py-2 rounded-lg border font-mono transition-colors disabled:opacity-50 ${
                duration === option ? "bg-cyan-500/20 text-cyan-400 border-cyan-500" : "bg-cyan-500/5 border-cyan-500/30 text-gray-400 hover:text-cyan-400"
              }`}
            >
              {option}s
            </button>
          ))}
        </div>

        <div className="min-h-40 flex flex-col items-center justify-center">
          {isBusy ? (
            <p className="text-7xl font-mono tabular-nums text-cyan-400">{secondsLeft}</p>
          ) : (
            <MousePointerClick className={`w-16 h-16 ${phase === "done" && clicks.length > 0 ? "text-red-400" : "text-cyan-400"}`} aria-hidden="true" />
          )}
          <p className="text-lg text-gray-300 mt-4" aria-live="polite">
            {status}
          </p>
        </div>

        <button
          onClick={start}
          disabled={isBusy}
          className="mt-6 px-8 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 border-2 border-cyan-500/50 text-cyan-400 rounded-lg transition-colors disabled:opacity-50"
        >
          {phase === "done" ? "Test again" : "Start test"}
        </button>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 text-center bg-red-500/5 border-red-500/30">
          <p className="text-xs text-red-400/70 mb-2 tracking-wider">Ghost clicks</p>
          <p className="text-3xl text-red-400 font-mono tabular-nums" data-testid="ghost-clicks">
            {clicks.length}
          </p>
        </Card>
        <Card className="p-4 text-center bg-purple-500/5 border-purple-500/30">
          <p className="text-xs text-purple-400/70 mb-2 tracking-wider">Cursor drift</p>
          <p className="text-3xl text-purple-400 font-mono tabular-nums">{Math.round(drift)} px</p>
        </Card>
      </div>

      {clicks.length > 0 && (
        <Card className="p-4 bg-[#12121a] border-cyan-500/30">
          <h2 className="mb-4 text-cyan-400">Detected clicks</h2>
          <ul className="space-y-2 max-h-72 overflow-y-auto">
            {clicks.map((click) => (
              <li key={click.id} className="flex justify-between p-2 rounded border bg-red-500/5 border-red-500/30 font-mono text-sm">
                <span>{click.button}</span>
                <span className="text-gray-400">at {click.second}s</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
