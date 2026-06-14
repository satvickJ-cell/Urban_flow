"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  AlertTriangle, 
  Hourglass, 
  Coins, 
  Activity,
  Zap,
  Leaf,
  DollarSign,
  Heart,
  ChevronDown,
  Terminal,
  ShieldAlert,
  ArrowDown
} from "lucide-react";
import { TrafficSolver } from "@/components/TrafficSolver";
import { InteractivePipeline } from "@/components/InteractivePipeline";
import { BentoTeam } from "@/components/BentoTeam";
import { PixelRocketHero } from "@/components/ui/pixel-rocket-voyager";

// Fade in animations for sections
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
} as const;

const problemCards = [
  {
    icon: Hourglass,
    metric: "74 Hrs / Yr",
    title: "Commuter Gridlock",
    desc: "Hours wasted annually by the average commuter stuck in static, un-optimized signal queues.",
    color: "text-rose-400",
    border: "border-rose-500/20"
  },
  {
    icon: ShieldAlert,
    metric: "4.2 Mins",
    title: "Critical Transit Delays",
    desc: "Average delay forced onto emergency response teams due to red light queues without smart bypass.",
    color: "text-amber-400",
    border: "border-amber-500/20"
  },
  {
    icon: Coins,
    metric: "₹12K Crores",
    title: "Fuel & Productivity Loss",
    desc: "Enormous economic drain across urban hubs from idling logistics fleets and passenger vehicles.",
    color: "text-blue-400",
    border: "border-blue-500/20"
  },
  {
    icon: AlertTriangle,
    metric: "28% Carbon Spike",
    title: "Local Tailpipe Pollution",
    desc: "Continuous stop-and-go driving at unmanaged intersections spikes local greenhouse gas emissions.",
    color: "text-purple-400",
    border: "border-purple-500/20"
  }
];

const feasibilityCards = [
  {
    icon: Zap,
    badge: "Technical Feasibility",
    title: "YOLOv8 & LSTM Stack",
    desc: "Combines OpenCV stream frame extractors with custom-trained YOLOv8 object models. Deploys onto NVIDIA Jetson edge computers mounted inside signal cabinets.",
    accent: "text-blue-400 bg-blue-950/20 border-blue-500/30"
  },
  {
    icon: DollarSign,
    badge: "Low Cost Budget",
    title: "₹50K - ₹2L Per Junction",
    desc: "Operates with existing municipal CCTV cameras, adding only localized CPU processing nodes and control relays, avoiding costly infrastructure overhaul.",
    accent: "text-amber-400 bg-amber-950/20 border-amber-500/30"
  },
  {
    icon: Heart,
    badge: "Social Payoff",
    title: "First Responder Clearance",
    desc: "Saves critical seconds for ambulances and fire engines. Leverages automated RFID overrides to prioritize emergencies, reducing urban transit casualties.",
    accent: "text-rose-400 bg-rose-950/20 border-rose-500/30"
  },
  {
    icon: Leaf,
    badge: "Eco-Impact",
    title: "20% Emissions Abatement",
    desc: "Optimized queue clearing reduces idle patterns. Smoother vehicle speeds minimize fuel waste, directly cutting down urban air quality degradation.",
    accent: "text-emerald-400 bg-emerald-950/20 border-emerald-500/30"
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#070405] cyber-bg relative overflow-x-hidden">
      {/* Global scanning visual overlay */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      {/* Decorative vertical lines */}
      <div className="hidden lg:block absolute left-10 top-0 bottom-0 w-[1px] bg-primary/5 pointer-events-none" />
      <div className="hidden lg:block absolute right-10 top-0 bottom-0 w-[1px] bg-primary/5 pointer-events-none" />

      {/* Interactive Space Rocket Hero Header */}
      <PixelRocketHero />

      {/* 2. THE PROBLEM & IMPACT SECTION */}
      <section id="problem" className="relative z-10 py-24 px-6 border-t border-primary/10 bg-[#0c0608]/40">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
            className="flex flex-col gap-2 mb-12"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-primary tracking-widest uppercase">
              <Terminal className="w-4 h-4 text-primary" />
              <span>ISSUE_ANALYSIS_REPORTS</span>
            </div>
            <h2 
              style={{ fontFamily: "'Press Start 2P', system-ui" }}
              className="text-base md:text-lg font-bold text-white tracking-tight leading-relaxed uppercase"
            >
              The Cost of Gridlock
            </h2>
            <p className="max-w-2xl text-zinc-400 text-[10px] md:text-xs leading-relaxed font-sans mt-2">
              Modern metropolitan junctions still operate on fixed-timer schedules designed decades ago. This static flow creates massive bottlenecks, delays responders, and pollutes city air.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {problemCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`bg-[#120A0C] border-2 border-zinc-800 rounded-none p-6 flex flex-col justify-between relative shadow-[4px_4px_0px_#000000] hover:shadow-[2px_2px_0px_#000000] transition-all hover:translate-x-0.5 hover:translate-y-0.5`}
                >
                  <div className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-none bg-[#181113] border border-primary/20 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${card.color}`} />
                    </div>
                    <div className="flex flex-col">
                      <span className={`text-xl md:text-2xl font-black ${card.color} tracking-tight`} style={{ fontFamily: "'Press Start 2P', system-ui" }}>
                        {card.metric}
                      </span>
                      <h3 className="font-bold text-xs text-white tracking-tight mt-2" style={{ fontFamily: "'Press Start 2P', system-ui" }}>
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-[11px] leading-relaxed font-sans mt-4">
                    {card.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. THE TRAFFIC SOLVER DASHBOARD (Core Feature) */}
      <section id="solver" className="relative z-10 py-24 px-6 border-t border-primary/10">
        <div className="w-full max-w-[95vw] mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
            className="flex flex-col gap-2 mb-12"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-primary tracking-widest uppercase">
              <Terminal className="w-4 h-4 text-primary" />
              <span>LIVE_DECISION_SIMULATOR</span>
            </div>
            <h2 
              style={{ fontFamily: "'Press Start 2P', system-ui" }}
              className="text-lg md:text-xl font-bold tracking-tight mb-4 text-white uppercase"
            >
              Traffic Solver Dashboard
            </h2>
            <p className="max-w-2xl text-zinc-400 text-xs md:text-sm leading-relaxed font-sans mt-2">
              Select predefined scenarios, initiate computer vision analysis, and watch the system resolve priority overrides.
            </p>
          </motion.div>

          <TrafficSolver />
        </div>
      </section>

      {/* 4. "HOW IT WORKS" PIPELINE */}
      <section id="pipeline" className="relative z-10 py-24 px-6 border-t border-primary/10 bg-[#0c0608]/40">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
            className="flex flex-col gap-2 mb-12"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-primary tracking-widest uppercase">
              <Terminal className="w-4 h-4 text-primary" />
              <span>SYSTEM_DATA_FLOW</span>
            </div>
            <h2 
              style={{ fontFamily: "'Press Start 2P', system-ui" }}
              className="text-base md:text-lg font-bold text-white tracking-tight leading-relaxed uppercase"
            >
              How It Works: Decision Pipeline
            </h2>
            <p className="max-w-2xl text-zinc-400 text-xs md:text-sm leading-relaxed font-sans mt-2">
              Explore the five distinct algorithmic nodes that capture video streams, preprocess image frames, compute lane densities, and trigger electrical signal overrides.
            </p>
          </motion.div>

          <InteractivePipeline />
        </div>
      </section>

      {/* 5. FEASIBILITY & IMPACT SECTION */}
      <section id="feasibility" className="relative z-10 py-24 px-6 border-t border-primary/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
            className="flex flex-col gap-2 mb-12"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-primary tracking-widest uppercase">
              <Terminal className="w-4 h-4 text-primary" />
              <span>IMPACT_FEASIBILITY_AUDIT</span>
            </div>
            <h2 
              style={{ fontFamily: "'Press Start 2P', system-ui" }}
              className="text-base md:text-lg font-bold text-white tracking-tight leading-relaxed uppercase"
            >
              Feasibility & Payoffs
            </h2>
            <p className="max-w-2xl text-zinc-400 text-xs md:text-sm leading-relaxed font-sans mt-2">
              Deploying computer-vision solutions demands robust technical scaffolding, sensible procurement costs, and measurable environmental payoffs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {feasibilityCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.badge}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`border-2 border-zinc-800 rounded-none p-6 flex flex-col justify-between relative group shadow-[4px_4px_0px_#000000] hover:shadow-[2px_2px_0px_#000000] transition-all hover:translate-x-0.5 hover:translate-y-0.5 ${card.accent}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-none bg-[#181113] border border-primary/10 flex items-center justify-center mt-1">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">
                        {card.badge}
                      </span>
                      <h3 className="font-bold text-sm text-white tracking-tight" style={{ fontFamily: "'Press Start 2P', system-ui" }}>
                        {card.title}
                      </h3>
                      <p className="text-zinc-400 text-xs leading-relaxed font-sans mt-1">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TEAM SECTION */}
      <section id="team" className="relative z-10 py-24 px-6 border-t border-primary/10 bg-[#0c0608]/40">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
            className="flex flex-col gap-2 mb-12"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-primary tracking-widest uppercase">
              <Terminal className="w-4 h-4 text-primary" />
              <span>PROJECT_TEAM_DIRECTORY</span>
            </div>
            <h2 
              style={{ fontFamily: "'Press Start 2P', system-ui" }}
              className="text-base md:text-lg font-bold text-white tracking-tight leading-relaxed uppercase"
            >
              Team Urban Flow
            </h2>
            <p className="max-w-2xl text-zinc-400 text-xs md:text-sm leading-relaxed font-sans mt-2">
              Meet the frontend architects, machine learning engineers, and product designers behind the signal control framework.
            </p>
          </motion.div>

          <BentoTeam />
        </div>
      </section>

      {/* Global HUD Footer */}
      <footer className="relative z-10 border-t border-primary/10 bg-[#050203] py-8 text-center text-zinc-600 font-mono text-[10px] tracking-widest flex flex-col gap-2 select-none">
        <div>URBAN_FLOW // SMART CITY TRAFFIC SOLVER DESIGN</div>
        <div className="opacity-60 text-[9px]">PROJECT101 CORE INTERFACES • PROTOTYPE STAGE // 2026</div>
      </footer>
    </div>
  );
}
