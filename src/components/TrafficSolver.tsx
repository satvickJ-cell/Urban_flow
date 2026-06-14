"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TRAFFIC_SCENARIOS, TrafficScenario } from "@/data/scenarios";
import { TrafficVisualizer } from "./TrafficVisualizer";
import { 
  Play, 
  RotateCcw, 
  Cpu, 
  Terminal, 
  CheckCircle2, 
  ShieldAlert,
  Flame,
  Activity
} from "lucide-react";

export const TrafficSolver: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<TrafficScenario>(TRAFFIC_SCENARIOS[0]);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisCompleted, setAnalysisCompleted] = useState<boolean>(false);
  const [activeSignal, setActiveSignal] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState<number>(0);

  const mockLogs = [
    "Initializing Computer Vision Core [v5.0.0]...",
    "Scanning video feed frames for Lane A (Northbound)...",
    "Scanning video feed frames for Lane B (Eastbound)...",
    "Scanning video feed frames for Lane C (Southbound)...",
    "Scanning video feed frames for Lane D (Westbound)...",
    "Running YOLOv8 spatial queue regressions...",
    `Lane A density: ${selectedScenario.laneADensity}% | Lane B density: ${selectedScenario.laneBDensity}%`,
    `Lane C density: ${selectedScenario.laneCDensity}% | Lane D density: ${selectedScenario.laneDDensity}%`,
    "Checking RFID transponder emergency beacons...",
    selectedScenario.hasEmergencyVehicle 
      ? `🚨 EMERGENCY RESPO_SIGNAL DETECTED on Lane ${selectedScenario.emergencyLane}`
      : "No active emergency responders flagged in queues.",
    "Applying signal control priority overrides...",
    "Optimal signal phase computed successfully!"
  ];

  // Reset solver states when scenario changes
  const handleScenarioSelect = (scenario: TrafficScenario) => {
    if (isAnalyzing) return;
    setSelectedScenario(scenario);
    setAnalysisCompleted(false);
    setActiveSignal(null);
    setLogs([]);
    setLogIndex(0);
  };

  // Run the AI solver simulation
  const handleAnalyze = () => {
    if (isAnalyzing) return;
    
    setIsAnalyzing(true);
    setAnalysisCompleted(false);
    setActiveSignal(null);
    setLogs([]);
    setLogIndex(0);
  };

  // Log sequence animation during analysis
  useEffect(() => {
    if (!isAnalyzing) return;

    if (logIndex < mockLogs.length) {
      const timeout = setTimeout(() => {
        setLogs(prev => [...prev, mockLogs[logIndex]]);
        setLogIndex(prev => prev + 1);
      }, 180); // Trigger log lines progressively
      return () => clearTimeout(timeout);
    } else {
      // Calculate final decision
      const solverDecisionTimeout = setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisCompleted(true);
        
        if (selectedScenario.hasEmergencyVehicle && selectedScenario.emergencyLane) {
          setActiveSignal(selectedScenario.emergencyLane);
        } else {
          // Find max density among A, B, C, D
          const densities = {
            A: selectedScenario.laneADensity,
            B: selectedScenario.laneBDensity,
            C: selectedScenario.laneCDensity,
            D: selectedScenario.laneDDensity,
          };
          let maxLane: 'A' | 'B' | 'C' | 'D' = 'A';
          let maxVal = densities.A;
          
          if (densities.B > maxVal) { maxLane = 'B'; maxVal = densities.B; }
          if (densities.C > maxVal) { maxLane = 'C'; maxVal = densities.C; }
          if (densities.D > maxVal) { maxLane = 'D'; maxVal = densities.D; }
          
          setActiveSignal(maxLane);
        }
      }, 300);
      return () => clearTimeout(solverDecisionTimeout);
    }
  }, [isAnalyzing, logIndex, selectedScenario]);

  // Rationale explanations
  const getWinningAxisName = (lane: 'A' | 'B' | 'C' | 'D') => {
    switch (lane) {
      case 'A': return "Lane A (Northbound)";
      case 'B': return "Lane B (Eastbound)";
      case 'C': return "Lane C (Southbound)";
      case 'D': return "Lane D (Westbound)";
    }
  };

  const getDensityVal = (lane: 'A' | 'B' | 'C' | 'D') => {
    switch (lane) {
      case 'A': return selectedScenario.laneADensity;
      case 'B': return selectedScenario.laneBDensity;
      case 'C': return selectedScenario.laneCDensity;
      case 'D': return selectedScenario.laneDDensity;
    }
  };

  const reasonText = selectedScenario.hasEmergencyVehicle && selectedScenario.emergencyLane
    ? `Emergency vehicle override active. The detected ${selectedScenario.emergencyVehicleType || 'Emergency Vehicle'} approaching on ${getWinningAxisName(selectedScenario.emergencyLane)} is granted immediate bypass to ensure public safety.`
    : activeSignal 
    ? `${getWinningAxisName(activeSignal)} holds the highest traffic backlog score (${getDensityVal(activeSignal)}%). Phase green light is granted to dissipate queues and equalize intersection throughput.`
    : "";

  return (
    <div className="flex flex-col gap-8 w-full mx-auto">
      {/* 1. TOP: Sprawling Scenario Selection panel */}
      <div className="flex flex-col gap-3 w-full">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase font-mono tracking-widest text-primary/80">Active Control Panel</span>
          <h3 className="text-xl md:text-2xl font-bold text-zinc-100 mb-6 font-display tracking-tight">Select Traffic Scenario</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full">
          {TRAFFIC_SCENARIOS.map((scenario) => {
            const isSelected = selectedScenario.id === scenario.id;
            return (
              <motion.button
                key={scenario.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleScenarioSelect(scenario)}
                disabled={isAnalyzing}
                className={`relative text-left p-5 rounded-2xl border flex flex-col justify-between min-h-[240px] transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#25181b] border-primary/60 shadow-[0_0_25px_rgba(239,68,68,0.3)] shadow-[0_0_15px_rgba(239,68,68,0.15)] hover:shadow-[0_0_25px_rgba(239,68,68,0.35)]"
                    : "bg-[#120A0C] hover:bg-zinc-800/40 border-primary/10 hover:border-zinc-500 hover:shadow-[0_0_20px_rgba(63,63,70,0.4)]"
                } ${isAnalyzing ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-1 gap-1">
                    <span className="font-display font-bold text-sm text-white line-clamp-2">{scenario.title.replace("Scenario ", "")}</span>
                    {scenario.hasEmergencyVehicle && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-400 text-[7px] font-bold border border-rose-500/40 uppercase tracking-widest animate-pulse flex items-center gap-0.5 shrink-0">
                        <Flame className="w-2.5 h-2.5 text-rose-400 animate-bounce" />
                        Priority
                      </span>
                    )}
                  </div>
                  <p className="text-zinc-400 text-[11px] leading-relaxed font-sans mt-2 line-clamp-4">
                    {scenario.description}
                  </p>
                </div>

                <div className="flex flex-col gap-1 text-[10px] font-mono border-t border-primary/10 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">
                      A (NB): <strong className={scenario.laneADensity > 70 ? "text-rose-400" : "text-emerald-400"}>{scenario.laneADensity}%</strong>
                    </span>
                    <span className="text-zinc-500">
                      B (EB): <strong className={scenario.laneBDensity > 70 ? "text-rose-400" : "text-emerald-400"}>{scenario.laneBDensity}%</strong>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">
                      C (SB): <strong className={scenario.laneCDensity > 70 ? "text-rose-400" : "text-emerald-400"}>{scenario.laneCDensity}%</strong>
                    </span>
                    <span className="text-zinc-500">
                      D (WB): <strong className={scenario.laneDDensity > 70 ? "text-rose-400" : "text-emerald-400"}>{scenario.laneDDensity}%</strong>
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 2. CENTER: Centered visualizer box */}
      <div className="w-full flex justify-center items-center py-4 bg-[#050203]/40 border border-primary/10 rounded-3xl p-6 shadow-inner">
        <TrafficVisualizer
          laneADensity={selectedScenario.laneADensity}
          laneBDensity={selectedScenario.laneBDensity}
          laneCDensity={selectedScenario.laneCDensity}
          laneDDensity={selectedScenario.laneDDensity}
          hasEmergencyVehicle={selectedScenario.hasEmergencyVehicle}
          emergencyLane={selectedScenario.emergencyLane}
          emergencyVehicleType={selectedScenario.emergencyVehicleType}
          isAnalyzing={isAnalyzing}
          activeSignal={activeSignal}
        />
      </div>

      {/* 3. BOTTOM: Actions, Terminal logs, Results */}
      <div className="flex flex-col gap-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch w-full">
          {/* Action triggers */}
          <div className="md:col-span-4 flex flex-col justify-center gap-3">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || analysisCompleted}
              className={`w-full py-4 px-6 rounded-xl font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all border ${
                isAnalyzing
                  ? "bg-amber-950/40 text-amber-400 border-amber-500/20 cursor-not-allowed animate-pulse"
                  : analysisCompleted
                  ? "bg-emerald-950/20 text-emerald-400 border-emerald-500/40 cursor-default"
                  : "bg-primary text-white border-transparent shadow-[0_0_15px_rgba(225,29,72,0.4)] hover:shadow-[0_0_25px_rgba(225,29,72,0.6)] active:scale-[0.98]"
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Cpu className="w-4 h-4 animate-spin text-amber-400" />
                  Analyzing Feed
                </>
              ) : analysisCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Signal Resolved
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current text-white" />
                  Solve Signal
                </>
              )}
            </button>

            {analysisCompleted && (
              <button
                onClick={() => {
                  setAnalysisCompleted(false);
                  setActiveSignal(null);
                  setLogs([]);
                  setLogIndex(0);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-transparent border border-primary/20 hover:border-primary/50 text-secondary hover:text-white text-xs font-mono tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Simulator
              </button>
            )}
          </div>

          {/* Logs terminal */}
          <div className="md:col-span-8 flex flex-col bg-[#050203] border border-primary/10 rounded-xl p-4 min-h-[140px] max-h-[160px] overflow-y-auto">
            <div className="flex items-center gap-1.5 border-b border-primary/10 pb-2 mb-2 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              <span>AI Engine Decision Logs</span>
            </div>
            
            <div className="flex flex-col gap-1 font-mono text-[9.5px] leading-relaxed text-zinc-400">
              {logs.length === 0 && !isAnalyzing && (
                <span className="text-zinc-600 italic animate-pulse">Console idle. Select scenario and execute Solve Signal.</span>
              )}
              {logs.map((log, idx) => (
                <motion.div
                  key={`log-${idx}`}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    log.startsWith("🚨") 
                      ? "text-rose-400 font-bold" 
                      : log.startsWith("Decision") || log.startsWith("Optimal")
                      ? "text-emerald-400 font-bold"
                      : "text-zinc-400"
                  }
                >
                  &gt; {log}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <AnimatePresence>
          {analysisCompleted && activeSignal && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="bg-[#120A0C] border-2 border-emerald-500/30 rounded-xl p-5 shadow-[0_0_20px_rgba(34,197,94,0.08)] relative overflow-hidden w-full"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-emerald-500/10 blur-xl" />

              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 border-b border-emerald-500/10 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_#22c55e] animate-ping" />
                  <span className="font-mono text-xs uppercase tracking-widest text-emerald-400 font-bold font-bold">Decision Resolved</span>
                </div>
                <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-zinc-700" />
                <span className="text-[11px] font-mono text-zinc-500 font-medium font-bold">OPTIMAL THROUGHPUT REACHED</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                <div className="md:col-span-1 flex flex-col items-center bg-[#181113] border border-emerald-500/20 py-4 px-3 rounded-lg text-center gap-1">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Active Axis Flow</span>
                  <span className="text-xl font-display font-extrabold text-emerald-400 tracking-tight glow-green">
                    {getWinningAxisName(activeSignal).toUpperCase()}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 text-[8px] font-mono border border-emerald-500/30 font-bold uppercase mt-1">
                    GO (GREEN)
                  </span>
                </div>

                <div className="md:col-span-3 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 text-xs font-display font-bold text-white mb-2">
                    {selectedScenario.hasEmergencyVehicle ? (
                      <>
                        <ShieldAlert className="w-4 h-4 text-rose-400" />
                        <span>Emergency Vehicle Override Active</span>
                      </>
                    ) : (
                      <>
                        <Activity className="w-4 h-4 text-emerald-400" />
                        <span>Congestion Density Cleared</span>
                      </>
                    )}
                  </div>
                  <p className="text-zinc-400 text-[12px] leading-relaxed font-sans">
                    {reasonText}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
