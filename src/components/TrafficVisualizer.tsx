"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Video } from "lucide-react";

// --- 16-BIT RPG ENVIRONMENT DECORATION PIECES ---

const RetroPineTree: React.FC = () => (
  <div className="relative w-[36px] h-[48px] select-none [image-rendering:pixelated] flex flex-col items-center flex-shrink-0 drop-shadow-[0_4px_3px_rgba(0,0,0,0.4)]">
    {/* Layer 1 (Top crown) */}
    <div className="w-[16px] h-[12px] bg-[#81c784] border-x-2 border-t-2 border-[#1b5e20] rounded-t-sm" />
    {/* Layer 2 (Upper middle) */}
    <div className="w-[24px] h-[12px] bg-[#66bb6a] border-x-2 border-y border-[#1b5e20] -mt-1" />
    {/* Layer 3 (Lower middle) */}
    <div className="w-[30px] h-[12px] bg-[#4caf50] border-x-2 border-y border-[#124116] -mt-1" />
    {/* Layer 4 (Bottom crown) */}
    <div className="w-[36px] h-[14px] bg-[#2e7d32] border-x-2 border-b-2 border-y border-[#0f3d13] -mt-1 rounded-b-sm" />
    {/* Trunk */}
    <div className="w-[6px] h-[8px] bg-[#795548] border-x border-b border-[#3e2723]" />
  </div>
);

const RetroBush: React.FC = () => (
  <div className="relative w-[20px] h-[16px] select-none [image-rendering:pixelated] flex-shrink-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]">
    {/* Left bump */}
    <div className="absolute left-0 bottom-0 w-[12px] h-[12px] bg-[#2e7d32] border-2 border-[#1b5e20] rounded-full" />
    {/* Right bump */}
    <div className="absolute right-0 bottom-0 w-[12px] h-[12px] bg-[#388e3c] border-2 border-[#1b5e20] rounded-full" />
    {/* Center top bump */}
    <div className="absolute left-[4px] top-0 w-[12px] h-[12px] bg-[#4caf50] border-2 border-[#2e7d32] rounded-full" />
  </div>
);

const TerrainRock: React.FC = () => (
  <div className="w-[22px] h-[18px] bg-zinc-500 border-2 border-zinc-900 rounded-md relative overflow-hidden [image-rendering:pixelated] shadow-sm flex-shrink-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]">
    {/* Highlight/shading */}
    <div className="absolute top-0.5 left-0.5 w-[16px] h-[6px] bg-zinc-400 opacity-60" />
    <div className="absolute bottom-0.5 right-0.5 w-[14px] h-[6px] bg-zinc-600" />
    {/* Jagged shadow */}
    <div className="absolute bottom-0 inset-x-0 h-1 bg-zinc-800" />
  </div>
);

const RooftopAC: React.FC = () => (
  <div className="w-8 h-6 bg-[#b0bec5] border-2 border-[#37474f] rounded shadow-inner flex flex-col justify-around p-0.5 relative [image-rendering:pixelated] select-none">
    <div className="w-full h-0.5 bg-[#78909c]" />
    <div className="flex justify-between px-0.5">
      <div className="w-2.5 h-2.5 rounded-full bg-[#37474f] animate-[spin_1.5s_infinite_linear]" />
      <div className="w-1.5 h-2 bg-[#37474f]" />
    </div>
  </div>
);

const HighDensityBuilding: React.FC<{
  color: string;
  width: number;
  height: number;
  hasVent?: boolean;
  windowColor?: 'blue' | 'green' | 'yellow';
  roofStyle?: 'flat' | 'sloped' | 'spiked';
  windowsRows?: number;
}> = ({ color, width, height, hasVent = false, windowColor = 'blue', roofStyle = 'flat', windowsRows = 1 }) => {
  const winBg = windowColor === 'green' ? '#a7f3d0' : windowColor === 'yellow' ? '#fef08a' : '#80deea';
  const winBorder = windowColor === 'green' ? '#065f46' : windowColor === 'yellow' ? '#854d0e' : '#0097a7';
  const winLine = windowColor === 'green' ? '#047857' : windowColor === 'yellow' ? '#a16207' : '#0097a7';
  const winGlow = windowColor === 'green' ? 'rgba(167,243,208,0.7)' : windowColor === 'yellow' ? 'rgba(254,240,138,0.7)' : 'rgba(128,222,234,0.7)';

  return (
    <div 
      style={{ width: `${width}px`, height: `${height}px` }}
      className="flex flex-col bg-zinc-300 border-2 border-zinc-900 rounded-sm shadow-lg overflow-hidden [image-rendering:pixelated] flex-shrink-0 relative"
    >
      {/* Tiled Roof */}
      {roofStyle === 'sloped' ? (
        <div className="w-full h-[16px] bg-[#37474f] border-b-2 border-zinc-900 relative flex-shrink-0 overflow-hidden">
          <div className="absolute inset-0 flex flex-wrap">
            {Array.from({ length: Math.ceil(width / 6) }).map((_, i) => (
              <div key={i} className="w-[8px] h-3 bg-[#546e7a] border-r border-b border-zinc-900 skew-x-12" />
            ))}
          </div>
        </div>
      ) : roofStyle === 'spiked' ? (
        <div className="w-full h-[16px] bg-[#546e7a] border-b-2 border-zinc-900 flex justify-around items-end flex-shrink-0 relative">
          <div className="absolute top-0 left-1/4 w-0.5 h-2.5 bg-zinc-900" />
          <div className="absolute top-0 right-1/4 w-0.5 h-2.5 bg-zinc-900" />
          {Array.from({ length: Math.ceil(width / 8) }).map((_, i) => (
            <div key={i} className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-[#78909c]" />
          ))}
        </div>
      ) : (
        <div className="w-full h-[16px] bg-[#546e7a] border-b-2 border-zinc-900 flex justify-between overflow-hidden flex-shrink-0">
          {Array.from({ length: Math.ceil(width / 9) }).map((_, i) => (
            <div key={i} className="w-[10px] h-full border-r border-zinc-900 bg-[#78909c] rounded-t-sm flex-shrink-0" />
          ))}
        </div>
      )}
      
      {/* Building Facade */}
      <div className="flex-1 p-1.5 flex flex-col justify-between" style={{ backgroundColor: color }}>
        {/* Windows Rows */}
        <div className="flex flex-col gap-1.5 mt-0.5">
          {Array.from({ length: windowsRows }).map((_, rIdx) => (
            <div key={rIdx} className="flex justify-around w-full">
              {Array.from({ length: width > 65 ? 3 : 2 }).map((_, wIdx) => (
                <div 
                  key={wIdx} 
                  style={{ backgroundColor: winBg, borderColor: winBorder, boxShadow: `0 0 4px ${winGlow}` }}
                  className="w-3.5 h-3.5 border rounded-sm flex justify-between p-[1.5px] flex-shrink-0"
                >
                  <div className="w-[1.5px] h-full opacity-60" style={{ backgroundColor: winLine }} />
                  <div className="w-[1.5px] h-full opacity-60" style={{ backgroundColor: winLine }} />
                </div>
              ))}
            </div>
          ))}
        </div>
        
        {/* Entryway with stone steps */}
        <div className="flex flex-col items-center mt-auto">
          <div className="w-[18px] h-4 bg-zinc-950/80 border-t border-x border-zinc-900 rounded-t-sm" />
          <div className="w-[22px] h-[3px] bg-[#9e9e9e] border-x border-zinc-900 -mt-[1px]" />
        </div>
      </div>

      {/* Roof-top AC / Ventilation mechanic */}
      {hasVent && (
        <div className="absolute top-1 right-2 z-10 scale-50 origin-top-right">
          <RooftopAC />
        </div>
      )}
    </div>
  );
};

// --- 16-BIT DETAILED NPC SPRITE COMPONENT ---

interface RetroPedestrianProps {
  avatarType: 'explorer' | 'wizard' | 'athlete' | 'cyber';
  color: string;
  status: 'walking' | 'waiting' | 'crossing';
}

const RetroPedestrian: React.FC<RetroPedestrianProps> = ({ avatarType, color, status }) => {
  const isWalking = status === 'walking' || status === 'crossing';
  
  let headBg = "bg-[#FFCCBC]"; // skin
  let hairBg = "bg-[#4E342E]"; // brown
  let capBg = "";
  
  if (avatarType === 'explorer') {
    capBg = "bg-[#E53935]"; // red cap
    hairBg = "bg-[#212121]";
  } else if (avatarType === 'wizard') {
    capBg = "bg-[#7B1FA2]"; // purple hat
    hairBg = "bg-[#ECEFF1]"; // white beard/hair
  } else if (avatarType === 'athlete') {
    capBg = "bg-white"; // headband
    hairBg = "bg-[#0288D1]"; // blue hair
  } else if (avatarType === 'cyber') {
    capBg = "bg-[#37474F]"; // dark helmet
    hairBg = "bg-[#00E5FF]"; // cyan visor
  }

  return (
    <div className={`w-[16px] h-[22px] flex flex-col items-center select-none relative [image-rendering:pixelated] ${isWalking ? "animate-bounce" : ""}`} style={{ animationDuration: '0.6s' }}>
      {/* Head & Hair/Cap */}
      <div className="w-[12px] h-[7px] relative flex flex-col items-center">
        {capBg && <div className={`w-[12px] h-[3px] ${capBg} rounded-t-sm`} />}
        <div className={`w-[10px] h-[4px] ${headBg} flex justify-around items-center relative -mt-0.5`}>
          <div className={`absolute inset-x-0 top-0 h-[1.5px] ${hairBg}`} />
          <div className="w-[1.5px] h-[1.5px] bg-zinc-900 mt-1" />
          <div className="w-[1.5px] h-[1.5px] bg-zinc-900 mt-1" />
        </div>
      </div>
      {/* Torso/Shirt */}
      <div className="w-[14px] h-[9px] relative flex items-center justify-center">
        <div className="w-[12px] h-[9px] border-x border-zinc-900" style={{ backgroundColor: color }} />
        {avatarType === 'wizard' && <div className="absolute inset-x-0 bottom-0 h-1 bg-[#FFD54F]" />}
        {avatarType === 'athlete' && <div className="absolute left-1/2 -translate-x-1/2 w-1.5 h-full bg-white" />}
      </div>
      {/* Legs/Pants */}
      <div className="w-[10px] h-[6px] flex justify-between px-0.5 -mt-0.5">
        <div className="w-[3px] h-[6px] bg-zinc-900 border-x border-b border-zinc-950" />
        <div className="w-[3px] h-[6px] bg-zinc-900 border-x border-b border-zinc-950" />
      </div>
    </div>
  );
};

// --- DATA STRUCTURES ---

interface Vehicle {
  id: string;
  type: "car" | "bike" | "bus" | "ambulance";
  direction: "N" | "S" | "E" | "W";
  lane: number;
  progress: number;
  status: "moving" | "braking" | "stopped";
  colorHex: string;
}

interface Pedestrian {
  id: string;
  crosswalk: 'N' | 'S' | 'E' | 'W';
  direction: 'forward' | 'reverse';
  progress: number;
  status: 'walking' | 'waiting' | 'crossing';
  color: string;
  avatarType: 'explorer' | 'wizard' | 'athlete' | 'cyber';
}

interface TrafficVisualizerProps {
  laneADensity?: number;
  laneBDensity?: number;
  laneCDensity?: number;
  laneDDensity?: number;
  hasEmergencyVehicle?: boolean;
  emergencyLane?: 'A' | 'B' | 'C' | 'D' | string | null;
  emergencyVehicleType?: 'Ambulance' | 'Fire Truck' | 'Police Cruiser';
  isAnalyzing?: boolean;
  activeSignal?: 'A' | 'B' | 'C' | 'D' | null;
}

interface FoliageItem {
  type: 'tree' | 'bush' | 'rock';
  x: string;
  y: string;
}

// --- MAIN VISUALIZER ENGINE ---

export const TrafficVisualizer: React.FC<TrafficVisualizerProps> = ({
  laneADensity = 50,
  laneBDensity = 30,
  laneCDensity = 40,
  laneDDensity = 20,
  hasEmergencyVehicle = false,
  emergencyLane = null,
  emergencyVehicleType = 'Ambulance',
  isAnalyzing = false,
  activeSignal = null,
}) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [pedestrians, setPedestrians] = useState<Pedestrian[]>([]);

  // Pre-configured foliage coordinates to keep positions stable and naturally clustered
  const forestAItems = useMemo<FoliageItem[]>(() => {
    const items: FoliageItem[] = [
      // Cluster 1 (Left background)
      { type: 'tree', x: '10%', y: '10%' },
      { type: 'tree', x: '18%', y: '8%' },
      { type: 'tree', x: '8%', y: '25%' },
      { type: 'tree', x: '22%', y: '20%' },
      { type: 'bush', x: '12%', y: '32%' },
      { type: 'bush', x: '26%', y: '28%' },

      // Cluster 2 (Center/Right background)
      { type: 'tree', x: '45%', y: '6%' },
      { type: 'tree', x: '58%', y: '12%' },
      { type: 'tree', x: '72%', y: '8%' },
      { type: 'tree', x: '50%', y: '22%' },
      { type: 'tree', x: '64%', y: '24%' },
      { type: 'bush', x: '46%', y: '32%' },
      { type: 'bush', x: '56%', y: '30%' },
      { type: 'rock', x: '76%', y: '26%' },

      // Cluster 3 (Middle / Clearings)
      { type: 'rock', x: '15%', y: '45%' },
      { type: 'tree', x: '32%', y: '40%' },
      { type: 'tree', x: '42%', y: '38%' },
      { type: 'bush', x: '30%', y: '48%' },

      // Cluster 4 (Foreground)
      { type: 'tree', x: '10%', y: '60%' },
      { type: 'tree', x: '24%', y: '58%' },
      { type: 'tree', x: '58%', y: '52%' },
      { type: 'tree', x: '72%', y: '56%' },
      { type: 'bush', x: '66%', y: '66%' },
      { type: 'rock', x: '45%', y: '62%' },
      { type: 'bush', x: '80%', y: '60%' },
    ];
    return [...items].sort((a, b) => parseInt(a.y) - parseInt(b.y));
  }, []);

  const forestBItems = useMemo<FoliageItem[]>(() => {
    const items: FoliageItem[] = [
      // Cluster 1 (Top/Left background)
      { type: 'tree', x: '12%', y: '15%' },
      { type: 'tree', x: '22%', y: '10%' },
      { type: 'tree', x: '8%', y: '28%' },
      { type: 'tree', x: '26%', y: '22%' },
      { type: 'bush', x: '15%', y: '34%' },
      { type: 'bush', x: '28%', y: '30%' },

      // Cluster 2 (Center/Right background)
      { type: 'tree', x: '48%', y: '8%' },
      { type: 'tree', x: '60%', y: '14%' },
      { type: 'tree', x: '75%', y: '10%' },
      { type: 'tree', x: '52%', y: '24%' },
      { type: 'tree', x: '68%', y: '22%' },
      { type: 'bush', x: '48%', y: '32%' },
      { type: 'bush', x: '58%', y: '28%' },
      { type: 'rock', x: '78%', y: '25%' },

      // Cluster 3 (Middle / Clearings)
      { type: 'rock', x: '18%', y: '48%' },
      { type: 'tree', x: '35%', y: '42%' },
      { type: 'tree', x: '45%', y: '38%' },
      { type: 'bush', x: '32%', y: '50%' },

      // Cluster 4 (Foreground)
      { type: 'tree', x: '14%', y: '62%' },
      { type: 'tree', x: '28%', y: '58%' },
      { type: 'tree', x: '62%', y: '54%' },
      { type: 'tree', x: '76%', y: '58%' },
      { type: 'bush', x: '68%', y: '68%' },
      { type: 'rock', x: '48%', y: '64%' },
      { type: 'bush', x: '82%', y: '62%' },
    ];
    return [...items].sort((a, b) => parseInt(a.y) - parseInt(b.y));
  }, []);

  // Determine car counts based on density percentage
  const getCarCount = (density: number) => {
    if (density === 0) return 0;
    return Math.max(1, Math.min(6, Math.round(density / 15)));
  };

  // Helper to determine vehicle type based on lane and index
  const getVehicleType = (lane: string, index: number, hasEmergency: boolean): "car" | "bike" | "bus" | "ambulance" => {
    if (hasEmergency && index === 0) return 'ambulance';
    const seed = (lane.charCodeAt(0) + index * 7) % 3;
    const types: ("car" | "bike" | "bus")[] = ['car', 'bike', 'bus'];
    return types[seed];
  };

  // Reset and seed vehicles based on scenario densities
  useEffect(() => {
    const newVehicles: Vehicle[] = [];
    const directionsMap: Record<'A' | 'B' | 'C' | 'D', Vehicle['direction']> = {
      A: "N", // Northbound
      B: "E", // Eastbound
      C: "S", // Southbound
      D: "W", // Westbound
    };
    const carColors = ["#f97316", "#eab308", "#ef4444", "#3b82f6", "#a855f7"];

    const lanes: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    lanes.forEach(lane => {
      let density = 0;
      if (lane === 'A') density = laneADensity;
      if (lane === 'B') density = laneBDensity;
      if (lane === 'C') density = laneCDensity;
      if (lane === 'D') density = laneDDensity;

      const count = getCarCount(density);
      const isEmergencyLane = hasEmergencyVehicle && emergencyLane === lane;

      for (let i = 0; i < count; i++) {
        const isEmergency = isEmergencyLane && i === 0;
        const type = getVehicleType(lane, i, isEmergency);
        const direction = directionsMap[lane];
        const laneIndex = (i % 2) + 1; // Lane 1 or Lane 2

        const aheadLength = type === 'bus' ? 14 : type === 'ambulance' ? 10 : type === 'bike' ? 5 : 8;
        const gap = 3.5;
        const progress = Math.max(0, 42 - Math.floor(i / 2) * (aheadLength + gap));

        newVehicles.push({
          id: `${lane}-${i}-${type}-${laneIndex}`,
          type,
          direction,
          lane: laneIndex,
          progress,
          status: "moving",
          colorHex: type === "car" ? carColors[Math.floor(Math.random() * carColors.length)] : "",
        });
      }
    });

    setVehicles(newVehicles);
  }, [
    laneADensity,
    laneBDensity,
    laneCDensity,
    laneDDensity,
    hasEmergencyVehicle,
    emergencyLane,
    activeSignal === null && !isAnalyzing
  ]);

  // Periodically spawn balanced vehicles across all 4 directions with realistic color palettes
  useEffect(() => {
    const types: Vehicle["type"][] = ["car", "bike", "bus"];
    const directions: Vehicle["direction"][] = ["N", "S", "E", "W"];
    const carColors = ["#f97316", "#eab308", "#ef4444", "#3b82f6", "#a855f7"];

    const interval = setInterval(() => {
      setVehicles((prev) => {
        if (prev.length > 20) return prev;

        const randomDir = directions[Math.floor(Math.random() * directions.length)];
        const randomLane = Math.floor(Math.random() * 2) + 1; 
        
        let randomType = types[Math.floor(Math.random() * types.length)];
        
        if (hasEmergencyVehicle && Math.random() > 0.7) {
          randomType = "ambulance";
        }

        const newVehicle: Vehicle = {
          id: `spawned-${randomDir}-${randomLane}-${Date.now()}-${Math.random()}`,
          type: randomType,
          direction: randomDir,
          lane: randomLane,
          progress: 0,
          status: "moving",
          colorHex: randomType === "car" ? carColors[Math.floor(Math.random() * carColors.length)] : "",
        };
        return [...prev, newVehicle];
      });
    }, 1400);

    return () => clearInterval(interval);
  }, [hasEmergencyVehicle]);

  // Physics Loop: Handles dynamic crosswalk stopping and bumper-to-bumper queue stacking
  useEffect(() => {
    const handleLoop = setInterval(() => {
      setVehicles((prev) => {
        const groups: Record<string, Vehicle[]> = {};
        prev.forEach(v => {
          const key = `${v.direction}-${v.lane}`;
          if (!groups[key]) groups[key] = [];
          groups[key].push(v);
        });

        Object.keys(groups).forEach(key => {
          groups[key].sort((a, b) => b.progress - a.progress);
        });

        return prev
          .map((v) => {
            const isRed =
              (v.direction === "N" && activeSignal !== "A") ||
              (v.direction === "S" && activeSignal !== "C") ||
              (v.direction === "E" && activeSignal !== "B") ||
              (v.direction === "W" && activeSignal !== "D");

            const bypassRed = v.type === "ambulance" && hasEmergencyVehicle;

            let nextProgress = v.progress + (v.type === "bike" ? 2.2 : v.type === "bus" ? 1.0 : 1.6);
            let nextStatus: Vehicle["status"] = "moving";

            if (isRed && !bypassRed) {
              const key = `${v.direction}-${v.lane}`;
              const queue = groups[key] || [];
              
              const queueBehindStop = queue.filter(item => item.progress < 42 || item.status === 'stopped' || item.status === 'braking');
              const myIndex = queueBehindStop.findIndex(item => item.id === v.id);

              if (myIndex !== -1) {
                let myStopThreshold = 42;
                for (let k = 0; k < myIndex; k++) {
                  const ahead = queueBehindStop[k];
                  const aheadLength = ahead.type === 'bus' ? 14 : ahead.type === 'ambulance' ? 10 : ahead.type === 'bike' ? 5 : 8;
                  const gap = 3.5;
                  myStopThreshold -= (aheadLength + gap);
                }

                if (v.progress >= myStopThreshold || nextProgress >= myStopThreshold) {
                  nextProgress = myStopThreshold;
                  nextStatus = "stopped";
                } else if (v.progress > myStopThreshold - 3) {
                  nextStatus = "braking";
                }
              }
            }

            return { ...v, progress: nextProgress, status: nextStatus };
          })
          .filter((v) => v.progress < 100);
      });
    }, 50);

    return () => clearInterval(handleLoop);
  }, [activeSignal, hasEmergencyVehicle]);

  // Spawns retro pedestrians periodically on sidewalks
  useEffect(() => {
    const crosswalks: Pedestrian['crosswalk'][] = ['N', 'S', 'E', 'W'];
    const directions: Pedestrian['direction'][] = ['forward', 'reverse'];
    const colors = ["#e53935", "#1e88e5", "#43a047", "#fdd835", "#d81b60", "#8e24aa", "#00acc1"];
    const avatarTypes: Pedestrian['avatarType'][] = ['explorer', 'wizard', 'athlete', 'cyber'];

    const interval = setInterval(() => {
      setPedestrians((prev) => {
        if (prev.length > 15) return prev; // Limit active pedestrians

        const randomCrosswalk = crosswalks[Math.floor(Math.random() * crosswalks.length)];
        const randomDir = directions[Math.floor(Math.random() * directions.length)];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomAvatar = avatarTypes[Math.floor(Math.random() * avatarTypes.length)];

        const newPed: Pedestrian = {
          id: `ped-${Date.now()}-${Math.random()}`,
          crosswalk: randomCrosswalk,
          direction: randomDir,
          progress: 0,
          status: 'walking',
          color: randomColor,
          avatarType: randomAvatar,
        };

        return [...prev, newPed];
      });
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Pedestrians Update Loop & Curb Signal checking
  useEffect(() => {
    const pedLoop = setInterval(() => {
      setPedestrians((prev) => {
        return prev
          .map((p) => {
            const isVerticalRed = activeSignal !== 'A' && activeSignal !== 'C';
            const isHorizontalRed = activeSignal !== 'B' && activeSignal !== 'D';

            // Pedestrian light is Green when vehicle light is Red
            const isPedLightGreen = (p.crosswalk === 'N' || p.crosswalk === 'S') 
              ? isVerticalRed 
              : isHorizontalRed;

            let nextProgress = p.progress;
            let nextStatus = p.status;

            if (p.status === 'waiting') {
              if (isPedLightGreen) {
                nextStatus = 'crossing';
                nextProgress += 1.2;
              }
            } else if (p.status === 'walking') {
              const nextVal = p.progress + 1.2;
              
              if (!isPedLightGreen) {
                const group = prev.filter(
                  other => other.status === 'waiting' && 
                           other.crosswalk === p.crosswalk && 
                           other.direction === p.direction
                );
                
                const queuePos = group.length;
                const stopVal = 42 - queuePos * 3.5;
                
                if (p.progress < stopVal && nextVal >= stopVal) {
                  nextProgress = stopVal;
                  nextStatus = 'waiting';
                } else {
                  nextProgress = nextVal;
                }
              } else {
                if (p.progress < 42 && nextVal >= 42) {
                  nextStatus = 'crossing';
                }
                nextProgress = nextVal;
              }
            } else {
              nextProgress = p.progress + 1.2;
            }

            return { ...p, progress: nextProgress, status: nextStatus };
          })
          .filter((p) => p.progress < 100);
      });
    }, 50);

    return () => clearInterval(pedLoop);
  }, [activeSignal]);

  // Compute exact pixel offsets inside the lanes based on specific directions
  const getVehicleCoordinates = (v: Vehicle) => {
    let x = "";
    let y = "";
    let rotation = 0;
    
    const isHorizontal = v.direction === "E" || v.direction === "W";
    
    let width = 28;
    let height = 46;

    if (v.type === "bus") {
      width = 32;
      height = 82;
    } else if (v.type === "ambulance") {
      width = 30;
      height = 56;
    } else if (v.type === "bike") {
      width = 16;
      height = 28;
    }

    if (isHorizontal) {
      const temp = width;
      width = height;
      height = temp;
    }

    switch (v.direction) {
      case "N":
        x = v.lane === 1 ? "calc(50% + 15px)" : "calc(50% + 45px)";
        y = `calc(100% - ${v.progress}%)`;
        rotation = 0;
        break;
      case "S":
        x = v.lane === 1 ? "calc(50% - 15px)" : "calc(50% - 45px)";
        y = `${v.progress}%`;
        rotation = 180;
        break;
      case "E":
        x = `${v.progress}%`;
        y = v.lane === 1 ? "calc(50% + 15px)" : "calc(50% + 45px)";
        rotation = 0;
        break;
      case "W":
        x = `calc(100% - ${v.progress}%)`;
        y = v.lane === 1 ? "calc(50% - 15px)" : "calc(50% - 45px)";
        rotation = 180;
        break;
    }

    return { x, y, rotation, width, height };
  };

  return (
    <div className="relative w-full h-full min-h-[600px] aspect-video bg-zinc-950 border-4 border-amber-950/80 rounded-3xl overflow-hidden shadow-[inset_0_0_80px_rgba(0,0,0,0.9)] flex items-center justify-center font-mono">
      
      {/* 16-bit Handheld Screen overlay scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10" />

      {/* DUAL HIGHWAY GEOMETRY & ENVIRONMENTAL QUADRANTS */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        
        {/* 1. 16-BIT BACKGROUND CORNER DECORATIONS (z-0 to sit beneath roads) */}
        
        {/* Top-Left Quadrant: Nature Zone */}
        <div className="absolute top-0 left-0 w-[calc(50%-76px)] h-[calc(50%-76px)] bg-[#58B058] border-r-2 border-b-2 border-zinc-900 overflow-hidden z-0 shadow-inner">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.04)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(0,0,0,0.04)_1.5px,transparent_1.5px)] bg-[size:16px_16px]" />
          
          <div className="absolute top-2 left-2 font-mono text-[9px] text-emerald-950 font-bold bg-white/75 px-1.5 py-0.5 rounded border border-emerald-900/40 uppercase tracking-widest z-20">
            FOREST_RESERVE_A
          </div>
          
          {/* Dense y-sorted foliage matrix */}
          <div className="absolute inset-0 p-2 overflow-hidden z-5">
            {forestAItems.map((item, idx) => (
              <div 
                key={`fol-a-${idx}`} 
                style={{ 
                  left: item.x, 
                  top: item.y, 
                  zIndex: idx + 1 
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                {item.type === 'tree' && <RetroPineTree />}
                {item.type === 'bush' && <RetroBush />}
                {item.type === 'rock' && <TerrainRock />}
              </div>
            ))}
          </div>
        </div>

        {/* Top-Right Quadrant: Urban Commercial District A */}
        <div className="absolute top-0 right-0 w-[calc(50%-76px)] h-[calc(50%-76px)] bg-[#424242] border-l-2 border-b-2 border-zinc-900 overflow-hidden p-3 z-0 shadow-inner flex flex-col justify-end">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:8px_8px]" />
          
          <div className="absolute top-2 right-2 font-mono text-[9px] text-orange-950 font-bold bg-white/75 px-1.5 py-0.5 rounded border border-orange-900/40 uppercase tracking-widest z-20">
            URBAN_ZONE_A
          </div>
          
          {/* High-density Modular Buildings */}
          <div className="w-full flex justify-center items-end gap-1.5 mt-6 z-5 select-none overflow-x-hidden">
            <HighDensityBuilding color="#8d3d30" width={52} height={68} windowColor="blue" roofStyle="sloped" />
            <HighDensityBuilding color="#4a6984" width={60} height={85} windowColor="yellow" roofStyle="flat" windowsRows={2} hasVent={true} />
            <HighDensityBuilding color="#6d4c41" width={48} height={72} windowColor="green" roofStyle="spiked" />
            <HighDensityBuilding color="#505f69" width={56} height={78} windowColor="blue" roofStyle="flat" windowsRows={2} />
            <HighDensityBuilding color="#8d3d30" width={50} height={64} windowColor="yellow" roofStyle="sloped" />
            <HighDensityBuilding color="#4a6984" width={58} height={82} windowColor="green" roofStyle="spiked" windowsRows={2} hasVent={true} />
            <HighDensityBuilding color="#6d4c41" width={52} height={75} windowColor="blue" roofStyle="flat" />
            <HighDensityBuilding color="#a8a8a8" width={46} height={70} windowColor="yellow" roofStyle="sloped" />
          </div>
        </div>

        {/* Bottom-Left Quadrant: Urban Commercial District B */}
        <div className="absolute bottom-0 left-0 w-[calc(50%-76px)] h-[calc(50%-76px)] bg-[#424242] border-r-2 border-t-2 border-zinc-900 overflow-hidden p-3 z-0 shadow-inner flex flex-col justify-end">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:8px_8px]" />
          
          <div className="absolute bottom-2 left-2 font-mono text-[9px] text-orange-950 font-bold bg-white/75 px-1.5 py-0.5 rounded border border-orange-900/40 uppercase tracking-widest z-20">
            URBAN_ZONE_B
          </div>
          
          {/* High-density Modular Buildings */}
          <div className="w-full flex justify-center items-end gap-1.5 mt-4 z-5 select-none overflow-x-hidden">
            <HighDensityBuilding color="#505f69" width={56} height={76} windowColor="blue" roofStyle="flat" windowsRows={2} />
            <HighDensityBuilding color="#8d3d30" width={48} height={88} windowColor="yellow" roofStyle="sloped" hasVent={true} />
            <HighDensityBuilding color="#a8a8a8" width={54} height={70} windowColor="green" roofStyle="spiked" />
            <HighDensityBuilding color="#334155" width={52} height={80} windowColor="blue" roofStyle="flat" windowsRows={2} hasVent={true} />
            <HighDensityBuilding color="#6d4c41" width={50} height={74} windowColor="yellow" roofStyle="sloped" />
            <HighDensityBuilding color="#4a6984" width={58} height={84} windowColor="green" roofStyle="flat" windowsRows={2} />
            <HighDensityBuilding color="#8d3d30" width={46} height={68} windowColor="blue" roofStyle="spiked" />
            <HighDensityBuilding color="#505f69" width={52} height={78} windowColor="yellow" roofStyle="flat" />
          </div>
        </div>

        {/* Bottom-Right Quadrant: Nature Zone B */}
        <div className="absolute bottom-0 right-0 w-[calc(50%-76px)] h-[calc(50%-76px)] bg-[#58B058] border-l-2 border-t-2 border-zinc-900 overflow-hidden z-0 shadow-inner">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.04)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(0,0,0,0.04)_1.5px,transparent_1.5px)] bg-[size:16px_16px]" />
          
          <div className="absolute bottom-2 right-2 font-mono text-[9px] text-emerald-950 font-bold bg-white/75 px-1.5 py-0.5 rounded border border-emerald-900/40 uppercase tracking-widest z-20">
            FOREST_RESERVE_B
          </div>
          
          {/* Dense y-sorted foliage matrix */}
          <div className="absolute inset-0 p-2 overflow-hidden z-5">
            {forestBItems.map((item, idx) => (
              <div 
                key={`fol-b-${idx}`} 
                style={{ 
                  left: item.x, 
                  top: item.y, 
                  zIndex: idx + 1 
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                {item.type === 'tree' && <RetroPineTree />}
                {item.type === 'bush' && <RetroBush />}
                {item.type === 'rock' && <TerrainRock />}
              </div>
            ))}
          </div>
        </div>

        {/* 2. OVERLAY HIGHWAYS & SIDEWALKS (z-10 to sit above quadrants) */}
        
        {/* Asphalt Roads */}
        <div className="absolute left-1/2 -translate-x-1/2 w-[120px] h-full bg-[#3e3e42] border-x-2 border-zinc-900 shadow-inner z-10" />
        <div className="absolute top-1/2 -translate-y-1/2 h-[120px] w-full bg-[#3e3e42] border-y-2 border-zinc-900 shadow-inner z-10" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] bg-[#48484c] z-10" />

        {/* Cobblestone Side Footpaths */}
        <div className="absolute left-[calc(50%-76px)] w-[16px] h-full bg-[#8A8A8A] border-r-2 border-l border-zinc-900/60 z-10 flex flex-col justify-between py-1 opacity-90 select-none">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="h-[2px] w-full bg-zinc-700/40 border-b border-zinc-900/40" />
          ))}
        </div>
        <div className="absolute left-[calc(50%+60px)] w-[16px] h-full bg-[#8A8A8A] border-l-2 border-r border-zinc-900/60 z-10 flex flex-col justify-between py-1 opacity-90 select-none">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="h-[2px] w-full bg-zinc-700/40 border-b border-zinc-900/40" />
          ))}
        </div>
        <div className="absolute top-[calc(50%-76px)] h-[16px] w-full bg-[#8A8A8A] border-b-2 border-t border-zinc-900/60 z-10 flex justify-between px-1 opacity-90 select-none">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="w-[2px] h-full bg-zinc-700/40 border-r border-zinc-900/40" />
          ))}
        </div>
        <div className="absolute top-[calc(50%+60px)] h-[16px] w-full bg-[#8A8A8A] border-t-2 border-b border-zinc-900/60 z-10 flex justify-between px-1 opacity-90 select-none">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="w-[2px] h-full bg-zinc-700/40 border-r border-zinc-900/40" />
          ))}
        </div>

        {/* Double yellow divider lines */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-[calc(50%+60px)] w-1.5 flex justify-between z-15">
          <div className="w-[1.5px] h-full bg-[#FFD54F] opacity-90" />
          <div className="w-[1.5px] h-full bg-[#FFD54F] opacity-90" />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 top-[calc(50%+60px)] bottom-0 w-1.5 flex justify-between z-15">
          <div className="w-[1.5px] h-full bg-[#FFD54F] opacity-90" />
          <div className="w-[1.5px] h-full bg-[#FFD54F] opacity-90" />
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-[calc(50%+60px)] h-1.5 flex flex-col justify-between z-15">
          <div className="h-[1.5px] w-full bg-[#FFD54F] opacity-90" />
          <div className="h-[1.5px] w-full bg-[#FFD54F] opacity-90" />
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 left-[calc(50%+60px)] right-0 h-1.5 flex flex-col justify-between z-15">
          <div className="h-[1.5px] w-full bg-[#FFD54F] opacity-90" />
          <div className="h-[1.5px] w-full bg-[#FFD54F] opacity-90" />
        </div>

        {/* Dashed white lane markers */}
        <div className="absolute left-[calc(50%-30px)] top-0 bottom-[calc(50%+60px)] border-l-2 border-dashed border-white/30 z-15" />
        <div className="absolute left-[calc(50%+30px)] top-0 bottom-[calc(50%+60px)] border-l-2 border-dashed border-white/30 z-15" />
        <div className="absolute left-[calc(50%-30px)] top-[calc(50%+60px)] bottom-0 border-l-2 border-dashed border-white/30 z-15" />
        <div className="absolute left-[calc(50%+30px)] top-[calc(50%+60px)] bottom-0 border-l-2 border-dashed border-white/30 z-15" />

        <div className="absolute top-[calc(50%-30px)] left-0 right-[calc(50%+60px)] border-t-2 border-dashed border-white/30 z-15" />
        <div className="absolute top-[calc(50%+30px)] left-0 right-[calc(50%+60px)] border-t-2 border-dashed border-white/30 z-15" />
        <div className="absolute top-[calc(50%-30px)] left-[calc(50%+60px)] right-0 border-t-2 border-dashed border-white/30 z-15" />
        <div className="absolute top-[calc(50%+30px)] left-[calc(50%+60px)] right-0 border-t-2 border-dashed border-white/30 z-15" />

        {/* Solid white outer curbs */}
        <div className="absolute left-[calc(50%-60px)] top-0 bottom-0 w-[2px] bg-white/50 z-15" />
        <div className="absolute left-[calc(50%+60px)] top-0 bottom-0 w-[2px] bg-white/50 z-15" />
        <div className="absolute top-[calc(50%-60px)] left-0 right-0 h-[2px] bg-white/50 z-15" />
        <div className="absolute top-[calc(50%+60px)] left-0 right-0 h-[2px] bg-white/50 z-15" />

        {/* Zebra pedestrian crossings */}
        <div className="absolute left-[calc(50%-60px)] w-[120px] top-[calc(50%-84px)] h-[24px] flex justify-between px-2 pointer-events-none opacity-85 z-15">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={`z-n-${idx}`} className="w-[6px] h-full bg-white border-x border-zinc-400 shadow-[0_1px_2px_rgba(0,0,0,0.3)]" />
          ))}
        </div>
        <div className="absolute left-[calc(50%-60px)] w-[120px] top-[calc(50%+60px)] h-[24px] flex justify-between px-2 pointer-events-none opacity-85 z-15">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={`z-s-${idx}`} className="w-[6px] h-full bg-white border-x border-zinc-400 shadow-[0_1px_2px_rgba(0,0,0,0.3)]" />
          ))}
        </div>
        <div className="absolute left-[calc(50%-84px)] w-[24px] top-[calc(50%-60px)] h-[120px] flex flex-col justify-between py-2 pointer-events-none opacity-85 z-15">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={`z-w-${idx}`} className="h-[6px] w-full bg-white border-y border-zinc-400 shadow-[1px_0_2px_rgba(0,0,0,0.3)]" />
          ))}
        </div>
        <div className="absolute left-[calc(50%+60px)] w-[24px] top-[calc(50%-60px)] h-[120px] flex flex-col justify-between py-2 pointer-events-none opacity-85 z-15">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={`z-e-${idx}`} className="h-[6px] w-full bg-white border-y border-zinc-400 shadow-[1px_0_2px_rgba(0,0,0,0.3)]" />
          ))}
        </div>

        {/* Corner Telemetry Overlay Titles */}
        <div className="absolute top-4 left-4 font-mono text-[9px] text-[#A1A1AA]/50 select-none pointer-events-none flex flex-col z-20">
          <span>CONSOLE_WORLD_MAP_0x16</span>
          <span className="text-[7.5px] text-white/30 mt-0.5">STATUS: RENDERING_RETRO_SPRITES</span>
        </div>
      </div>

      {/* RETRO BLOCK TRAFFIC LIGHT TOWERS */}
      
      {/* North Signal (governs Lane C - Southbound): Northeast Corner */}
      <div 
        style={{ left: "calc(50% + 58px)", top: "calc(50% - 105px)" }}
        className="absolute flex flex-col items-center z-30 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
      >
        <div className="w-[18px] h-[42px] bg-zinc-800 border-2 border-zinc-950 rounded-sm flex flex-col space-y-1.5 justify-center items-center p-1 shadow-lg">
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'C' || isAnalyzing ? "bg-red-950/80" : "bg-red-500 shadow-[0_0_10px_#ef4444]"}`} />
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'C' && !isAnalyzing ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-green-950/80"}`} />
        </div>
      </div>

      {/* South Signal (governs Lane A - Northbound): Southwest Corner */}
      <div 
        style={{ left: "calc(50% - 72px)", top: "calc(50% + 65px)" }}
        className="absolute flex flex-col items-center z-30 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
      >
        <div className="w-[18px] h-[42px] bg-zinc-800 border-2 border-zinc-950 rounded-sm flex flex-col space-y-1.5 justify-center items-center p-1 shadow-lg">
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'A' || isAnalyzing ? "bg-red-950/80" : "bg-red-500 shadow-[0_0_10px_#ef4444]"}`} />
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'A' && !isAnalyzing ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-green-950/80"}`} />
        </div>
      </div>

      {/* West Signal (governs Lane B - Eastbound): Northwest Corner */}
      <div 
        style={{ left: "calc(50% - 105px)", top: "calc(50% - 72px)" }}
        className="absolute flex items-center z-30 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
      >
        <div className="w-[42px] h-[18px] bg-zinc-800 border-2 border-zinc-950 rounded-sm flex space-x-1.5 justify-center items-center p-1 shadow-lg">
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'B' && !isAnalyzing ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-green-950/80"}`} />
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'B' || isAnalyzing ? "bg-red-950/80" : "bg-red-500 shadow-[0_0_10px_#ef4444]"}`} />
        </div>
      </div>

      {/* East Signal (governs Lane D - Westbound): Southeast Corner */}
      <div 
        style={{ left: "calc(50% + 65px)", top: "calc(50% + 58px)" }}
        className="absolute flex items-center z-30 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
      >
        <div className="w-[42px] h-[18px] bg-zinc-800 border-2 border-zinc-950 rounded-sm flex space-x-1.5 justify-center items-center p-1 shadow-lg">
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'D' || isAnalyzing ? "bg-red-950/80" : "bg-red-500 shadow-[0_0_10px_#ef4444]"}`} />
          <div className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeSignal === 'D' && !isAnalyzing ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-green-950/80"}`} />
        </div>
      </div>

      {/* RENDERED VEHICLES MAPPING (z-20) */}
      <AnimatePresence>
        {vehicles.map((v) => {
          const { x, y, rotation, width, height } = getVehicleCoordinates(v);
          
          const brakeLightStyle = v.status !== "moving"
            ? "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,1)]"
            : "bg-red-900";

          const transitionParams = v.type === "bus" || v.type === "ambulance"
            ? { type: "spring" as const, stiffness: 40, damping: 20, mass: 1.5 }
            : { type: "spring" as const, stiffness: 75, damping: 15 };

          const isVertical = v.direction === "N" || v.direction === "S";

          return (
            <motion.div
              key={v.id}
              className="absolute origin-center select-none z-20"
              style={{
                left: x,
                top: y,
                width: width,
                height: height,
                x: "-50%",
                y: "-50%",
                rotate: rotation,
              }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={transitionParams}
            >
              <div className="relative w-full h-full drop-shadow-[4px_10px_8px_rgba(0,0,0,0.65)] flex items-center justify-center">
                
                {/* --- 3D AMBULANCE MODEL --- */}
                {v.type === "ambulance" && (
                  isVertical ? (
                    <div className="w-full h-full bg-slate-100 border-x border-t border-zinc-300 rounded-[5px] flex flex-col items-center justify-between shadow-[inset_0_-4px_6px_rgba(0,0,0,0.2)]">
                      <div className="absolute left-0.5 top-0 bottom-0 w-1 bg-red-600 rounded-l-sm" />
                      <div className="absolute right-0.5 top-0 bottom-0 w-1 bg-red-600 rounded-r-sm" />
                      
                      <div className="w-[85%] h-[75%] mt-1 bg-white rounded-md shadow-md border border-zinc-200/60 flex flex-col items-center justify-start relative">
                        <div className="w-[90%] h-3 bg-gradient-to-b from-sky-800 to-sky-950 rounded-t-sm shadow-inner mt-0.5 border-b border-sky-900" />
                        <div className="w-4 h-4 bg-red-600 rounded-sm relative flex items-center justify-center mt-2 shadow-sm border border-red-700">
                          <div className="w-2.5 h-0.5 bg-white absolute" />
                          <div className="w-0.5 h-2.5 bg-white absolute" />
                        </div>
                        <div className="absolute top-2 w-full flex justify-between px-1.5">
                          <div className="w-2.5 h-1 bg-blue-500 rounded-sm animate-[pulse_0.3s_infinite_alternate] shadow-[0_0_8px_#3b82f6]" />
                          <div className="w-2.5 h-1 bg-red-500 rounded-sm animate-[pulse_0.3s_infinite_alternate_0.15s] shadow-[0_0_8px_#ef4444]" />
                        </div>
                        <div className="text-[7px] tracking-tighter text-zinc-400 font-black uppercase mt-1 select-none">AMBULANCE</div>
                      </div>
                      <div className="w-full flex justify-between px-1 pb-0.5">
                        <div className={`w-1.5 h-0.5 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                        <div className={`w-1.5 h-0.5 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-slate-100 border-y border-r border-zinc-300 rounded-[5px] flex flex-row-reverse items-center justify-between shadow-[inset_-4px_0_6px_rgba(0,0,0,0.2)]">
                      <div className="absolute left-0 right-0 top-0.5 h-1 bg-red-600 rounded-t-sm" />
                      <div className="absolute left-0 right-0 bottom-0.5 h-1 bg-red-600 rounded-b-sm" />
                      
                      <div className="h-[85%] w-[75%] mr-1 bg-white rounded-md shadow-md border border-zinc-200/60 flex flex-row-reverse items-center justify-start relative">
                        <div className="h-[90%] w-3 bg-gradient-to-r from-sky-800 to-sky-950 rounded-r-sm shadow-inner mr-0.5 border-l border-sky-900" />
                        <div className="w-4 h-4 bg-red-600 rounded-sm relative flex items-center justify-center mr-2 shadow-sm border border-red-700">
                          <div className="w-2.5 h-0.5 bg-white absolute" />
                          <div className="w-0.5 h-2.5 bg-white absolute" />
                        </div>
                        <div className="absolute right-2 h-full flex flex-col justify-between py-1.5">
                          <div className="w-1.5 h-2.5 bg-blue-500 rounded-sm animate-[pulse_0.3s_infinite_alternate] shadow-[0_0_8px_#3b82f6]" />
                          <div className="w-1.5 h-2.5 bg-red-500 rounded-sm animate-[pulse_0.3s_infinite_alternate_0.15s] shadow-[0_0_8px_#ef4444]" />
                        </div>
                        <div className="text-[5.5px] tracking-tighter text-zinc-400 font-black uppercase mr-1 select-none whitespace-nowrap truncate">AMBULANCE</div>
                      </div>
                      <div className="h-full flex flex-col justify-between py-1 pl-0.5">
                        <div className={`w-1 h-1.5 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                        <div className={`w-1 h-1.5 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                      </div>
                    </div>
                  )
                )}

                {/* --- 3D SPORTS CAR MODEL --- */}
                {v.type === "car" && (
                  isVertical ? (
                    <div 
                      className="w-full h-full rounded-[6px] border-t border-x relative flex flex-col justify-between items-center shadow-[inset_0_-3px_5px_rgba(0,0,0,0.3)]"
                      style={{ backgroundColor: v.colorHex, borderColor: `${v.colorHex}dd` }}
                    >
                      <div className="absolute -left-1 top-2.5 w-1 h-1.5 bg-zinc-850 rounded-l" />
                      <div className="absolute -right-1 top-2.5 w-1 h-1.5 bg-zinc-850 rounded-r" />
                      
                      <div className="absolute top-0.5 left-1 w-1.5 h-1 bg-white rounded-full shadow-[0_0_6px_#ffffff]" />
                      <div className="absolute top-0.5 right-1 w-1.5 h-1 bg-white rounded-full shadow-[0_0_6px_#ffffff]" />

                      <div className="w-[82%] h-[60%] bg-zinc-900/90 rounded-md mt-1.5 shadow-md border-t border-white/20 flex flex-col items-center justify-between p-0.5">
                        <div className="w-[90%] h-2.5 bg-gradient-to-b from-sky-400/40 to-transparent rounded-t-sm" />
                        <div className="w-[75%] h-[55%] bg-zinc-950 rounded-sm border border-zinc-800 shadow-inner flex items-center justify-center">
                          <div className="w-[85%] h-[85%] bg-sky-900/30 rounded-sm" />
                        </div>
                      </div>
                      <div className="w-full flex justify-between px-1 pb-0.5">
                        <div className={`w-1.5 h-1 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                        <div className={`w-1.5 h-1 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                      </div>
                    </div>
                  ) : (
                    <div 
                      className="w-full h-full rounded-[6px] border-r border-y relative flex flex-row-reverse justify-between items-center shadow-[inset_-3px_0_5px_rgba(0,0,0,0.3)]"
                      style={{ backgroundColor: v.colorHex, borderColor: `${v.colorHex}dd` }}
                    >
                      <div className="absolute top-[-4px] right-3 h-1 w-1.5 bg-zinc-855 rounded-t" />
                      <div className="absolute bottom-[-4px] right-3 h-1 w-1.5 bg-zinc-855 rounded-b" />
                      
                      <div className="absolute right-0.5 top-1 h-1.5 w-1 bg-white rounded-full shadow-[0_0_6px_#ffffff]" />
                      <div className="absolute right-0.5 bottom-1 h-1.5 w-1 bg-white rounded-full shadow-[0_0_6px_#ffffff]" />

                      <div className="h-[82%] w-[60%] bg-zinc-900/90 rounded-md mr-1.5 shadow-md border-r border-white/20 flex flex-row-reverse items-center justify-between p-0.5">
                        <div className="h-[90%] w-2.5 bg-gradient-to-r from-sky-400/40 to-transparent rounded-r-sm" />
                        <div className="h-[75%] w-[55%] bg-zinc-950 rounded-sm border border-zinc-800 shadow-inner flex items-center justify-center">
                          <div className="w-[85%] h-[85%] bg-sky-900/30 rounded-sm" />
                        </div>
                      </div>
                      <div className="h-full flex flex-col justify-between py-1 pl-0.5">
                        <div className={`h-1.5 w-1 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                        <div className={`h-1.5 w-1 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                      </div>
                    </div>
                  )
                )}

                {/* --- 3D METRO TRANSIT BUS MODEL --- */}
                {v.type === "bus" && (
                  isVertical ? (
                    <div className="w-full h-full bg-amber-400 border-x border-t border-amber-600 rounded-[5px] flex flex-col items-center justify-between shadow-[inset_0_-6px_8px_rgba(0,0,0,0.25)]">
                      <div className="w-[88%] h-[92%] mt-1 bg-amber-400/95 border border-amber-500 rounded flex flex-col items-center justify-start relative p-0.5">
                        <div className="w-full h-3 bg-gradient-to-b from-zinc-800 to-zinc-950 rounded-t-sm shadow-md" />
                        
                        <div className="absolute top-0.5 left-1 w-1 h-1 bg-white rounded-full opacity-80" />
                        <div className="absolute top-0.5 right-1 w-1 h-1 bg-white rounded-full opacity-80" />

                        <div className="w-[70%] h-10 bg-zinc-800 rounded border-x border-zinc-600 shadow-md mt-6 flex flex-col justify-around py-0.5">
                          <div className="w-full h-[1px] bg-zinc-700" />
                          <div className="w-full h-[1px] bg-zinc-700" />
                          <div className="w-full h-[1px] bg-zinc-700" />
                        </div>
                        
                        <div className="absolute top-4 left-0 bottom-1 w-[2px] bg-zinc-900/80 border-b border-zinc-800" />
                        <div className="absolute top-4 right-0 bottom-1 w-[2px] bg-zinc-900/80 border-b border-zinc-800" />
                      </div>
                      <div className="w-full flex justify-between px-0.5 pb-0.5">
                        <div className={`w-2 h-1 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                        <div className={`w-2 h-1 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-amber-400 border-y border-r border-amber-600 rounded-[5px] flex flex-row-reverse items-center justify-between shadow-[inset_-6px_0_8px_rgba(0,0,0,0.25)]">
                      <div className="h-[88%] w-[92%] mr-1 bg-amber-400/95 border border-amber-500 rounded flex flex-row-reverse items-center justify-start relative p-0.5">
                        <div className="h-full w-3 bg-gradient-to-r from-zinc-800 to-zinc-950 rounded-r-sm shadow-md" />
                        
                        <div className="absolute top-1 right-0.5 w-1 h-1 bg-white rounded-full opacity-80" />
                        <div className="absolute bottom-1 right-0.5 w-1 h-1 bg-white rounded-full opacity-80" />

                        <div className="h-[70%] w-10 mr-6 bg-zinc-800 rounded border-y border-zinc-600 shadow-md flex flex-row justify-around px-0.5">
                          <div className="h-full w-[1px] bg-zinc-700" />
                          <div className="h-full w-[1px] bg-zinc-700" />
                          <div className="h-full w-[1px] bg-zinc-700" />
                        </div>
                        
                        <div className="absolute top-0 right-4 left-1 h-[2px] bg-zinc-900/80 border-r border-zinc-800" />
                        <div className="absolute bottom-0 right-4 left-1 h-[2px] bg-zinc-900/80 border-r border-zinc-800" />
                      </div>
                      <div className="h-full flex flex-col justify-between py-0.5 pl-0.5">
                        <div className={`w-1.5 h-2 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                        <div className={`w-1.5 h-2 rounded-sm transition-all duration-100 ${brakeLightStyle}`} />
                      </div>
                    </div>
                  )
                )}

                {/* --- 3D SPORTS MOTORBIKE MODEL --- */}
                {v.type === "bike" && (
                  isVertical ? (
                    <div className="w-full h-full flex flex-col items-center justify-center relative">
                      <div className="w-2 h-3 bg-zinc-950 rounded-sm absolute -top-1" />
                      <div className="w-2 h-3 bg-zinc-950 rounded-sm absolute -bottom-1" />

                      <div className="w-5 h-[3px] bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-400 rounded-full shadow absolute top-1.5 z-20" />
                      
                      <div className="w-3 h-full bg-red-600 rounded-full border border-red-700 shadow-md flex flex-col justify-between items-center relative py-1 z-10">
                        <div className="w-2 h-4 bg-red-500 rounded-full border-t border-white/40 shadow-inner mt-1" />
                        <div className="w-4 h-4 bg-zinc-850 border-t border-zinc-600 rounded-full absolute top-2 shadow-md flex items-center justify-center z-10">
                          <div className="w-3 h-1 bg-cyan-400 rounded-t-full mt-[-6px]" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-row items-center justify-center relative">
                      <div className="h-2 w-3 bg-zinc-955 rounded-sm absolute -right-1" />
                      <div className="h-2 w-3 bg-zinc-955 rounded-sm absolute -left-1" />

                      <div className="h-5 w-[3px] bg-gradient-to-b from-zinc-400 via-zinc-200 to-zinc-400 rounded-full shadow absolute right-1.5 z-20" />
                      
                      <div className="h-3 w-full bg-red-600 rounded-full border border-red-700 shadow-md flex flex-row justify-between items-center relative px-1 z-10">
                        <div className="h-2 w-4 bg-red-500 rounded-full border-l border-white/40 shadow-inner ml-1" />
                        <div className="w-4 h-4 bg-zinc-850 border-l border-zinc-600 rounded-full absolute right-2 shadow-md flex items-center justify-center z-10">
                          <div className="h-3 w-1 bg-cyan-400 rounded-r-full ml-[6px]" />
                        </div>
                      </div>
                    </div>
                  )
                )}

              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* 16-BIT CHARACTER PEDESTRIANS (z-25) */}
      <AnimatePresence>
        {pedestrians.map((p) => {
          let leftStyle = "";
          let topStyle = "";
          
          if (p.crosswalk === 'N' || p.crosswalk === 'S') {
            const yOffset = p.crosswalk === 'N' ? "calc(50% - 68px)" : "calc(50% + 68px)";
            topStyle = yOffset;
            
            if (p.direction === 'forward') {
              if (p.progress < 42) {
                leftStyle = `calc(${p.progress / 42} * (50% - 72px))`;
              } else {
                leftStyle = `calc((50% - 72px) + ${(p.progress - 42) / 58} * (50% + 72px))`;
              }
            } else {
              if (p.progress < 42) {
                leftStyle = `calc(100% - ${p.progress / 42} * (50% - 72px))`;
              } else {
                leftStyle = `calc((50% + 72px) - ${(p.progress - 42) / 58} * (50% + 72px))`;
              }
            }
          } else {
            const xOffset = p.crosswalk === 'W' ? "calc(50% - 68px)" : "calc(50% + 68px)";
            leftStyle = xOffset;
            
            if (p.direction === 'forward') {
              if (p.progress < 42) {
                topStyle = `calc(${p.progress / 42} * (50% - 72px))`;
              } else {
                topStyle = `calc((50% - 72px) + ${(p.progress - 42) / 58} * (50% + 72px))`;
              }
            } else {
              if (p.progress < 42) {
                topStyle = `calc(100% - ${p.progress / 42} * (50% - 72px))`;
              } else {
                topStyle = `calc((50% + 72px) - ${(p.progress - 42) / 58} * (50% + 72px))`;
              }
            }
          }

          return (
            <motion.div
              key={p.id}
              className="absolute z-25 pointer-events-none"
              style={{
                left: leftStyle,
                top: topStyle,
                width: 16,
                height: 22,
                x: "-50%",
                y: "-50%",
              }}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <RetroPedestrian 
                avatarType={p.avatarType} 
                color={p.color} 
                status={p.status} 
              />
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* COMMAND FEED OVERLAYS */}
      <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-zinc-700 pointer-events-none z-30" />
      <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-zinc-700 pointer-events-none z-30" />
      <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-zinc-700 pointer-events-none z-30" />
      <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-zinc-700 pointer-events-none z-30" />

      {/* Sweep Scanner */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ top: "0%" }}
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="absolute left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#FF8008] to-transparent shadow-[0_0_10px_#FFC837] z-30 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Emergency Notification Overlay */}
      {hasEmergencyVehicle && emergencyLane && (
        <div
          style={{
            left: emergencyLane === 'A' 
              ? 'calc(50% - 75px)' 
              : emergencyLane === 'B'
              ? 'calc(50% - 200px)'
              : emergencyLane === 'C'
              ? 'calc(50% + 25px)'
              : 'calc(50% + 100px)',
            top: emergencyLane === 'A'
              ? 'calc(50% + 100px)'
              : emergencyLane === 'B'
              ? 'calc(50% + 25px)'
              : emergencyLane === 'C'
              ? 'calc(50% - 200px)'
              : 'calc(50% - 75px)'
          }}
          className="absolute font-mono text-[9px] p-2 rounded border-2 border-red-500 bg-zinc-950 text-red-500 flex items-center gap-1.5 pointer-events-none z-35 shadow-[4px_4px_0px_#000000]"
        >
          <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse animate-bounce" />
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider">{emergencyVehicleType?.toUpperCase()} ACTIVE</span>
            <span className="text-[7.5px] opacity-75">EMERGENCY PROTOCOL BYPASS</span>
          </div>
        </div>
      )}

      {/* Live Feed Header */}
      <div className="absolute top-4 left-6 right-6 flex justify-between items-center text-[10px] font-mono tracking-widest text-[#A1A1AA]/70 pointer-events-none select-none z-30">
        <div className="flex items-center gap-1.5">
          <Video className="w-3.5 h-3.5 text-zinc-500 animate-pulse" />
          <span>CONSOLE_FEED: ACTIVE_MAP_GRID</span>
        </div>
      </div>
    </div>
  );
};
