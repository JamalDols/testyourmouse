"use client";

import { useRef, useState } from "react";
import { Card } from "./ui/card";

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  points: Point[];
  straightness: number;
}

const MIN_STROKE_PX = 200;
const MIN_STROKES = 5;
// Share of a line that can run perfectly flat before it stops looking hand-drawn
const SNAPPED_SHARE = 0.4;

/** Longest stretch that stays on exactly the same row or column of pixels, as a share of the line's length. */
const measureStraightness = (points: Point[]) => {
  const first = points[0];
  const last = points[points.length - 1];
  const length = Math.hypot(last.x - first.x, last.y - first.y);
  if (length < MIN_STROKE_PX) return null;

  const [along, across]: (keyof Point)[] = Math.abs(last.x - first.x) >= Math.abs(last.y - first.y) ? ["x", "y"] : ["y", "x"];
  let longest = 0;
  let runStart = first;
  for (const point of points) {
    if (point[across] !== runStart[across]) runStart = point;
    longest = Math.max(longest, Math.abs(point[along] - runStart[along]));
  }
  return Math.min(1, longest / length);
};

const toPath = (points: Point[]) => points.map((point) => `${point.x},${point.y}`).join(" ");

export function AngleSnappingTest() {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [current, setCurrent] = useState<Point[]>([]);
  const [tooShort, setTooShort] = useState(false);
  const drawing = useRef<Point[] | null>(null);

  const getPoint = (event: React.PointerEvent): Point => {
    const box = event.currentTarget.getBoundingClientRect();
    return { x: Math.round(event.clientX - box.left), y: Math.round(event.clientY - box.top) };
  };

  const handleDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = [getPoint(event)];
    setTooShort(false);
  };

  const handleMove = (event: React.PointerEvent) => {
    if (!drawing.current) return;
    drawing.current.push(getPoint(event));
    setCurrent([...drawing.current]);
  };

  const handleUp = () => {
    const points = drawing.current;
    drawing.current = null;
    setCurrent([]);
    if (!points || points.length < 2) return;
    const straightness = measureStraightness(points);
    if (straightness === null) setTooShort(true);
    else setStrokes((previous) => [...previous, { points, straightness }].slice(-20));
  };

  const snapped = strokes.filter((stroke) => stroke.straightness >= SNAPPED_SHARE).length;
  const averageShare = strokes.length ? Math.round((strokes.reduce((sum, stroke) => sum + stroke.straightness, 0) / strokes.length) * 100) : null;
  const verdict =
    strokes.length < MIN_STROKES
      ? `Draw ${MIN_STROKES - strokes.length} more ${MIN_STROKES - strokes.length === 1 ? "line" : "lines"}`
      : snapped > strokes.length / 2
        ? "Angle snapping is probably on"
        : "No sign of angle snapping";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="relative">
        <svg
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          role="img"
          aria-label="Drawing area"
          data-testid="drawing-area"
          className="block w-full h-96 rounded-lg border-2 border-cyan-500/30 bg-[#0a0a0f] cursor-crosshair touch-none"
        >
          {strokes.map((stroke, index) => (
            <polyline key={index} points={toPath(stroke.points)} fill="none" strokeWidth="2" className={stroke.straightness >= SNAPPED_SHARE ? "stroke-red-400" : "stroke-cyan-400"} />
          ))}
          <polyline points={toPath(current)} fill="none" strokeWidth="2" className="stroke-gray-200" />
        </svg>
        {strokes.length === 0 && current.length === 0 && (
          <p className="absolute inset-0 flex items-center justify-center text-center p-6 text-gray-400 pointer-events-none">
            {tooShort ? "That line was too short. Draw a longer one" : "Hold the left button and slowly draw long, almost horizontal lines"}
          </p>
        )}
      </div>

      <Card className="p-6 text-center bg-[#12121a] border-cyan-500/30">
        <p className="text-2xl text-cyan-400" aria-live="polite" data-testid="verdict">
          {verdict}
        </p>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Lines drawn", value: strokes.length },
          { label: "Snapped lines", value: snapped },
          { label: "Average flat stretch", value: averageShare === null ? "--" : `${averageShare}%` },
        ].map((stat) => (
          <Card key={stat.label} className="p-4 text-center bg-cyan-500/5 border-cyan-500/30">
            <p className="text-xs text-cyan-400/70 mb-2 tracking-wider">{stat.label}</p>
            <p className="text-2xl text-cyan-400 font-mono tabular-nums">{stat.value}</p>
          </Card>
        ))}
      </div>

      <button onClick={() => setStrokes([])} className="w-full px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition-colors text-cyan-400">
        Clear
      </button>
    </div>
  );
}
