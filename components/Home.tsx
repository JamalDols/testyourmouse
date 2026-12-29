"use client";

import Link from "next/link";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Mouse, Zap, Target, MousePointer2, Activity, Gauge, MousePointerClick, Ruler, Timer, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { trackToolAccess } from "@/lib/analytics";
import { AdUnit } from "./AdUnit";
import { FaqSection } from "./FaqSection";

export function Home() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-8" aria-labelledby="hero-heading">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Mouse className="w-20 h-20 text-cyan-400" aria-hidden="true" />
            <div className="absolute inset-0 w-20 h-20 text-cyan-400 animate-ping opacity-20" aria-hidden="true">
              <Mouse className="w-20 h-20" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h1 id="hero-heading" className="text-4xl md:text-5xl">
            <span className="text-cyan-400" aria-hidden="true">
              &gt;_
            </span>{" "}
            Free Online Mouse Test
          </h1>
          <p className="text-xl text-purple-400 font-mono tracking-wide">The professional suite to test your mouse</p>
        </div>

        <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Discover your mouse's true performance with professional tools designed for competitive gamers and hardware enthusiasts. Measure, analyze, and optimize every aspect of your most important
          peripheral.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-4" role="list" aria-label="Main features">
          <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/50 font-mono px-4 py-1.5" role="listitem">
            100% FREE
          </Badge>
          <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/50 font-mono px-4 py-1.5" role="listitem">
            NO REGISTRATION
          </Badge>
          <Badge className="bg-green-500/10 text-green-400 border-green-500/50 font-mono px-4 py-1.5" role="listitem">
            BROWSER
          </Badge>
        </div>
      </section>

      {/* Why Test Your Mouse */}
      <Card className="p-8 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 border-cyan-500/30" role="article" aria-labelledby="why-section">
        <div className="flex items-center gap-3 mb-6">
          <Activity className="w-6 h-6 text-cyan-400" aria-hidden="true" />
          <h2 id="why-section" className="text-2xl text-cyan-400">
            Why test your mouse?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-gray-300">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-cyan-400 font-mono text-sm mb-1">// Detect hardware issues</p>
                <p className="text-sm text-gray-400">Identify click failures, unintentional double clicking, or sensor problems before they affect your performance.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-cyan-400 font-mono text-sm mb-1">// Optimize your configuration</p>
                <p className="text-sm text-gray-400">Check your effective polling rate and see how each change to your settings affects your results.</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-cyan-400 font-mono text-sm mb-1">// Improve your performance</p>
                <p className="text-sm text-gray-400">Measure your click speed (CPS), reaction time, and precision to take your gameplay to the next level.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-cyan-400 font-mono text-sm mb-1">// Compare setups</p>
                <p className="text-sm text-gray-400">Run the same tests with two mice or two configurations and see which one works better for you.</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Free Tools */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl text-cyan-400">Free mouse tests</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/click-visualizer" onClick={() => trackToolAccess("click-visualizer")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <MousePointer2 className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Click Visualizer</h3>
              </div>
              <p className="text-sm text-gray-400">Visualize all your clicks in real-time. Detect unintentional double clicks and usage patterns.</p>
            </Card>
          </Link>

          <Link href="/double-click" onClick={() => trackToolAccess("double-click")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Mouse className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Double Click Test</h3>
              </div>
              <p className="text-sm text-gray-400">Test your click stability. Identify if your mouse suffers from unwanted double clicking.</p>
            </Card>
          </Link>

          <Link href="/cps-test" onClick={() => trackToolAccess("cps-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">CPS Test</h3>
              </div>
              <p className="text-sm text-gray-400">Measure your clicks per second speed. Perfect for gamers who need fast clicking.</p>
            </Card>
          </Link>

          <Link href="/scroll-test" onClick={() => trackToolAccess("scroll-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Activity className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Scroll Test</h3>
              </div>
              <p className="text-sm text-gray-400">Evaluate your scroll wheel's precision and smoothness with detailed metrics.</p>
            </Card>
          </Link>

          <Link href="/tracking-jitter" onClick={() => trackToolAccess("tracking-jitter")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Target className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Tracking & Jitter</h3>
              </div>
              <p className="text-sm text-gray-400">Analyze sensor precision and detect unwanted jitter or acceleration.</p>
            </Card>
          </Link>

          <Link href="/polling-rate-test" onClick={() => trackToolAccess("polling-rate-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Gauge className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Polling Rate Test</h3>
              </div>
              <p className="text-sm text-gray-400">See how many times per second your mouse reports to your computer.</p>
            </Card>
          </Link>

          <Link href="/reaction-time-test" onClick={() => trackToolAccess("reaction-time-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Reaction Time Test</h3>
              </div>
              <p className="text-sm text-gray-400">Measure your reflexes in milliseconds, with your average and best time.</p>
            </Card>
          </Link>

          <Link href="/ghost-click-test" onClick={() => trackToolAccess("ghost-click-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <MousePointerClick className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Ghost Click Test</h3>
              </div>
              <p className="text-sm text-gray-400">Find out if your mouse clicks on its own when nobody is touching it.</p>
            </Card>
          </Link>

          <Link href="/mouse-latency-test" onClick={() => trackToolAccess("mouse-latency-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Timer className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Mouse Latency Test</h3>
              </div>
              <p className="text-sm text-gray-400">Measure the delay between your click and the response on screen.</p>
            </Card>
          </Link>

          <Link href="/angle-snapping-test" onClick={() => trackToolAccess("angle-snapping-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Ruler className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">Angle Snapping Test</h3>
              </div>
              <p className="text-sm text-gray-400">Draw a few lines and check if your mouse is straightening them.</p>
            </Card>
          </Link>

          <Link href="/1-second-cps-test" onClick={() => trackToolAccess("1-second-cps-test")}>
            <Card className="p-6 bg-[#12121a] border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:glow-cyan group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:border-cyan-500/50 transition-colors">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-cyan-400 font-mono">1 Second CPS Test</h3>
              </div>
              <p className="text-sm text-gray-400">See how many clicks you can fit into a single second.</p>
            </Card>
          </Link>

          <Link href="/pro-tools" onClick={() => trackToolAccess("pro-tools")}>
            <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-purple-500/50 hover:border-purple-500 transition-all glow-purple group cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-500/20 rounded-lg border border-purple-500/50 group-hover:border-purple-500/70 transition-colors">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-purple-400 font-mono">Pro Tools</h3>
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50 font-mono text-xs">FREE</Badge>
              </div>
              <p className="text-sm text-gray-400">Click precision, cursor speed and time between clicks, plus a reaction test.</p>
            </Card>
          </Link>
        </div>
      </div>

      {/* CTA Section */}
      <Card className="p-8 text-center bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-2 border-cyan-500/50 glow-cyan">
        <h2 className="text-2xl mb-3 text-cyan-400">Ready to start?</h2>
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">All tools are ready to use. You don't need to register or download anything. Just select a tool above and start testing.</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <div className="flex items-center gap-2 text-sm text-gray-400 font-mono">
            <ArrowRight className="w-4 h-4 text-cyan-400" />
            <span>Select a tool above to get started</span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-cyan-500/20">
          <p className="text-xs text-gray-500 font-mono">NO_REGISTRATION • NO_DOWNLOADS • MADE_FOR_GAMERS</p>
        </div>
      </Card>

      {/* Who Is This For */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 bg-[#12121a] border-cyan-500/30 text-center">
          <div className="w-12 h-12 bg-cyan-500/10 rounded-lg border border-cyan-500/30 flex items-center justify-center mx-auto mb-4">
            <Gauge className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="text-cyan-400 font-mono mb-2">Competitive Gamers</h3>
          <p className="text-sm text-gray-400">Optimize your setup and ensure your hardware doesn't limit you in crucial matches.</p>
        </Card>

        <Card className="p-6 bg-[#12121a] border-cyan-500/30 text-center">
          <div className="w-12 h-12 bg-purple-500/10 rounded-lg border border-purple-500/30 flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-purple-400 font-mono mb-2">Tech Enthusiasts</h3>
          <p className="text-sm text-gray-400">Analyze and compare the real performance of different mice before your next purchase.</p>
        </Card>

        <Card className="p-6 bg-[#12121a] border-cyan-500/30 text-center">
          <div className="w-12 h-12 bg-green-500/10 rounded-lg border border-green-500/30 flex items-center justify-center mx-auto mb-4">
            <Activity className="w-6 h-6 text-green-400" />
          </div>
          <h3 className="text-green-400 font-mono mb-2">Hardware Reviewers</h3>
          <p className="text-sm text-gray-400">Professional tools to create detailed reviews with objective and measurable data.</p>
        </Card>
      </div>

      <AdUnit placement="content" />

      <FaqSection
        faqs={[
          {
            question: "How do I test my mouse online?",
            answer: "Start with the Click Visualizer to check that every button responds, then run the Double Click Test and the Scroll Test. Everything works in the browser, with nothing to install.",
          },
          {
            question: "How do I know if my mouse is failing?",
            answer: "The usual signs are single clicks that register twice, a wheel that jumps in the wrong direction and a cursor that shakes or skips. Each one has its own test here.",
          },
          { question: "Is TestYourMouse free to use?", answer: "Yes, all the tools are free and require no registration." },
          {
            question: "What is a CPS test?",
            answer: "CPS stands for clicks per second. The test counts how many times you click in a set time and divides it by the seconds. Most people reach 6 to 7 CPS with normal clicking.",
          },
        ]}
      />
    </div>
  );
}
