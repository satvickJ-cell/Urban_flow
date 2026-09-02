"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, 
  Terminal, 
  Target, 
  Code2, 
  BrainCircuit, 
  Cpu, 
  Camera 
} from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  focus: string;
  bio: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Arya",
    role: "Lead Architect / CV Engineer",
    focus: "Real-time Object Detection",
    bio: "Engineered the core YOLOv8 pipeline mapping multiple camera streams at sub-15ms inference latency.",
    icon: Camera,
    accent: "text-rose-400"
  },
  {
    name: "Satvick Sitharam",
    role: "Embedded Systems Engineer",
    focus: "Smart Relay Telemetry",
    bio: "Designed GPIO microcontroller interfaces translating solver decisions directly into solid-state hardware relays.",
    icon: Cpu,
    accent: "text-blue-400"
  },
  {
    name: "Tanushree",
    role: "ML Research Scientist",
    focus: "Temporal LSTM Forecasting",
    bio: "Optimized LSTM time-series nets to forecast traffic density patterns and prevent potential gridlock loops.",
    icon: BrainCircuit,
    accent: "text-purple-400"
  },
  {
    name: "Ganith",
    role: "Full Stack Engineer",
    focus: "Interactive Dashboard & APIs",
    bio: "Developed WebSockets connections and telemetry panels delivering instant signal telemetry logs to user interfaces.",
    icon: Code2,
    accent: "text-emerald-400"
  },
  {
    name: "Shriya",
    role: "Product Strategy & Auditor",
    focus: "Social & Cost Feasibility",
    bio: "Authored carbon emission abatement models and detailed hardware procurement estimates for city deployments.",
    icon: Target,
    accent: "text-amber-400"
  }
];

export const BentoTeam: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {TEAM_MEMBERS.map((member, idx) => {
        const Icon = member.icon;
        const isExpanded = expandedIndex === idx;

        return (
          <div
            key={member.name}
            className={`bg-zinc-950/60 border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_15px_rgba(63,63,70,0.15)] ${
              isExpanded 
                ? "border-primary/40 shadow-[0_0_20px_rgba(225,29,72,0.08)] bg-zinc-950/85" 
                : "border-zinc-800/80 hover:border-zinc-700"
            }`}
          >
            {/* Header Bar */}
            <div
              onClick={() => toggleExpand(idx)}
              className="min-h-[70px] flex items-center justify-between px-6 py-4 cursor-pointer select-none"
            >
              {/* Left Column: ID & Name */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-primary opacity-60" />
                  <span className="text-[10px] font-mono text-zinc-500 tracking-wider">MEMBER_0{idx + 1}</span>
                </div>
                <h4 className="font-display font-bold text-base text-white tracking-tight ml-2">
                  {member.name}
                </h4>
              </div>

              {/* Center/Right: Role Designation */}
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-[11px] font-mono text-rose-500/80 tracking-wide uppercase">
                  {member.role}
                </span>
              </div>

              {/* Far Right: Status Glow, Icon, and Chevron */}
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isExpanded 
                    ? "bg-primary shadow-[0_0_8px_#E11D48]" 
                    : "bg-zinc-700"
                }`} />
                <div className={`p-1.5 rounded-lg bg-[#181113] border border-primary/10 ${member.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${
                  isExpanded ? "rotate-180 text-primary" : ""
                }`} />
              </div>
            </div>

            {/* Expandable Drawer Body */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-4 border-t border-zinc-800/40 grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-950/30">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                        Technical Focus
                      </span>
                      <p className="text-zinc-200 text-sm font-semibold flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        {member.focus}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                        System Contribution & Work
                      </span>
                      <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-sans">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
