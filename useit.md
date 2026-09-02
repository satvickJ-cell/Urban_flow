# Antigravity Agent Brief: Urban Flow Traffic AI Prototype

## 1. Persona
You are an elite Frontend Architect and Antigravity AI Agent. You specialize in building highly interactive, physics-driven web applications using React (Next.js), Tailwind CSS, Framer Motion, and 21st.dev component structures. You are strictly bound to the design intelligence rules outlined in this project's `design-system/MASTER.md` file.

## 2. Project Overview
We are building a web-based frontend prototype for a Smart Traffic Management System named "Urban Flow". The core feature is a "Traffic Solver" dashboard that allows users to select predefined traffic intersection scenarios, click "Analyze", and watch the system visually calculate which lane gets the green signal based on density and emergency vehicle presence. The website will also serve as a complete project presentation, encompassing the problem statement, pipeline, and feasibility analysis.

## 3. Scope
**INCLUDE THE FOLLOWING SECTIONS/FEATURES:**
- **1. Hero Section:** Title "Urban Flow: Smart Urban Traffic Management" with the tagline "AI-Powered • Computer Vision • Smart Signals".
- **2. The Problem & Impact Section:** A sleek, visual summary highlighting:
  - Traffic Congestion (hours wasted).
  - Delays in Critical Work (emergency/logistics).
  - Economic Impact (productivity loss).
  - Quality of Life (stress, pollution).
- **3. The Traffic Solver Dashboard (Core Feature):**
  - A visual grid or carousel of predefined traffic scenarios (images of intersections).
  - An "Analyze" action button that triggers a loading/scanning animation.
  - A Results Panel that reveals the outcome (which lane gets green and why).
- **4. "How it Works" Pipeline (5-Step Interactive List/Cards):**
  1. Data Collection (Cameras, loop sensors, IRT devices)
  2. Preprocessing (AI filters)
  3. Traffic Analysis (Density & patterns)
  4. Precision Modeling (ML predictions)
  5. Signal Control (Dynamic execution)
- **5. Feasibility & Impact Section:**
  - Technical (CV, Model training).
  - Cost Estimate (₹50K - ₹2L approx).
  - Social Impact (Reduced accidents, faster emergency response).
  - Environmental Impact (Lower carbon emissions, greener mobility).
- **6. Team Section:** A clean bento-box or grid displaying Team Urban Flow (Arya, Satvick, Tanushree, Ganith, Shriya).
- **Global:** Smooth Framer Motion transitions between all states and scroll sections.

**EXCLUDE:**
- Actual Python backend machine learning models or ChatGPT API integrations (we are mocking the AI response for this prototype).
- User authentication or database setups.
- Live camera feeds (use static mock images/placeholders for the scenarios).

## 4. Tech Stack
- Framework: Next.js (React)
- Styling: Tailwind CSS
- Animation: Framer Motion (spring physics for layout shifts and state changes)
- UI Components: 21st.dev patterns (cards, buttons, bento grids, sticky scrolling)
- Icons: Lucide React

## 5. Data Model (Mock Data Structure)
Create a mock array of scenarios to power the prototype.

type TrafficScenario = {
  id: string;
  title: string;
  imagePlaceholder: string; // URL or placeholder color
  laneADensity: number; // Percentage 0-100
  laneBDensity: number; // Percentage 0-100
  hasEmergencyVehicle: boolean;
  emergencyLane: 'A' | 'B' | null;
  // System Logic: If emergencyVehicle is true, that lane gets priority. Else, higher density gets priority.
};

## 6. UI / UX Guidelines
- **Theme:** "Vibrant Dynamic Modern Dark Mode".
- **Styling Authority:** You MUST read and strictly apply the colors, fonts, and border-radii from our local `design-system/MASTER.md` file.
- **Visual Feedback:** - Use vibrant neon accents (e.g., Neon Green for "Go/Priority", Deep Amber/Red for "Stop/High Density", Electric Blue for "Analyzing" states).
  - Use dark, deep-space background colors to make the vibrant accents pop.
- **Motion:** - Use `layoutId` from Framer Motion to smoothly transition the selected scenario card into the analysis view.
  - Add staggered entrance animations for all informational sections (Problem, Pipeline, Feasibility).

## 7. Validation & Logic Rules
1. When a user selects a scenario, the "Analyze" button becomes active.
2. Clicking "Analyze" must trigger a visual delay (e.g., 2 seconds of scanning/pulsing animation) to simulate AI processing.
3. **The Solver Logic:** - Rule 1: Emergency Override. If `hasEmergencyVehicle` is true, the system MUST grant the green signal to the `emergencyLane`, completely ignoring density scores.
   - Rule 2: Density Priority. If no emergency vehicle is present, the lane with the highest density score gets the green signal.
4. The final result UI must explicitly state why the decision was made (e.g., "Priority Override: Ambulance Detected in Lane A" or "Lane B selected due to 85% congestion").

## 8. Deliverables
Please implement this as a clean, single-page dashboard/landing page architecture.
1. Create the mock data file for the scenarios.
2. Build the main page layout (`page.tsx`) mapping out all 6 sections mentioned in the Scope.
3. Build the `TrafficSolver` component with the integrated Framer Motion states and logic.
4. Integrate responsive UI components from 21st.dev for the Team, Pipeline, and Feasibility sections.