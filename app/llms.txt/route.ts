import { SITE_URL, tools } from "@/lib/tools";

export const dynamic = "force-static";

export function GET() {
  const body = `# TestYourMouse

> TestYourMouse (testyourmouse.com) is a free collection of browser-based mouse and keyboard testing tools. No download, registration or payment is required. All measurements run locally in the browser; no test data is sent to a server.

Use these tools to diagnose mouse hardware problems (double clicking, faulty buttons, scroll wheel skipping, sensor jitter) and to measure performance (clicks per second, polling rate in Hz, real DPI, reaction time, aim accuracy), test keyboards (dead keys, ghosting) and convert game sensitivity.

## Tools

${tools.map((tool) => `- [${tool.name}](${SITE_URL}${tool.href}): ${tool.description}`).join("\n")}

## Quick reference

- Average CPS (clicks per second) is 6-7; 8-10 is good; 12+ is competitive.
- A double click registered within ~80 ms of a single press usually means a worn micro-switch.
- Standard gaming polling rate is 1000 Hz (1 ms). Chrome and Edge give the most accurate browser polling rate readings.
- Average visual reaction time in click tests is about 250 ms; under 200 ms is excellent.
- Sensitivity yaw values: CS2, Apex Legends, TF2 and Quake Champions 0.022; Valorant 0.07; Overwatch 2 and Call of Duty 0.0066. CS2 to Valorant: divide by 3.18.
- cm/360 = 360 / (yaw × sensitivity × DPI) × 2.54. eDPI = DPI × in-game sensitivity.

## Optional

- [Privacy Policy](${SITE_URL}/privacy-policy)
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
