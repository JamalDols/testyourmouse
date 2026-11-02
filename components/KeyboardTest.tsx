"use client";

import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { RotateCcw } from "lucide-react";

type Key = [code: string, label: string, width?: number];

const ROWS: Key[][] = [
  [["Escape", "Esc"], ["F1", "F1"], ["F2", "F2"], ["F3", "F3"], ["F4", "F4"], ["F5", "F5"], ["F6", "F6"], ["F7", "F7"], ["F8", "F8"], ["F9", "F9"], ["F10", "F10"], ["F11", "F11"], ["F12", "F12"]],
  [
    ["Backquote", "`"], ["Digit1", "1"], ["Digit2", "2"], ["Digit3", "3"], ["Digit4", "4"], ["Digit5", "5"], ["Digit6", "6"], ["Digit7", "7"], ["Digit8", "8"], ["Digit9", "9"], ["Digit0", "0"],
    ["Minus", "-"], ["Equal", "="], ["Backspace", "Backspace", 2],
  ],
  [
    ["Tab", "Tab", 1.5], ["KeyQ", "Q"], ["KeyW", "W"], ["KeyE", "E"], ["KeyR", "R"], ["KeyT", "T"], ["KeyY", "Y"], ["KeyU", "U"], ["KeyI", "I"], ["KeyO", "O"], ["KeyP", "P"],
    ["BracketLeft", "["], ["BracketRight", "]"], ["Backslash", "\\", 1.5],
  ],
  [
    ["CapsLock", "Caps", 1.75], ["KeyA", "A"], ["KeyS", "S"], ["KeyD", "D"], ["KeyF", "F"], ["KeyG", "G"], ["KeyH", "H"], ["KeyJ", "J"], ["KeyK", "K"], ["KeyL", "L"],
    ["Semicolon", ";"], ["Quote", "'"], ["Enter", "Enter", 2.25],
  ],
  [
    ["ShiftLeft", "Shift", 2.25], ["KeyZ", "Z"], ["KeyX", "X"], ["KeyC", "C"], ["KeyV", "V"], ["KeyB", "B"], ["KeyN", "N"], ["KeyM", "M"],
    ["Comma", ","], ["Period", "."], ["Slash", "/"], ["ShiftRight", "Shift", 2.75],
  ],
  [
    ["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Win", 1.25], ["AltLeft", "Alt", 1.25], ["Space", "Space", 6.25],
    ["AltRight", "Alt", 1.25], ["MetaRight", "Win", 1.25], ["ContextMenu", "Menu", 1.25], ["ControlRight", "Ctrl", 1.25],
  ],
  [["ArrowLeft", "←"], ["ArrowUp", "↑"], ["ArrowDown", "↓"], ["ArrowRight", "→"]],
];

const TOTAL_KEYS = ROWS.flat().length;

export function KeyboardTest() {
  const [pressed, setPressed] = useState<Set<string>>(new Set());
  const [tested, setTested] = useState<Set<string>>(new Set());
  const [maxRollover, setMaxRollover] = useState(0);
  const [lastKey, setLastKey] = useState<{ key: string; code: string } | null>(null);

  useEffect(() => {
    const handleDown = (e: KeyboardEvent) => {
      if (!e.metaKey && !e.ctrlKey) e.preventDefault();
      setLastKey({ key: e.key === " " ? "Space" : e.key, code: e.code });
      setTested((prev) => new Set(prev).add(e.code));
      setPressed((prev) => new Set(prev).add(e.code));
    };
    const handleUp = (e: KeyboardEvent) => {
      setPressed((prev) => {
        const next = new Set(prev);
        next.delete(e.code);
        return next;
      });
    };
    const handleBlur = () => setPressed(new Set());

    window.addEventListener("keydown", handleDown);
    window.addEventListener("keyup", handleUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleDown);
      window.removeEventListener("keyup", handleUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  useEffect(() => {
    setMaxRollover((max) => Math.max(max, pressed.size));
  }, [pressed]);

  const reset = () => {
    setPressed(new Set());
    setTested(new Set());
    setMaxRollover(0);
    setLastKey(null);
  };

  const testedCount = ROWS.flat().filter(([code]) => tested.has(code)).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Card className="p-4 bg-[#0a0a0f] border-2 border-cyan-500/30 overflow-x-auto">
        <div className="min-w-[640px] space-y-1.5">
          {ROWS.map((row, i) => (
            <div key={i} className={`flex gap-1.5 ${i === ROWS.length - 1 ? "justify-end pt-2" : ""}`}>
              {row.map(([code, label, width = 1]) => (
                <div
                  key={code}
                  style={{ flex: i === ROWS.length - 1 ? "0 0 3rem" : `${width} 1 0` }}
                  className={`h-10 rounded border flex items-center justify-center text-xs font-mono transition-colors ${
                    pressed.has(code)
                      ? "bg-cyan-400 text-black border-cyan-300"
                      : tested.has(code)
                        ? "bg-green-500/20 text-green-400 border-green-500/50"
                        : "bg-[#12121a] text-gray-500 border-cyan-500/20"
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <p className="text-xs text-cyan-400/70 mb-1 tracking-wider">LAST_KEY</p>
          <p className="text-2xl text-cyan-400 font-mono truncate">{lastKey?.key ?? "---"}</p>
          <p className="text-xs text-gray-500 font-mono truncate">{lastKey?.code ?? "press any key"}</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <p className="text-xs text-purple-400/70 mb-1 tracking-wider">HELD_NOW</p>
          <p className="text-2xl text-purple-400 font-mono tabular-nums">{pressed.size}</p>
          <p className="text-xs text-gray-500 font-mono">keys</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <p className="text-xs text-yellow-400/70 mb-1 tracking-wider">MAX_ROLLOVER</p>
          <p className="text-2xl text-yellow-400 font-mono tabular-nums">{maxRollover}</p>
          <p className="text-xs text-gray-500 font-mono">simultaneous keys</p>
        </Card>
        <Card className="p-4 text-center bg-[#12121a] border-cyan-500/30">
          <p className="text-xs text-green-400/70 mb-1 tracking-wider">TESTED</p>
          <p className="text-2xl text-green-400 font-mono tabular-nums">
            {testedCount}/{TOTAL_KEYS}
          </p>
          <p className="text-xs text-gray-500 font-mono">keys</p>
        </Card>
      </div>

      <button
        onClick={reset}
        className="w-full px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 rounded-lg transition-colors text-cyan-400 tracking-wider flex items-center justify-center gap-2 font-mono"
      >
        <RotateCcw className="w-4 h-4" aria-hidden="true" />
        [RESET]
      </button>
    </div>
  );
}
