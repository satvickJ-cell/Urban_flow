"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Camera, 
  Cpu, 
  BarChart4, 
  Workflow, 
  TrafficCone,
  ChevronDown
} from "lucide-react";

interface PipelineStep {
  number: string;
  title: string;
  shortDesc: string;
  details: string;
  icon: React.ComponentType<{ className?: string }>;
  techSpec: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    number: "01",
    title: "Data Collection",
    shortDesc: "Cameras, induction loops, and IRT transponders.",
    details: "High-resolution IP cameras stream 1080p footage at 30fps from intersections. Dual induction loops measure speed, while IRT transponders capture emergency vehicle beacons.",
    icon: Camera,
    techSpec: "IP67 Cameras • Sub-10ms Ping • RFID Triggers"
  },
  {
    number: "02",
    title: "Preprocessing",
    shortDesc: "Denoising filters and frame optimization.",
    details: "Real-time stream pre-processing removes ambient glare, normalizes fog/heavy rain visual blocks, and isolates background frames to ensure crisp object recognition.",
    icon: Cpu,
    techSpec: "OpenCV Filters • H.265 Decoding • Auto-Exposure"
  },
  {
    number: "03",
    title: "Traffic Analysis",
    shortDesc: "Density detection using YOLOv8 models.",
    details: "Custom YOLOv8 models classify vehicles (cars, trucks, buses, motorcycles) and calculate a real-time lane density ratio, tracking spatial congestion indicators.",
    icon: BarChart4,
    techSpec: "YOLOv8 Weights • 98.4% Accuracy • Object Tagging"
  },
  {
    number: "04",
    title: "Precision Modeling",
    shortDesc: "LSTM forecasting of signal clear times.",
    details: "Recurrent neural networks (LSTM) simulate queue dissipation and estimate total lane discharge times, outputting optimization weights for the junction.",
    icon: Workflow,
    techSpec: "LSTM Architecture • PyTorch Core • Real-time Prediction"
  },
  {
    number: "05",
    title: "Signal Control",
    shortDesc: "Dynamic hardware override triggers.",
    details: "Sends encrypted binary trigger signals directly to the micro-controller relays at the intersection, initiating optimal phase timing and emergency bypass routing.",
    icon: TrafficCone,
    techSpec: "GPIO Relays • AES-128 Encryption • Solid State Relays"
  }
];

export const InteractivePipeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* Interactive horizontal journey track */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {PIPELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isActive = activeStep === idx;
          return (
            <div key={step.number} className="relative">
              {/* Connector lines (hidden on mobile) */}
              {idx < PIPELINE_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-[26px] left-[calc(50%+20px)] right-[calc(-50%+20px)] h-[2px] bg-gradient-to-r from-primary/30 to-primary/10 z-0" />
              )}

              <button
                onClick={() => setActiveStep(idx)}
                className={`w-full relative z-10 flex flex-col items-center text-center p-4 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#200A10] border-primary/60 shadow-[0_0_12px_rgba(225,29,72,0.15)]"
                    : "bg-[#120A0C] border-primary/5 hover:border-primary/20"
                }`}
              >
                <div 
                  className={`w-12 h-12 rounded-lg flex items-center justify-center border transition-all mb-3 ${
                    isActive 
                      ? "bg-primary border-transparent text-white shadow-[0_0_10px_#E11D48]" 
                      : "bg-[#181113] border-primary/20 text-secondary"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <span className="text-[10px] font-mono text-zinc-500 font-bold mb-1 tracking-widest">
                  STEP {step.number}
                </span>
                <h4 className="font-display font-bold text-xs text-white mb-1.5 tracking-tight">
                  {step.title}
                </h4>
                <p className="text-zinc-400 text-[10px] leading-relaxed font-sans max-w-[150px]">
                  {step.shortDesc}
                </p>

                <div className="mt-3 md:hidden">
                  <ChevronDown className={`w-4 h-4 text-primary transition-transform ${isActive ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {/* Mobile details drawer (nested inside loop for mobile stack layout) */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="md:hidden overflow-hidden mt-2"
                  >
                    <div className="bg-[#181113] border border-primary/30 rounded-lg p-3 text-left">
                      <p className="text-[11px] text-zinc-300 leading-relaxed font-sans mb-2">
                        {step.details}
                      </p>
                      <div className="border-t border-primary/10 pt-2 flex justify-between items-center text-[9px] font-mono text-primary">
                        <span>TECH SPEC:</span>
                        <span className="font-semibold">{step.techSpec}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Desktop Details Card Display (fades and slides based on activeStep) */}
      <div className="hidden md:block min-h-[120px]">
        <AnimatePresence mode="wait">
          {activeStep !== null && (
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-[#120A0C] border border-primary/20 rounded-xl p-6 relative overflow-hidden"
            >
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                <div className="md:col-span-3 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-primary/20 border border-primary/30 text-primary font-mono text-[9px] font-bold tracking-widest uppercase">
                      Process node: {PIPELINE_STEPS[activeStep].number}
                    </span>
                    <h3 className="font-display font-bold text-sm text-white">
                      {PIPELINE_STEPS[activeStep].title} Technical Breakdown
                    </h3>
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed font-sans">
                    {PIPELINE_STEPS[activeStep].details}
                  </p>
                </div>

                <div className="md:col-span-1 flex flex-col justify-center bg-[#1c0e11] border border-primary/10 p-4 rounded-lg font-mono text-[10px] gap-1.5">
                  <span className="text-zinc-500 uppercase font-semibold">Edge Parameters</span>
                  <div className="text-primary font-semibold leading-relaxed border-t border-primary/5 pt-1">
                    {PIPELINE_STEPS[activeStep].techSpec.split("•").map((spec, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-primary" />
                        <span>{spec.trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
