import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const ParticipationFeeBanner = ({ className }) => {
  return (
    <Card
      className={cn(
        "mx-auto w-11/12 sm:w-4/5 max-w-xl mb-8 text-left relative overflow-hidden rounded-xl border-2 border-[#00ffaa]/50 hover:border-[#00ffaa]/80 bg-gradient-to-br from-[#00040F] via-slate-950 to-[#001e18]/80 shadow-[0_0_25px_rgba(0,255,170,0.25),inset_0_0_20px_rgba(0,255,170,0.06)] backdrop-blur-md transition-all duration-300",
        className
      )}
    >
      {/* Neon glowing top accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#00FFF1] via-[#00ffaa] to-[#00FFF1] shadow-[0_0_12px_#00ffaa]" />

      {/* Background ambient neon glow spheres */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#00ffaa]/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#00FFF1]/15 rounded-full blur-2xl pointer-events-none" />

      <CardContent className="p-4 sm:p-5 relative z-10">
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
          {/* Neon Icon Container */}
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#00ffaa]/10 border border-[#00ffaa]/40 text-[#00ffaa] shadow-[0_0_15px_rgba(0,255,170,0.3)]">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 animate-pulse text-[#00ffaa] drop-shadow-[0_0_8px_#00ffaa]" />
          </div>

          <div className="flex-1 min-w-0">
            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#00ffaa]/15 text-[#00ffaa] border border-[#00ffaa]/40 shadow-[0_0_10px_rgba(0,255,170,0.25)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ffaa] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ffaa] shadow-[0_0_6px_#00ffaa]"></span>
                </span>
                Participation Fees
              </span>
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#00FFF1] bg-cyan-950/60 border border-cyan-400/40 px-2.5 py-0.5 rounded-full shadow-[0_0_8px_rgba(0,255,241,0.2)]">
                Soon to be updated
              </span>
            </div>

            {/* Title with Neon Text Glow */}
            <h3
              className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-white"
              style={{
                textShadow:
                  "0 0 8px rgba(0, 255, 170, 0.7), 0 0 20px rgba(0, 255, 170, 0.35)",
              }}
            >
              Pricing Will Soon Be Updated
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
              The participation fee structure and event categories for TechFusion&apos;26 are currently being revised. Updated pricing and registration details will be published here soon.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ParticipationFeeBanner;
export { ParticipationFeeBanner };
