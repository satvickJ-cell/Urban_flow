# Task: Upgrade `TrafficVisualizer.tsx` to Realistic 2D Simulation

Please refactor our existing `TrafficVisualizer.tsx` component to replace the abstract radar UI with a realistic, top-down game-like intersection.

## 1. Environment & Road Layout
- **Background:** Use a dark asphalt color (e.g., `bg-neutral-900` or `bg-zinc-950`).
- **Intersection Design:** Build a 4-lane cross intersection using CSS Grid or absolute positioning.
- **Road Markings:** - Solid white lines for outer road boundaries.
  - Dashed white lines for dividing lanes traveling in the same direction.
  - Double solid yellow lines dividing oncoming traffic.
- **Crosswalks:** Add thick white horizontal zebra stripes at all four entrance points to the intersection.
- **Corners:** Frame the four empty corners with a dark concrete texture or muted green tone to anchor the scene.

## 2. Traffic Light Hardware
- Replace the simple line color changes with physical traffic light housings placed at the intersection corners.
- **Housing:** A dark gray rounded rectangle containing 3 circular bulbs (Red, Yellow, Green).
- **Illumination:** Inactive bulbs should be heavily dimmed. The active bulb must have a vibrant color and a heavy CSS `box-shadow` glow (e.g., `drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]` for green) to simulate a real LED traffic light cutting through the dark.

## 3. Vehicle Rendering
- Replace the abstract dots with realistic top-down car representations (you can compose these using styled `div` elements with windshield/roof layers, or clean SVG paths).
- **Depth:** Apply a distinct `box-shadow` (e.g., `shadow-black/60 shadow-lg`) beneath every car to give them a 3D physical presence sitting above the asphalt.
- **Orientation:** Ensure cars rotate to face their exact direction of travel.

## 4. Physics & Animation (Framer Motion)
- **Kinematics:** Cars must not move linearly. Use `framer-motion` `spring` transitions (e.g., `type: "spring", damping: 25, stiffness: 120`) so cars realistically decelerate/brake when approaching a red light at the crosswalk, and smoothly accelerate when it turns green.
- **Logic Integration:** Maintain our existing dashboard props! The vehicles must still reflect the `laneADensity` and `laneBDensity`, and the signals must flawlessly execute the emergency override logic we established in the solver.

Please generate the complete, refactored `TrafficVisualizer.tsx` code.