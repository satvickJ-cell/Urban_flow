export type TrafficScenario = {
  id: string;
  title: string;
  description: string;
  laneADensity: number; // Lane A (Northbound)
  laneBDensity: number; // Lane B (Eastbound)
  laneCDensity: number; // Lane C (Southbound)
  laneDDensity: number; // Lane D (Westbound)
  hasEmergencyVehicle: boolean;
  emergencyLane: 'A' | 'B' | 'C' | 'D' | null;
  emergencyVehicleType?: 'Ambulance' | 'Fire Truck' | 'Police Cruiser';
};

export const TRAFFIC_SCENARIOS: TrafficScenario[] = [
  {
    id: "sc-01",
    title: "Scenario Alpha: Northbound Commuter Peak",
    description: "Heavy commuter backlog building on Lane A (Northbound) at 88% density. Lanes B, C, and D remain within manageable volume limits.",
    laneADensity: 88,
    laneBDensity: 35,
    laneCDensity: 50,
    laneDDensity: 22,
    hasEmergencyVehicle: false,
    emergencyLane: null
  },
  {
    id: "sc-02",
    title: "Scenario Beta: Ambulance on Eastbound Axis",
    description: "An active medical transponder registers on Lane B (Eastbound). Despite extreme backlog on Lane C (Southbound) at 94% density, priority protocol clears Lane B.",
    laneADensity: 45,
    laneBDensity: 28,
    laneCDensity: 94,
    laneDDensity: 38,
    hasEmergencyVehicle: true,
    emergencyLane: 'B',
    emergencyVehicleType: 'Ambulance'
  },
  {
    id: "sc-03",
    title: "Scenario Gamma: Southbound Heavy Flow",
    description: "Lane C (Southbound) reaches 85% density during afternoon rush. Other lanes show moderate volumes. Signal solver must balance timings dynamically.",
    laneADensity: 40,
    laneBDensity: 48,
    laneCDensity: 85,
    laneDDensity: 30,
    hasEmergencyVehicle: false,
    emergencyLane: null
  },
  {
    id: "sc-04",
    title: "Scenario Delta: Westbound Siren Priority",
    description: "An emergency responder fire truck approaches on Lane D (Westbound). Immediate phase lock to Westbound required, overriding general queue density scores.",
    laneADensity: 65,
    laneBDensity: 70,
    laneCDensity: 30,
    laneDDensity: 40,
    hasEmergencyVehicle: true,
    emergencyLane: 'D',
    emergencyVehicleType: 'Fire Truck'
  },
  {
    id: "sc-05",
    title: "Scenario Epsilon: Balanced Junction Inflow",
    description: "All four directions report heavy traffic (70-80% density). The CV scheduling engine must execute millisecond-precision phasing based on relative counts.",
    laneADensity: 72,
    laneBDensity: 78,
    laneCDensity: 68,
    laneDDensity: 75,
    hasEmergencyVehicle: false,
    emergencyLane: null
  }
];
