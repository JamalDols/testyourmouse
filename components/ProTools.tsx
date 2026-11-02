"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ReactionTimeTest } from "./pro/ReactionTimeTest";
import { PixelPerfectTest } from "./pro/PixelPerfectTest";
import { SensorAnalysis } from "./pro/SensorAnalysis";
import { ResponseTimeGraph } from "./pro/ResponseTimeGraph";
import { toast } from "sonner";

export function ProTools() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const donationSuccess = searchParams.get("donation_success");
    const donationCanceled = searchParams.get("donation_canceled");

    if (donationSuccess === "true") {
      toast.success("☕ Thank you for the coffee!", {
        description: "Your support means the world to us.",
        duration: 5000,
      });
      window.history.replaceState({}, "", "/pro-tools");
    } else if (donationCanceled === "true") {
      toast.info("Donation Canceled", {
        description: "Maybe next time! Thanks for considering it.",
        duration: 4000,
      });
      window.history.replaceState({}, "", "/pro-tools");
    }
  }, [searchParams]);

  return (
    <div className="max-w-6xl mx-auto">
        <Tabs defaultValue="reaction-time" className="w-full">
          <TabsList className="w-full justify-start mb-8 bg-[#12121a] border border-cyan-500/20 p-1 flex-wrap h-auto">
            <TabsTrigger
              value="reaction-time"
              className="flex-1 min-w-[140px] data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/50 text-gray-400 hover:text-cyan-300 transition-colors"
            >
              [REACTION]
            </TabsTrigger>
            <TabsTrigger
              value="pixel-perfect"
              className="flex-1 min-w-[140px] data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/50 text-gray-400 hover:text-cyan-300 transition-colors"
            >
              [PRECISION]
            </TabsTrigger>
            <TabsTrigger
              value="sensor-analysis"
              className="flex-1 min-w-[140px] data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/50 text-gray-400 hover:text-cyan-300 transition-colors"
            >
              [SENSOR]
            </TabsTrigger>
            <TabsTrigger
              value="response-graph"
              className="flex-1 min-w-[140px] data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/50 text-gray-400 hover:text-cyan-300 transition-colors"
            >
              [LATENCY]
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reaction-time">
            <ReactionTimeTest />
          </TabsContent>

          <TabsContent value="pixel-perfect">
            <PixelPerfectTest />
          </TabsContent>

          <TabsContent value="sensor-analysis">
            <SensorAnalysis />
          </TabsContent>

          <TabsContent value="response-graph">
            <ResponseTimeGraph />
          </TabsContent>
        </Tabs>
    </div>
  );
}
