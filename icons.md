 # Task: Advanced Polish for `TrafficVisualizer.tsx` (Orientation, Realism, and Micro-Animations)

The intersection geometry and layout are now correctly centered, but we have a critical bug: all vehicles are facing North (the same direction), causing them to slide unnaturally when moving in other directions. Additionally, the asset designs and animations look too basic. 

Please entirely refactor the vehicle positioning, rendering logic, and Framer Motion configurations inside `TrafficVisualizer.tsx` to achieve the following level of realism:

## 1. Absolute Directional Orientation (Fixing the Heading Bug)
- Every vehicle MUST face the exact direction of its lane's traffic flow. Apply hard-coded CSS rotation transforms based on the spawning lane:
  - **Southbound traffic (moving top to bottom):** Rotate 180 degrees (`rotate-180`).
  - **Northbound traffic (moving bottom to top):** Rotate 0 degrees (`rotate-0`).
  - **Eastbound traffic (moving left to right):** Rotate 90 degrees (`rotate-90`).
  - **Westbound traffic (moving right to left):** Rotate 270 degrees (`rotate-270`).
- Ensure all directional structural logic maps perfectly so headlights are in the front and taillights are in the back.

## 2. High-Fidelity Custom Vehicle Micro-Details
Instead of flat rectangles, compose detailed game-like vehicles using layered Tailwind elements and pseudo-elements:
- **Ambulance:** Bright white body. Add thin red running stripes on the sides, a dark gloss windshield, a clear red cross badge, and a high-intensity dual-color (Red & Blue) split siren bar that flashes aggressively (`animate-[pulse_0.4s_infinite_alternate]`).
- **Car:** A sleek orange/yellow chassis. Add front white LED headlight points, red rear taillight points, side-view mirrors, and a distinct glass sunroof panel layer.
- **Bike:** Red or sport-colored ultra-narrow frame. Visibly draw the front chrome handlebars, the distinct circular shape of the rider's helmet, and subtle tire edges poking out from the front and back.
- **Bus:** Bright yellow massive transit frame. Segment the roof line, add distinct dark side-window panels, a large panoramic front windshield, and white roof-marker lights.

## 3. Game-Like Kinematics & Brake Micro-Interactions
- Modify the `framer-motion` properties to move away from rigid linear speeds. Use realistic deceleration curves when stopping at red lights:
  - `type: "spring", stiffness: 45, damping: 15, mass: 1.2` for heavier vehicles (Buses/Ambulances) to give them noticeable inertia.
  - `type: "spring", stiffness: 70, damping: 18` for Cars and Bikes for quicker, snappier braking.
- **Dynamic Brake Lights:** When a vehicle's motion state changes from moving to stopping/stopped, dynamically toggle the background color of its rear taillight dots to an intense, glowing red shadow (`shadow-[0_0_8px_#ef4444]`) to simulate brake application!

## 4. Environment Polish
- Add subtle shadow layers beneath the crosswalk lines and traffic poles to blend them into the asphalt.
- Ensure the lane queue offsets are mathematically locked so vehicles line up bumper-to-bumper behind the zebra line without overlapping or shaking.

Please regenerate the complete, updated `TrafficVisualizer.tsx` file with these high-end rendering features.

# CRITICAL COMPONENT OVERHAUL: Fix Heading Vectors, Balance All 4 Lanes, and Maximize Realism

We need to fix two critical flaws in our current `TrafficVisualizer.tsx` component:
1. **The Heading Bug:** Vehicles are still spawning or sliding facing the incorrect direction instead of rotating to align flawlessly with the lane vector they are traveling on.
2. **The Lane Spawning Imbalance:** The system is only generating traffic animations for Lane A and Lane B. Lanes C and D are completely dead. We need an equal probability distribution across all 4 lanes (A, B, C, D) so they all actively participate in traffic density and signal transitions.

Please completely refactor `TrafficVisualizer.tsx` using the following technical specifications:

## 1. Equal-Chance 4-Lane Spawning Engine (A, B, C, D)
- Overhaul the internal state/simulation loop. Expand your local mock tracking to handle four distinct lane datasets:
  - **Lane A (Northbound)**
  - **Lane B (Eastbound)**
  - **Lane C (Southbound)**
  - **Lane D (Westbound)**
- Ensure the vehicle generation algorithm gives a mathematically **equal probability** (25% chance per lane) for new vehicles to spawn as cars, bikes, buses, or ambulances.
- Tie these four lanes cleanly into the overarching signal logic so the `TrafficSolver` prioritizes whichever lane holds an active ambulance override or the highest general vehicle density among all 4 axes.

## 2. Dynamic 360-Degree Heading Vectors
- Stop using uniform rotation values. Every vehicle must look like it is driving forward naturally down its lane. Apply these explicit CSS rotations:
  - **Northbound Vehicles (moving Bottom to Top):** Rotate 0 degrees (`rotate-0`), matching vertical orientation.
  - **Southbound Vehicles (moving Top to Bottom):** Rotate 180 degrees (`rotate-180`), pointing straight down.
  - **Eastbound Vehicles (moving Left to Right):** Rotate 90 degrees (`rotate-90`), pointing straight right.
  - **Westbound Vehicles (moving Right to Left):** Rotate 270 degrees (`rotate-270`), pointing straight left.
- Align all vehicle detailing so that headlights lead forward and brake taillights face backward along these exact angular paths.

## 3. High-Fidelity Asset Enhancements
Refine the inline Tailwind asset blueprints to look incredibly polished and game-like:
- **Ambulance:** A bright white frame with distinct side red stripes, a glossy tinted blue front windshield, a red medical cross emblem on the roof, and a dual-strobe (Red & Blue) emergency light bar flashing rapidly (`animate-[pulse_0.3s_infinite_alternate]`).
- **Car:** A vibrant orange/yellow sports car profile with crisp white front headlights, side-view mirrors, and a distinct glass sunroof pane.
- **Bike:** An ultra-narrow chassis revealing detailed front chrome handlebars and a clear circular helmet design for the rider.
- **Bus:** A massive, elongated yellow transit vehicle block twice the length of a standard car, complete with dark passenger window grids along the side panels.

## 4. Advanced Braking Kinematics (Framer Motion)
- Use custom spring physics tailored to vehicle mass to make deceleration feel ultra-realistic:
  - Heavier vehicles (Buses & Ambulances): `type: "spring", stiffness: 40, damping: 20, mass: 1.5` for slow, heavy braking inertia.
  - Light vehicles (Cars & Bikes): `type: "spring", stiffness: 75, damping: 15` for snappy, responsive stops.
- **Dynamic LED Taillights:** When a vehicle enters a stopped or deceleration state at a red light, dynamically toggle its rear tail markers to a high-intensity glowing red shadow accent (`shadow-[0_0_12px_rgba(239,68,68,1)]`).
- Keep the lane queue spacing mathematically absolute so cars line up bumper-to-bumper behind the crosswalk stripes without overlapping.

Please overwrite `TrafficVisualizer.tsx` with this complete, high-fidelity production file.