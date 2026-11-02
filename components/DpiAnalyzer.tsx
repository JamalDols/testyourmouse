"use client";

import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Ruler } from "lucide-react";

type LockableElement = HTMLElement & {
  requestPointerLock(options?: { unadjustedMovement?: boolean }): Promise<void> | undefined;
};

/**
 * Measures DPI by counting raw movement under pointer lock while the user moves the mouse a known physical distance.
 * Chromium's unadjustedMovement option bypasses OS pointer speed and acceleration, so counts map 1:1 to sensor counts.
 */
export function DpiAnalyzer() {
  const [distance, setDistance] = useState("10");
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [isRaw, setIsRaw] = useState(true);
  const [counts, setCounts] = useState(0);
  const [results, setResults] = useState<number[]>([]);
  const areaRef = useRef<HTMLDivElement>(null);
  const movementRef = useRef({ x: 0, y: 0 });
  const measuringRef = useRef(false);

  const inches = parseFloat(distance) / (unit === "cm" ? 2.54 : 1);

  useEffect(() => {
    const handleLockChange = () => {
      if (document.pointerLockElement === areaRef.current) {
        movementRef.current = { x: 0, y: 0 };
        measuringRef.current = true;
        setCounts(0);
        setIsMeasuring(true);
        return;
      }
      if (measuringRef.current) {
        const total = Math.round(Math.hypot(movementRef.current.x, movementRef.current.y));
        if (total > 0 && inches > 0) setResults((prev) => [Math.round(total / inches), ...prev].slice(0, 5));
      }
      measuringRef.current = false;
      setIsMeasuring(false);
    };
    const handleMove = (e: MouseEvent) => {
      if (document.pointerLockElement !== areaRef.current) return;
      movementRef.current.x += e.movementX;
      movementRef.current.y += e.movementY;
      setCounts(Math.round(Math.hypot(movementRef.current.x, movementRef.current.y)));
    };

    document.addEventListener("pointerlockchange", handleLockChange);
    document.addEventListener("mousemove", handleMove);
    return () => {
      document.removeEventListener("pointerlockchange", handleLockChange);
      document.removeEventListener("mousemove", handleMove);
    };
  }, [inches]);

  const handleClick = async () => {
    const area = areaRef.current as LockableElement | null;
    if (!area) return;
    if (isMeasuring) {
      document.exitPointerLock();
      return;
    }
    if (!("userAgentData" in navigator)) {
      setIsRaw(false);
      area.requestPointerLock();
      return;
    }
    try {
      await area.requestPointerLock({ unadjustedMovement: true });
      setIsRaw(true);
    } catch {
      setIsRaw(false);
      area.requestPointerLock();
    }
  };

  const average = results.length > 0 ? Math.round(results.reduce((a, b) => a + b, 0) / results.length) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-6 bg-[#12121a] border-cyan-500/30">
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <label className="space-y-2 block">
            <span className="text-xs text-cyan-400/70 tracking-wider">DISTANCE</span>
            <input
              type="number"
              inputMode="decimal"
              min="1"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="w-full px-3 py-2 bg-[#0a0a0f] border border-cyan-500/30 rounded-lg text-cyan-400 font-mono focus:border-cyan-500 focus:outline-none"
            />
          </label>
          <label className="space-y-2 block">
            <span className="text-xs text-cyan-400/70 tracking-wider">UNIT</span>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as "cm" | "in")}
              className="w-full px-3 py-2 bg-[#0a0a0f] border border-cyan-500/30 rounded-lg text-cyan-400 font-mono focus:border-cyan-500 focus:outline-none"
            >
              <option value="cm">cm</option>
              <option value="in">inches</option>
            </select>
          </label>
        </div>
      </Card>

      <div
        ref={areaRef}
        onClick={handleClick}
        className={`h-72 rounded-lg border-2 flex flex-col items-center justify-center text-center px-4 cursor-pointer transition-colors ${
          isMeasuring ? "border-green-500 bg-green-500/10" : "border-cyan-500/30 hover:border-cyan-500/50 bg-[#0a0a0f]"
        }`}
      >
        {isMeasuring ? (
          <>
            <p className="text-5xl text-green-400 font-mono tabular-nums">{counts}</p>
            <p className="text-sm text-gray-400 font-mono mt-2">
              counts — move the mouse exactly {distance} {unit}, then click to finish
            </p>
          </>
        ) : (
          <>
            <Ruler className="w-12 h-12 text-cyan-400 mb-4" aria-hidden="true" />
            <p className="text-cyan-400 font-mono">Place your mouse at the start of a ruler and click here to begin</p>
          </>
        )}
      </div>

      {!isRaw && (
        <p className="text-sm text-yellow-400 text-center">
          Your browser does not support raw input. Set Windows pointer speed to 6/11 and disable &quot;Enhance pointer precision&quot; for an accurate reading, or use Chrome / Edge.
        </p>
      )}

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 text-center bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-500/50">
          <p className="text-xs text-cyan-400/70 mb-1 tracking-wider">AVERAGE_DPI</p>
          <p className="text-4xl text-cyan-400 font-mono tabular-nums">{average || "---"}</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <p className="text-xs text-purple-400/70 mb-1 tracking-wider">LAST_RUNS</p>
          <p className="text-lg text-purple-400 font-mono tabular-nums">{results.length > 0 ? results.join(" · ") : "---"}</p>
        </Card>
      </div>
    </div>
  );
}
