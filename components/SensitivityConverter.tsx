"use client";

import { useState } from "react";
import { Card } from "./ui/card";
import { ArrowRight } from "lucide-react";

export const GAMES = [
  { name: "Counter-Strike 2", yaw: 0.022 },
  { name: "Valorant", yaw: 0.07 },
  { name: "Apex Legends", yaw: 0.022 },
  { name: "Overwatch 2", yaw: 0.0066 },
  { name: "Call of Duty (MW / Warzone)", yaw: 0.0066 },
  { name: "Team Fortress 2", yaw: 0.022 },
  { name: "Quake Champions", yaw: 0.022 },
];

const fieldClass = "w-full px-3 py-2 bg-[#0a0a0f] border border-cyan-500/30 rounded-lg text-cyan-400 font-mono focus:border-cyan-500 focus:outline-none";

export function SensitivityConverter() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(1);
  const [sens, setSens] = useState("1.5");
  const [dpi, setDpi] = useState("800");

  const sensValue = parseFloat(sens);
  const dpiValue = parseFloat(dpi);
  const valid = sensValue > 0 && dpiValue > 0;

  const converted = valid ? (sensValue * GAMES[from].yaw) / GAMES[to].yaw : 0;
  const cmPer360 = valid ? (360 / (GAMES[from].yaw * sensValue * dpiValue)) * 2.54 : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-6 bg-[#12121a] border-cyan-500/30 space-y-6">
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
          <label className="space-y-2 block">
            <span className="text-xs text-cyan-400/70 tracking-wider">FROM_GAME</span>
            <select value={from} onChange={(e) => setFrom(Number(e.target.value))} className={fieldClass}>
              {GAMES.map((game, i) => (
                <option key={game.name} value={i}>
                  {game.name}
                </option>
              ))}
            </select>
          </label>
          <ArrowRight className="w-6 h-6 text-cyan-400 mx-auto mb-2 hidden md:block" aria-hidden="true" />
          <label className="space-y-2 block">
            <span className="text-xs text-cyan-400/70 tracking-wider">TO_GAME</span>
            <select value={to} onChange={(e) => setTo(Number(e.target.value))} className={fieldClass}>
              {GAMES.map((game, i) => (
                <option key={game.name} value={i}>
                  {game.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="space-y-2 block">
            <span className="text-xs text-cyan-400/70 tracking-wider">SENSITIVITY</span>
            <input type="number" inputMode="decimal" min="0" step="0.01" value={sens} onChange={(e) => setSens(e.target.value)} className={fieldClass} />
          </label>
          <label className="space-y-2 block">
            <span className="text-xs text-cyan-400/70 tracking-wider">MOUSE_DPI</span>
            <input type="number" inputMode="numeric" min="0" step="50" value={dpi} onChange={(e) => setDpi(e.target.value)} className={fieldClass} />
          </label>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-500/50 col-span-2">
          <p className="text-xs text-cyan-400/70 mb-1 tracking-wider">{GAMES[to].name.toUpperCase()}_SENS</p>
          <p className="text-4xl text-cyan-400 font-mono tabular-nums">{valid ? converted.toFixed(3) : "---"}</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <p className="text-xs text-purple-400/70 mb-1 tracking-wider">eDPI</p>
          <p className="text-2xl text-purple-400 font-mono tabular-nums">{valid ? Math.round(sensValue * dpiValue) : "---"}</p>
          <p className="text-xs text-gray-500 font-mono">{GAMES[from].name}</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <p className="text-xs text-green-400/70 mb-1 tracking-wider">CM_PER_360</p>
          <p className="text-2xl text-green-400 font-mono tabular-nums">{valid ? cmPer360.toFixed(1) : "---"}</p>
          <p className="text-xs text-gray-500 font-mono">{valid ? `${(cmPer360 / 2.54).toFixed(1)} in` : ""}</p>
        </Card>
      </div>
    </div>
  );
}
