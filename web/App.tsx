import React from 'react';

// Helper to generate URL-friendly IDs
const slugify = (text: string) => 
    text.toLowerCase()
        .replace(/<[^>]+>/g, '') 
        .replace(/[^\w\s-]/g, '') 
        .trim()
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');

// --- ICON COMPONENTS ---
const PaperFileIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
        <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
    </svg>
);

const BracesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/>
        <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>
    </svg>
);

const NewspaperIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 18h-5"/><path d="M18 14h-8"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/>
    </svg>
);


const PenToolIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/></svg>
);

const ZapIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>
);

const CpuIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>
);

const RadicalIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21"/></svg>
);

const FlaskConicalIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/></svg>
);

const LibraryBigIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/></svg>
);

const ApiIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m12.99 6.74 1.93 3.44"/><path d="M19.136 12a10 10 0 0 1-14.271 0"/><path d="m21 21-2.16-3.84"/><path d="m3 21 8.02-14.26"/><circle cx="12" cy="5" r="2"/>
    </svg>
);

const DocsIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="m5 16-3 3 3 3"/><path d="m9 22 3-3-3-3"/>
    </svg>
);

const PhilosophyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/></svg>
);

const RoadmapIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>
);

const GlassesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="6" cy="15" r="4"/>
        <circle cx="18" cy="15" r="4"/>
        <path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/>
        <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/>
        <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2"/>
    </svg>
);

const KeyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>
);

const TelescopeIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/></svg>
);

const TrophyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/></svg>
);

const LandmarkIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></svg>
);

const SparklesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>
);

const GemIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/></svg>
);

// --- DATA DEFINITIONS ---

const featuresData = [
  {
    title: 'Non-Linear Historical Mapping',
    description: 'The model proposes representing time not as a unidirectional line, but as an Archimedean spiral. This structure allows for the overlay and analysis of recurring historical patterns, identifying "temporal echoes" that connect events distant in time. This perspective offers an analytical tool for examining the cyclicity of social phenomena and their manifestations in different historical contexts.',
  },
  {
    title: 'Quantitative Event Assessment',
    description: "This feature introduces the Integral Event Valuation Structure (EVEI), a mechanism for assigning a numerical value to the relevance of any historical event. Unlike qualitative methodologies, the EVEI integrates objective factors to measure an event's impact. Its value is modulated by the Tetrasociohistorical Context (CTH), which allows for discerning how the macroscopic conditions of an era influence the significance of events.",
  },
  {
    title: 'Simulation of Historical Scenarios',
    description: "The system does not focus on deterministic future prediction but on generating a Eventual Spectrum Projection (PEE). By identifying patterns and calibrating the CTH, the model projects a range of possible futures, each with an associated probability. This provides a tool for scenario simulation and the strategic evaluation of a social system's potential trajectories.",
  },
  {
    title: 'Decomposition of Historical Context',
    description: "The model allows for an analytical decomposition of any historical moment into its four fundamental components: the economic state, the social structure, demographic dynamics, and environmental conditions. This functionality provides a deep and structured understanding of the underlying causes of events, revealing how the interactions between these factors create the conditions for stability or change.",
  },
  {
    title: 'Universal Pre-Calculated Dataset',
    description: "New in v4.2. A universal corpus of 12,000 large-scale events and 12,000 historical characters (tokens) spanning more than 5,100 years across six canonical epochs: Bronze & Iron Age, Classical Antiquity, Medieval, Early Modern, Modern and Contemporary. Every record carries its full E, S, A, P dimensions, the five-phase CTH trajectory, ΔCTH, EVEI, ultraCTH and Token Dynamics (TIS / TIM), generated deterministically by the CTH engines from calibrated epoch profiles and available in CSV and JSON.",
  },
  {
    title: 'Empirical Event Projection (EPE)',
    description: "New in v4.2. The Empirical Probabilistic Event Estimation engine locates the current event in its life cycle (Antecedent, Prelude, During, Transition, Final) by searching historical precedents with the same CTH and EVEI profile inside a tolerance band. From them it builds a bifurcated forecast: the probability of Systemic Collapse P(CMN) versus Adaptive Transformation P(RMD), the typical ΔCTH shift and drawdown of each branch, the estimated realization window, the immediate triggers and a resilience diagnostic.",
  },
  {
    title: 'Historical Analog Matching',
    description: "New in v4.2. A vectorized, in-memory similarity search across the 12,000 events and 12,000 characters returns the closest precedents in milliseconds. Matching is filtered by event property, so wars are compared with wars, financial shocks with financial shocks and technological shifts with technological shifts. The analogs automatically enrich every prediction with Temporal Equivalence (ET), Temporal Echoes and leadership archetypes, without manual selection by the analyst.",
  },
].map(f => ({ ...f, id: `feature-${slugify(f.title)}` }));

const valuesConcepts = [
  { name: 'CTH (Tetrasociohistorical Context)', description: 'Quantitative index that evaluates the historical, social, economic, demographic, and population conditions framing an event.' },
  { name: 'CTH ultra', description: 'Unified systemic aggregate that executes the final probabilistic convergence of all contextual variables, establishing the definitive resolution of an event\'s occurrence.' },
  { name: 'ΔCTH (Variation of Tetrasociohistorical Context)', description: 'Measure of the transformation of the sociohistorical context induced by an event over time.' },
  { name: 'EVEI (Integral Event Valuation Structure)', description: 'Methodology for quantifying the emotional impact and thematic relevance of an event.' },
  { name: 'FP (Potential Factor)', description: 'Historical figure or event that influences the development of a tetrasociohistorical event.' },
  { name: 'Constructor', description: 'Structural unit representing a historical figure or event that influences the dynamics of a tetrasociohistorical event.' },
  { name: 'Inactive Constructor', description: 'Structural unit representing a historical figure or event that does not influence the dynamics of a tetrasociohistorical event.' },
  { name: 'Temporal Echo', description: 'Pattern of repetition of events or trends over time.' },
  { name: 'PEE (Eventual Spectrum Projection)', description: 'Projection of the possible trajectories and future consequences of an event.' },
  { name: 'CMN (Minimum Necessary Change)', description: 'Tipping point in the evolution of an event where a significant alteration in its trajectory occurs.' },
  { name: 'RMD (Maximum Desired Outcome)', description: 'Optimal future scenario toward which the evolution of an event is directed.' },
  { name: 'MAE (Mean Absolute Error)', description: 'Average deviation between the model\'s predicted CTH Ultra and the observed historical outcome. Lower values indicate higher predictive accuracy and better calibration of the CTH system.' },
  { name: 'Alphabreak', description: 'Critical threshold of systemic rupture indicating a non-linear inflection point in the event\'s trajectory.' },
  { name: 'Pantemporal', description: 'Measure of temporal coherence and stability across phases, determining the predictability of the event\'s trajectory.' },
  { name: 'EPE (Empirical Probabilistic Event Estimation)', description: 'Empirical projection that estimates the life-cycle phase of an event and the probabilities of its CMN and RMD branches from historical precedents sharing the same CTH and EVEI profile.' },
  { name: 'Life-Cycle Phase', description: 'Position of an event within its five-stage cycle (Antecedent, Prelude, During, Transition, Final), expressed as a probability distribution derived from its historical analogs.' },
  { name: 'ET (Temporal Equivalence)', description: 'Contextual divergence between the present indicators and their historical analogs: ET = Mean(|CTH_i − CTH_actual|) × 100. Lower values mean more equivalent conditions.' },
  { name: 'PCN (Percentage of Black Swans)', description: 'Latent risk of a disruptive outcome outside observed historical patterns, derived from the Disruptive Potential Index IPD = w_ppi·PPI + w_iec·|IEC − 0.5| + w_vvc·VVC.' },
  { name: 'Rotation Margin', description: 'Exact temporal offset (in years) between an event and its strongest Temporal Echo, used to detect cyclical civilizational resonances.' },
  { name: 'Temporal Spectrum', description: 'Projected trajectory fan from T+0 to T+3 for the CMN and RMD branches, with an estimate of the next critical inflection window.' },
  { name: 'TIS / TIM (Token Impact Score / Multiplier)', description: 'TIS measures the systemic weight of an individual actor from eight attributes; TIM applies that weight, according to the actor\'s role, to Foundation, Dynamics and Chaos risks.' },
  { name: 'Mule Clause', description: 'Flag raised when a single actor\'s dominance exceeds the threshold of macro predictability, so the individual outweighs the aggregate forces.' },
].map(c => ({ ...c, id: `core-values-${slugify(c.name)}` }));

const sequenceConcepts = [
  { name: 'Sequence Graph', description: 'Visual representation of the temporal sequence of events, using a concept similar to the Archimedean spiral to visualize events in a cyclical system.' },
  { name: 'Temporal Sequence', description: 'Study and analysis of events and occurrences over time and how they relate to one another.' },
  { name: 'Direct Sequence', description: 'Sequence of events that follows a linear and ordered pattern.' },
  { name: 'Alternate Sequence', description: 'Sequence of events that develops differently from the direct or transversal sequence, influenced by events from other sequences.' },
  { name: 'Transversal Sequence', description: 'Sequence of events that interacts with the direct sequence, influencing and being influenced by it, without strictly following a linear order.' },
].map(c => ({ ...c, id: `core-sequence-${slugify(c.name)}` }));

const analysisConcepts = [
  { name: 'Historical Metaperspectivism', description: 'Approach that considers history as a constantly evolving construction influenced by diverse perspectives.' },
  { name: 'Level 0 of Historical Metaperspectivism: Historical Intangibility', description: 'History is inherently unknowable in its entirety due to its past nature and the intricate complexity of interwoven events.' },
  { name: 'Level 1 of Historical Metaperspectivism: Historical Interpretation', description: 'Individuals or groups make sense of history through subjective cultural lenses and reference frameworks, shaping their understanding.' },
  { name: 'Level 2 of Historical Metaperspectivism: Historical Exaltation', description: "Specific historical elements are emphasized or altered to reinforce a population's cultural identity, influencing external perceptions." },
  { name: 'Level 3 of Historical Metaperspectivism: Historical Overexposure', description: 'History is manipulated or overexploited for political, economic, or social purposes, leading to biased or distorted interpretations of events.' },
  { name: 'Utopian Value', description: 'Driving force that motivates the pursuit of new perspectives or levels of historical understanding that are fairer and more beneficial.' },
  { name: 'Dystopian Value', description: 'Force that resists any change or transformation that could alter the established values at a given level of historical metaperspectivism.' },
  { name: 'Active Perspectivist', description: 'Individual or group that creates and disseminates a new historical perspective.' },
  { name: 'Passive Perspectivist', description: 'Individual or group that accepts and adopts the perspective created by an active perspectivist.' },
].map(c => ({ ...c, id: `core-analysis-${slugify(c.name)}` }));

const coreConceptCategories = [
    { id: 'core-category-values', title: 'Values', concepts: valuesConcepts },
    { id: 'core-category-sequence', title: 'Sequence', concepts: sequenceConcepts },
    { id: 'core-category-analysis', title: 'Analysis', concepts: analysisConcepts },
];

const theoryConceptsData = [
  {
    title: "CTH",
    content: `The Tetrasociohistorical Context (CTH) is a quantitative index designed to evaluate the historical, social, economic, demographic, and population conditions surrounding an event at a specific moment, providing a measure of the sociohistorical environment in which the event occurs.
    
This index is based on the premise that an event's relevance cannot be fully understood without considering the context in which it develops, as factors like economic stability, social cohesion, demographic dynamics, and population density influence the magnitude of its impact. The CTH is constructed from four main dimensions: Historical epoch (E), Social range (S), age range (A), and Population range (P), each represented by specific indicators reflecting environmental conditions.

To calculate the CTH, historical data is collected, including metrics such as GDP per capita, Gini inequality index, number of relevant political events, average income, literacy rate, life expectancy, birth rate, population density, and urbanization rate. This data is organized into the four aforementioned dimensions and normalized to ensure each indicator contributes proportionally to the final index.`,
  },
  {
    title: "EVEI",
    content: `The Integrated Event Valuation Structure (EVEI) is a methodological framework designed to quantify the significance of historical events. Its primary purpose is to overcome the inherent subjectivity of historical analysis by providing an objective measure of an event's relevance, considering both its intrinsic characteristics and the environment in which it occurs. In essence, the EVEI seeks to answer why certain events have a more profound impact than others.

The EVEI is based on the premise that no event exists in a vacuum. Its importance is intrinsically linked to the historical, social, and economic context that surrounds it. To this end, the model uses a "thermometer" for history, known as the Tetrasociohistorical Context Index (CTH), which evaluates the macroscopic conditions of an era. This means that the same event, such as a protest, would have a significantly higher EVEI value if it occurred during a period of high social tension (high CTH) than if it happened during a time of great stability (low CTH).

Finally, the EVEI integrates this context with a set of indicators that measure the nature of the event itself, such as the magnitude of participation, the degree of political consensus, and its long-term transformative potential. By combining these elements in a weighted manner, the EVEI generates a numerical value that represents a comprehensive and holistic measure of an event's historical transcendence. This approach allows for robust comparison and a deeper analysis of historical dynamics.`
  },
  {
    title: "Constructor",
    content: `is the fundamental structural unit within a tetrasociohistorical analysis. It represents a historical entity, whether a character (Human Factor - HF) or an event (Eventual Factor - EF), and its primary function is to configure the emotional, thematic, and contextual dynamics of an event within a specific temporal phase. Each Constructor is defined through a numerical embedding, a vector that encapsulates its impact and its relationship to the main event. This quantitative representation allows characters and events to be treated as "pieces" that, by interacting, construct the historical narrative.

The embedding of a Constructor is composed of several key dimensions. The EVEI measures the Constructor's emotional impact within its phase, reflecting feelings like fear or hope that it generated. The CTH evaluates the Constructor's thematic relevance to the main event, indicating how connected it is to the central narrative. Specific attributes, such as leadership or scale, are added to detail its inherent characteristics, along with an indicator of the temporal phase to which it belongs.

The importance of Constructors lies in their ability to model the historical narrative computationally. By correlating the embeddings of Constructors within the same phase, it is possible to quantify narrative cohesion and the intensity of historical dynamics. This interaction generates the Phase's Potential Factors (PF), which measure the emotional and thematic "pressure" or "trend." Inspired by advanced language models, this approach allows for a multi-level analysis of historical sequences, enabling the possibility of identifying predictive patterns and quantifying causal relationships in the past.`
  }
];

const theoryConcepts = theoryConceptsData.map(c => ({...c, id: `theory-${slugify(c.title)}`}));


const codeDocs = [
  {
    title: "Predictive Logic Engine (Core.js)",
    subtitle: "The core computational and data processing unit",
    paragraph: "This module acts as the central orchestrator and final synthesizer of the CTH psychohistorical framework. It coordinates six specialized analysis engines plus the Token Dynamics Engine, performs weighted ultra-synthesis of their outputs, applies conditional deep-zoom Monte Carlo refinement in high-uncertainty scenarios, and delivers the definitive result: the ultraCTH score (0.00–1.00), RMD/CMN verdict, certainty bracket, AlphaBreak status, Mule Clause flag, reflexivity penalty and population modulation. All simulation uses deterministic trigonometric noise tied to the event parameters (zero Math.random()), so every prediction is reproducible and verifiable through its SHA-256 hash."
  },
  {
    title: "Data Ingestion Interface (Bridge.js)",
    subtitle: "The layer for receiving and structuring input information",
    paragraph: "This module is the multi-context manager and adapter layer between any structured input and the prediction core. Through the IDataAdapter interface it accepts raw data of any shape, registers multiple analysis contexts with their own Policy, switches between them and executes single or batch predictions (runFullPrediction / predictMultiContext). It manages causal chains, so a child event registered with causal_parent_id inherits attenuated stress from its parent with exponential decay, and since v4.2 it automatically enriches each context with historical analogs from the dataset. It returns clean, API-ready result objects with a SHA-256 hash for full reproducibility."
  },
  {
    title: "EPE Projection Engine (cth-epe-engine.js)",
    subtitle: "Empirical Probabilistic Event Estimation · new in v4.2",
    paragraph: "calculateEPE() searches the 12,000-event corpus for precedents sharing the current CTH and EVEI profile within a tolerance band, filtered by event category. From those precedents it derives the life-cycle phase distribution (Antecedent, Prelude, During, Transition, Final), the bifurcated CMN vs RMD projection with probabilities, typical ΔCTH shifts, drawdowns, realization timeframes and triggers, and the advanced indices: Temporal Equivalence (ET), Percentage of Black Swans (PCN via IPD), Temporal Echo with Rotation Margin, and the Temporal Spectrum fan from T+0 to T+3."
  },
  {
    title: "Historical Analog Matcher (cth-analog-matcher.js)",
    subtitle: "Vector similarity search over events and tokens · new in v4.2",
    paragraph: "findEventAnalogs() ranks the closest historical precedents using a weighted Euclidean distance over the four CTH dimensions and the kinetic indices (CTH, ΔCTH, EVEI, Black Swan). findCharacterAnalogs() does the same for historical actors across eight attributes plus TIS, identifying leadership archetypes and Mule Clause risk. enrichEventWithAnalogs() fills macro_context.historical_analogs so the Bridge and the Master Predictor use them without manual work."
  },
  {
    title: "Universal Dataset (dataset/)",
    subtitle: "12,000 events + 12,000 characters across 6 epochs",
    paragraph: "Pre-calculated corpus organised by epoch, with master tables in CSV and JSON and a Node.js query API (getEvents, getCharacters, loadEpoch, getDatasetSummary). Each event includes its E, S, A, P sub-metrics, the five-phase CTH trajectory, ΔCTH, EVEI, ultraCTH, RMD/CMN verdict, certainty bracket and engine risks; each character includes role, eight actor attributes, TIS, TIM multipliers and Mule Clause flag. The whole corpus is regenerated deterministically with npm run generate:dataset."
  },
  {
    title: "Policy System (cth-policy-variants.js)",
    subtitle: "Versioned, distributable analytic assumptions",
    paragraph: "All weights, thresholds and constants live in Policy objects instead of the kernel. Five specialised lenses are included (General, Geopolitical, Economic, Technological and Revolutionary), and the bridge exposes compare(), sensitivityAnalysis(), calibrate() and optimizePolicy() to measure and tune them reproducibly across analytical schools."
  },
  {
    title: "Validation Suite (cth-validation.js)",
    subtitle: "Out-of-sample testing and pre-registered predictions",
    paragraph: "Leave-one-out and k-fold validation, trivial baselines, skill contribution and cross-era transfer over a 32-event universal benchmark corpus (−3100 → 2020), run with npm run validate. It is complemented by a SHA-256 pre-registered prediction ledger, an endogenous EVEI estimator, real data adapters (TimeSeries, CSV, Snapshot) and a Python port with JS↔Python parity Δ = 0.000000."
  }
];

const codeDocsDataWithIds = codeDocs.map(doc => ({
    ...doc,
    id: `code-doc-${slugify(doc.title)}`
}));

const bibliographyText = `Aveni, A. F. (2002). 
Empires of time: Calendars, clocks, and cultures. University Press of Colorado. 
Relevance: Supports your reference to ancient cyclical calendars and the Antikythera mechanism, grounding the cyclical time concept in anthropological and historical context.

Campbell, J. (2008). 
The hero with a thousand faces (3rd ed.). New World Library. 
Relevance: Provides mythological insights into recurring patterns, complementing Eliade's archetypes and supporting your cyclical framework.

Eliade, M. (1954). 
The myth of the eternal return: Archetypes and repetition. Princeton University Press. 
Relevance: Central to your cyclical time concept, offering a philosophical foundation for historical recurrence.

Foster, I., Ghani, R., Jarmin, R. S., Kreuter, F., & Lane, J. (Eds.). (2021). 
Big data and social science: Data science methods and tools for research and practice (2nd ed.). CRC Press. 
Relevance: Supports your framework's use of large-scale socioeconomic and demographic datasets, aligning with the AI-enhanced predictive approach.

Hall, M. P. (2003). 
The secret teachings of all ages (Reader's ed.). TarcherPerigee. 
Relevance: Provides esoteric insights into ancient temporal systems, supporting your reference to cyclical calendars.

Hamilton, J. D. (1994). 
Time series analysis. Princeton University Press. 
Relevance: Grounds your framework's mathematical projections, particularly for temporal analysis and forecasting future events.

Jaspers, K. (2010). 
The origin and goal of history. Routledge. 
Relevance: Offers a philosophical perspective on historical development, complementing your framework's aim to model historical trajectories.

Meadows, D. H. (2008). 
Thinking in systems: A primer. Chelsea Green Publishing. 
Relevance: Supports the systemic approach of your EVEI and CTH metrics, emphasizing complex social dynamics.

Mitchell, M. (2019). 
Artificial intelligence: A guide for thinking humans. Farrar, Straus and Giroux. 
Relevance: Provides a foundation for AI's role in predictive modeling, aligning with your framework's use of LLMs and large-scale data.

Nietzsche, F. (2006). 
Thus spoke Zarathustra. (A. Del Caro & R. Pippin, Eds.). Cambridge University Press. 
Relevance: Supports your cyclical time concept through Nietzsche's idea of eternal recurrence.

Postman, N. (2005). 
Amusing ourselves to death: Public discourse in the age of show business (20th anniversary ed.). Penguin Books. 
Relevance: Relevant for discussing media influence in your CTH indicators (e.g., media impact in EVEI calculations).

Roob, A. (2014). 
Alchemy & mysticism. Taschen. 
Relevance: Offers historical context for ancient cyclical worldviews, supporting your framework's philosophical roots.

Spengler, O. (2006). 
The decline of the West. (A. Helps & H. Werner, Eds.). Oxford University Press. 
Relevance: Provides a cyclical theory of civilizations, reinforcing your framework's historical pattern analysis.

Taleb, N. N. (2010). 
The black swan: The impact of the highly improbable (2nd ed.). Random House. 
Relevance: Supports your framework's incorporation of uncertainty (e.g., ±10% in EVEI calculations) and handling of unpredictable events.

Tanaka, M., & Saito, T. (2020). 
Grand visual history of philosophy. Pie International. 
Relevance: Provides a broad philosophical context for your framework, linking thinkers like Jaspers and Nietzsche.`;

const bibliographyEntries = bibliographyText.trim().split(/\n\n+/).map(entry => {
    const [citationPart, relevancePart] = entry.split('Relevance:');
    
    const citationLines = citationPart.trim().split('\n');
    const author = citationLines[0].trim();
    const restOfCitation = citationLines.slice(1).join(' ').trim();

    let title = '';
    let publisher = '';

    // Regex to find the split point between title and publisher.
    // It looks for a period followed by a space and a capital letter, which typically marks the start of the publisher.
    const splitRegex = /\.\s(?=[A-Z]|\()/;
    const match = restOfCitation.match(splitRegex);

    if (match && match.index !== undefined) {
        const splitIndex = match.index + 1; // Split after the period
        title = restOfCitation.substring(0, splitIndex);
        publisher = restOfCitation.substring(splitIndex);
    } else {
        // Fallback for cases where the pattern doesn't match (e.g., no publisher).
        title = restOfCitation;
    }

    return {
        author,
        title: title.trim(),
        publisher: publisher.trim(),
        relevance: relevancePart ? relevancePart.trim() : ''
    };
});


// Main sections for navigation and page structure
interface ConceptLink {
    id: string;
    title: string;
}

interface CategoryLink {
    id: string;
    title: string;
    concepts?: ConceptLink[];
}

interface SectionLink {
    id: string;
    title: string;
    icon?: React.FC<{ className?: string }>;
    categories?: CategoryLink[];
}

const docsCategories = [
    { id: 'docs-overview', title: '1. Overview' },
    { id: 'docs-architecture', title: '2. Architecture' },
    { id: 'docs-installation', title: '3. Installation' },
    { id: 'docs-quickstart', title: '4. Quick Start' },
    { id: 'docs-public-api', title: '5. Public API' },
    { id: 'docs-schema', title: '6. Schema' },
    { id: 'docs-advanced', title: '7. Advanced Usage' },
    { id: 'docs-epe', title: '8. EPE & Analogs' },
    { id: 'docs-status', title: '9. Status Codes' },
    { id: 'docs-limitations', title: '10. Limitations' },
    { id: 'docs-solutions', title: '11. Solutions' },
    { id: 'docs-pricing', title: '12. Pricing & Plans' },
];

const preludeCategories = [
    { id: 'prelude-psychohistory', title: "Psychohistory in Asimov's Foundation" },
    { id: 'prelude-principles', title: 'Core Principles' },
    { id: 'prelude-methodology', title: 'Methodological Framework' },
    { id: 'prelude-application', title: 'Application in Foundation' },
];

const sections: SectionLink[] = [
    { id: 'home', title: 'Introduction', icon: PenToolIcon },
    {
        id: 'features',
        title: 'Features',
        icon: ZapIcon,
        categories: featuresData.map(feat => ({ id: feat.id, title: feat.title }))
    },
    { id: 'evaluation', title: 'Evaluation', icon: GemIcon },
    {
        id: 'core', 
        title: 'Core Concepts', 
        icon: CpuIcon,
        categories: coreConceptCategories.map(cat => ({
            id: cat.id,
            title: cat.title,
            concepts: cat.concepts.map(con => ({ id: con.id, title: con.name }))
        }))
    },
    { 
        id: 'theory', 
        title: 'Theory', 
        icon: RadicalIcon,
        categories: theoryConcepts.map(concept => ({
           id: concept.id,
           title: concept.title
       }))
    },
    { id: 'philosophy', title: 'Philosophy', icon: PhilosophyIcon },
    { id: 'roadmap', title: 'Roadmap', icon: RoadmapIcon },
    { 
        id: 'code', 
        title: 'Code',
        icon: BracesIcon,
        categories: codeDocsDataWithIds.map(doc => ({
            id: doc.id,
            title: doc.title
        }))
    },
    { 
        id: 'prelude', 
        title: 'Prelude', 
        icon: FlaskConicalIcon,
        categories: preludeCategories
    },
    { id: 'api', title: 'API', icon: ApiIcon },
    { 
        id: 'docs', 
        title: 'Docs', 
        icon: DocsIcon,
        categories: docsCategories
    },
    { 
        id: 'research', 
        title: 'Research', 
        icon: GlassesIcon,
        categories: [
            { id: 'research-germany', title: 'German Reunification' }
        ]
    },
    { id: 'bibliography', title: 'Bibliography', icon: LibraryBigIcon }
];

interface ActiveIds {
    section: string;
    category: string;
    concept: string;
}

const Sidebar = ({ activeIds }: { activeIds: ActiveIds }) => {
    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            // Scroll to the element with a fixed offset (80px) to match visual preference
            // and scroll-mt-20 class, placing it near the top but not right at the edge.
            const offset = 80;
            // Use getBoundingClientRect for a reliable position relative to the document
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - offset;
    
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <nav className="w-full">
            <ul className="space-y-1">
                {sections.map(section => (
                    <li key={section.id}>
                        <a href={`#${section.id}`}
                           onClick={(e) => handleLinkClick(e, section.id)}
                           className={`group flex items-center py-1 transition-all duration-200 ${activeIds.section === section.id ? 'text-xs text-gray-900 font-bold' : 'text-xs text-gray-500 hover:text-gray-900'}`}
                        >
                            <span className={`mr-4 flex h-6 w-8 items-center justify-center`}>
                                {section.icon && <section.icon className={`transition-all duration-200 ${activeIds.section === section.id ? 'h-6 w-6' : 'h-5 w-5'}`} />}
                            </span>
                            <span className="leading-none">{section.title}</span>
                        </a>
                        {/* Level 2: Categories (Features, Values, Sequence, etc.) */}
                        {section.categories && activeIds.section === section.id && (
                            <ul className="mt-2 ml-4 space-y-1 border-l border-gray-200 pl-8">
                                {section.categories.map(category => (
                                    <li key={category.id}>
                                        <a href={`#${category.id}`}
                                           onClick={(e) => handleLinkClick(e, category.id)}
                                           className={`block py-0.5 text-[10px] transition-colors duration-200 ${activeIds.category === category.id ? 'text-gray-900 font-semibold' : 'text-gray-500 hover:text-gray-900'}`}
                                           aria-label={`Category: ${category.title}`}>
                                            {category.title}
                                        </a>
                                        {/* Level 3: Concepts (CTH, EVEI, etc.) - Not clickable */}
                                        {category.concepts && activeIds.category === category.id && (
                                            <ul className="mt-1.5 ml-3 space-y-0.5 border-l border-gray-200 pl-4">
                                                {category.concepts.map(concept => (
                                                    <li key={concept.id}>
                                                        <span
                                                            className={`block py-0.5 text-[10px] transition-colors duration-200 ${activeIds.concept === concept.id ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}
                                                            aria-label={`Concept: ${concept.title}`}>
                                                            {concept.title.split('(')[0].trim()}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
};

const FeaturesSection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Features</h2>
        <div className="mt-12 space-y-16">
            {featuresData.map((feature) => (
                <div key={feature.id} id={feature.id} className="scroll-mt-20">
                    <h3 className="text-base font-semibold text-gray-800">{feature.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
            ))}
        </div>
    </div>
);


const ConceptCategoryTable: React.FC<{ id: string, title: string, concepts: {id: string, name: string, description: string}[] }> = ({ id, title, concepts }) => (
    <div id={id} className="mt-16 scroll-mt-20">
        <h3 className="text-lg font-semibold text-gray-800 tracking-wider uppercase">{title}</h3>
        <div className="mt-4 flow-root">
            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                    <table className="min-w-full">
                        <thead className="border-b border-gray-200">
                            <tr>
                                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0 w-1/3">Concept</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Description</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {concepts.map((concept) => (
                                <tr key={concept.name} id={concept.id} className="scroll-mt-20">
                                    <td className="whitespace-normal py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0 align-top">{concept.name}</td>
                                    <td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">{concept.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
);


const FeaturesTable = () => {
    return (
        <div className="max-w-4xl">
            <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Core Concepts</h2>
            {coreConceptCategories.map(category => (
                <ConceptCategoryTable key={category.id} id={category.id} title={category.title} concepts={category.concepts} />
            ))}
        </div>
    );
};

const CodeBlock = ({ code }: { code: string }) => (
    <div className="mt-6 bg-gray-900 rounded-lg overflow-hidden">
        <pre className="p-4 text-sm text-gray-200 overflow-x-auto">
            <code>{code}</code>
        </pre>
    </div>
);

const TheorySection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Theoretical Foundation</h2>
        <div className="mt-8 space-y-4 text-sm text-gray-600">
             <p>
                The CTHmodules framework is grounded in the synthesis of three key epistemological domains: quantitative history, complexity theory, and predictive analysis, derived from the theoretical construct titled The Tetrasociohistorical Context, Temporal Sequence, and Eventual Spectrum Projection. This document proposes a methodology asserting that historical trajectories, despite appearing chaotic, are underpinned by discernible patterns and feedback cycles amenable to mathematical modeling.
            </p>
            <p>
                In contrast to traditional narrative approaches, which interpret historical events as singular occurrences, CTHmodules conceptualizes history as a complex, dynamic system where events represent interconnected data points. By quantifying variables such as socioeconomic pressure, technological advancements, and cultural sentiment dynamics, a multidimensional state space is constructed to track and project the evolution of social systems. This approach employs a cyclical time representation, which enriches the temporal positioning of events and their interactions with other variables.
            </p>
            <p>
                The central premise of the framework is that, while individual human behavior is unpredictable, the aggregated actions of large populations exhibit emergent properties susceptible to statistical analysis and probabilistic forecasting. CTHmodules aims to identify these macroscopic dynamics to provide a novel perspective that enhances understanding of the past and enables the projection of plausible future scenarios, thereby contributing to a rigorous, quantitative approach to the study of history and social foresight.
            </p>
        </div>
        <div className="mt-16 space-y-12">
            {theoryConcepts.map(concept => (
                <div key={concept.id} id={concept.id} className="scroll-mt-20">
                    <h3 className="text-lg font-semibold text-gray-800 tracking-wide">{concept.title}</h3>
                    <div className="mt-4 space-y-4 text-sm text-gray-600 leading-relaxed">
                        {concept.content.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                </div>
            ))}
       </div>
    </div>
);

const CodeSection = ({ data }: { data: typeof codeDocsDataWithIds }) => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Code</h2>
        <div className="mt-12 space-y-12">
            {data.map(doc => (
                <div key={doc.id} id={doc.id} className="scroll-mt-20">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.title}</h3>
                    <p className="text-xs font-medium text-gray-500 mb-4 uppercase tracking-wide">{doc.subtitle}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{doc.paragraph}</p>
                </div>
            ))}
        </div>
    </div>
);

const VisionQuote = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">A Prelude to Psychohistory</h2>
        <blockquote className="mt-8 border-l-2 border-black pl-6">
            <p className="text-sm text-gray-700 italic">
                "Drawing inspiration from the conceptual ambition of Asimov's Psychohistory... this work moves beyond fiction to propose a practical, quantitative methodology."
            </p>
        </blockquote>

        <div className="mt-12 space-y-8 text-sm text-gray-600">
            <div id="prelude-psychohistory" className="scroll-mt-20">
                <p className="font-semibold text-gray-800">Psychohistory in Asimov's Foundation</p>
                <p className="mt-3 leading-relaxed">
                    Psychohistory, as conceptualized by Isaac Asimov in the Foundation series and developed by the fictional mathematician Hari Seldon, is a theoretical science that combines elements of mathematics, statistics, sociology, and psychology to predict the future behavior of large populations on a galactic scale. It is grounded in the premise that, while individual human actions are unpredictable, the aggregate behavior of vast populations follows discernible statistical patterns, enabling probabilistic forecasting of societal trends and historical developments.
                </p>
            </div>

            <div id="prelude-principles" className="scroll-mt-20">
                <p className="font-semibold text-gray-800">Core Principles</p>
                <div className="mt-3 pl-6 space-y-4">
                    <div>
                        <p className="font-medium text-gray-700">Statistical Predictability of Large Populations:</p>
                        <p className="mt-1 leading-relaxed">
                            Psychohistory posits that the actions of individuals are inherently chaotic, but when aggregated across billions of individuals, these actions exhibit emergent properties that can be modeled mathematically. This is analogous to statistical mechanics in physics, where individual particle behavior is unpredictable, but macroscopic properties (e.g., temperature, pressure) can be precisely calculated.
                        </p>
                    </div>
                    <div>
                        <p className="font-medium text-gray-700">Quantitative Modeling:</p>
                        <p className="mt-1 leading-relaxed">
                            Psychohistory relies on complex mathematical equations and computational models to analyze historical data, socioeconomic variables, and cultural dynamics. These models generate probabilistic projections of future societal trajectories, identifying critical inflection points and long-term trends.
                        </p>
                    </div>
                    <div>
                        <p className="font-medium text-gray-700">Cyclical Historical Patterns:</p>
                        <p className="mt-1 leading-relaxed">
                            The discipline assumes that societies evolve through repetitive cycles influenced by socioeconomic pressures, technological advancements, and collective human behavior. By identifying these cycles, psychohistory can anticipate periods of stability or crisis, such as the decline of the Galactic Empire in Foundation.
                        </p>
                    </div>
                    <div>
                        <p className="font-medium text-gray-700">Limitations and Assumptions</p>
                        <p className="mt-1 leading-relaxed">Psychohistory's predictive power is constrained by specific conditions:</p>
                        <ul className="mt-2 space-y-1">
                            <li className="flex leading-relaxed">
                                <span className="mr-2">·</span>
                                <span>It requires a sufficiently large population (e.g., trillions across a galaxy) to ensure statistical reliability.</span>
                            </li>
                            <li className="flex leading-relaxed">
                                <span className="mr-2">·</span>
                                <span>It assumes the absence of significant external disruptions, such as unpredictable technological breakthroughs or interventions by entities with anomalous influence (e.g., the Mule, a psychic mutant in the series).</span>
                            </li>
                            <li className="flex leading-relaxed">
                                <span className="mr-2">·</span>
                                <span>It cannot predict individual actions or short-term events, focusing instead on long-term, macro-scale outcomes.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div id="prelude-methodology" className="scroll-mt-20">
                <p className="font-semibold text-gray-800">Methodological Framework</p>
                <div className="mt-3 pl-6 space-y-3">
                    <p className="leading-relaxed"><strong className="font-medium text-gray-700">Historical Data Analysis:</strong> Quantifying past events to identify patterns in societal evolution.</p>
                    <p className="leading-relaxed"><strong className="font-medium text-gray-700">Socioeconomic Variables:</strong> Factors such as economic inequality, political stability, and resource distribution are parameterized to assess their impact on collective behavior.</p>
                    <p className="leading-relaxed"><strong className="font-medium text-gray-700">Feedback Mechanisms:</strong> Models incorporate feedback loops, where societal changes influence subsequent behaviors, driving cycles of growth, stagnation, or collapse.</p>
                    <p className="leading-relaxed"><strong className="font-medium text-gray-700">Probabilistic Forecasting:</strong> Predictions are expressed as probability distributions, acknowledging uncertainty while identifying likely outcomes.</p>
                </div>
            </div>

            <div id="prelude-application" className="scroll-mt-20">
                 <p className="font-semibold text-gray-800">Application in Foundation</p>
                 <p className="mt-3 leading-relaxed">
                    In the Foundation series, Seldon uses psychohistory to foresee the collapse of the Galactic Empire and a subsequent 30,000-year dark age. To mitigate this, he establishes the Foundation, a repository of knowledge designed to shorten the interregnum to 1,000 years. His models guide the Foundation's actions through pre-recorded directives, leveraging calculated “Seldon Crises” to steer societal development along a desired trajectory.
                 </p>
            </div>
        </div>
    </div>
);


const BibliographySection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Bibliography</h2>
        <div className="mt-8 space-y-6 text-gray-600">
            {bibliographyEntries.map((entry, index) => (
                <div key={index} className="text-sm">
                    <p className="leading-relaxed">
                        {entry.author}{' '}
                        <strong className="font-semibold text-gray-800">{entry.title}</strong>
                        {entry.publisher && ` ${entry.publisher}`}
                    </p>
                    {entry.relevance && 
                        <p className="mt-1 italic text-gray-500">
                            <span>Relevance:</span> {entry.relevance}
                        </p>
                    }
                </div>
            ))}
        </div>
    </div>
);

const PhilosophySection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Philosophy</h2>
        <div className="mt-8 space-y-6 text-sm text-gray-600 leading-relaxed">
            <p>
                From an early age, history has fascinated me. As a child, I was captivated by timelines, historical figures, and the contexts that shaped the past. While my classmates showed little interest, I devoured books and maps, often turning my class notes into illustrated stories.
            </p>
            <p>
                Over time, this fascination evolved. During long walks, I became an avid reader of hermeticism, alchemy, ancient cultures, and science fiction. I was particularly drawn to how different civilizations measured and interpreted the cosmos, and how these visions contrasted with modern scientific thought.
            </p>
            <p>
                Philosophy ultimately provided the bridge I needed. Thinkers such as Mircea Eliade, Nietzsche, Descartes, Marcus Aurelius, and Plato taught me to look beyond surface-level narratives and to understand history not merely as storytelling, but as a complex system of causes and effects that might be amenable to quantification.
            </p>
            <p>
                Trained as a designer and inspired by Isaac Asimov's Foundation series, I set out to explore whether it was possible to build a structured, quantitative framework for analyzing historical events, one that could serve as a modest step toward the kind of predictive understanding Asimov once imagined as psychohistory.
            </p>
            <p>
                Drawing an analogy from Hedy Lamarr, who contributed to frequency-hopping technology from outside traditional engineering circles, I approached the study of history from a creative and interdisciplinary perspective. The result of this effort is the Tetrasociohistorical Context (CTH), a computational framework designed to quantify historical dynamics.
            </p>
            <p>
                I have published the CTH modules on GitHub and API with the hope that researchers, data analysts, sociologists, and historians may find it useful, critique it, and help develop it further. My intention is not to claim that psychohistory has been achieved, but rather to contribute one practical tool toward making the quantitative study of history more rigorous and systematic.
            </p>
        </div>
    </div>
);

const RoadmapSection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Roadmap</h2>
        <div className="mt-10 space-y-8">
        <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                    The CTH framework is still in active development. We welcome contributions, ideas, and constructive feedback from researchers, developers, historians, and anyone interested in quantitative approaches to history and complex systems.
                </p>
                <p>
                    If you have ideas for new features, suggestions for better mathematical models, interest in historical validation, or expertise in any related field, we'd love to hear from you.
                </p>
            </div>

            <div className="pt-6 border-t border-gray-100 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">You can contribute by:</p>
                <ul className="space-y-2 text-xs text-gray-500 leading-relaxed">
                    <li className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-gray-400 shrink-0"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/></svg>
                        <span>Opening an issue on GitHub.</span>
                    </li>
                    <li className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-gray-400 shrink-0"><circle cx="5" cy="6" r="3"/><path d="M5 9v12"/><circle cx="19" cy="18" r="3"/><path d="m15 9-3-3 3-3"/><path d="M12 6h5a2 2 0 0 1 2 2v7"/></svg>
                        <span>Submitting a pull request.</span>
                    </li>
                    <li className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-gray-400 shrink-0"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                        <span>Sending us an email with your proposal.</span>
                    </li>
                    <li className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-gray-400 shrink-0"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>
                        <span>Simply sharing your thoughts.</span>
                    </li>
                </ul>
            </div>

            <p className="text-sm text-gray-600 italic leading-relaxed">
                This is a collaborative project. The more rigorous and useful we make it, the better it will serve the community.
            </p>
        </div>
    </div>
);


const ApiSection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight">CTH API – Our Technology as a Service</h2>
        <p className="mt-6 text-sm font-medium leading-relaxed">
            Turn any natural-language description into a full psychohistorical prediction in milliseconds.
        </p>
        <p className="mt-4 text-sm leading-relaxed opacity-90">
            The official <strong>CTHmodules API</strong> exposes the complete CTH psychohistorical framework to developers, startups, analysts, traders, researchers and AI agents.
        </p>

        <div className="mt-12">
            <h3 className="text-base font-bold mb-4">What is it for?</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm opacity-90">
                <li>Feed the API any real-world situation in plain text.</li>
                <li>Instantly receive the same quantitative output that powers the CTHmasterPredictorEngine: finalCTHUltra, RMD/CMN classification, Black Swan probability, overall risk, omega status, actionable recommendation and the complete narrative.</li>
            </ul>
        </div>

        <div className="mt-12">
            <h3 className="text-base font-bold mb-4">Key utilities</h3>
            <ul className="space-y-3 text-sm opacity-90">
                <li><strong>Macro & country risk</strong> → Argentina 2026, Brazil elections, Turkey inflation shock…</li>
                <li><strong>Crypto & markets</strong> → “Bitcoin after ETF approval in Europe 2027”.</li>
                <li><strong>Geopolitical events</strong> → “Impact of US-China tech decoupling 2028”.</li>
                <li><strong>Corporate & startup forecasting</strong> → “Survival probability of an AI startup in Berlin”.</li>
                <li><strong>Personal & strategic decisions</strong> → “Career move from Europe to Latin America in 2026”.</li>
                <li><strong>Autonomous agents</strong> → Any LLM or trading bot can now call real psychohistory.</li>
            </ul>
        </div>

        <div className="mt-12">
            <h3 className="text-base font-bold mb-4">Strategic Vision & Commitment</h3>
            <p className="text-sm leading-relaxed opacity-90">
                The resources generated by this framework are exclusively destined to fuel the expansion of the CTH ecosystem. My commitment is to reinvest these funds into hiring specialized researchers, developing advanced AI interfaces such as dedicated CTH analytical chatbots and scaling our infrastructure. This ensures that the journey from Asimov's fiction to a tangible, precise science continues to evolve, opening new paths for humanity to understand its own trajectory.
            </p>
        </div>

        <p className="mt-12 text-sm leading-relaxed">
            Built on the exact same engines you see in the <strong>Code</strong> section (cth-bridge.js, the core engines, the EPE engine and the analog matcher). No black box: 100% transparent, deterministic and reproducible.
        </p>
        
        <p className="mt-8 text-base font-bold">One endpoint. Infinite foresight.</p>
    </div>
);

const DocsSection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight">CTH Psychohistorical Framework</h2>
        <div className="mt-6 text-sm">
            <p className="font-bold">API Documentation</p>
            <div className="mt-2 space-y-1 opacity-80 font-mono text-xs">
                <p>CTHmodules</p>
                <p>4.2.0</p>
                <p>Status: https://api.cthmodules.cc/</p>
                <p>Endpoint: https://cthmodules.p.rapidapi.com/v1/predict/</p>
                <p>Author: Alejo Malia</p>
                <p>License: CC BY-NC-SA 4.0</p>
                <p>Protocol: MCP (Model Context Protocol)</p>
            </div>
        </div>
        
        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-overview" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">1. Overview</h3>

            <p className="text-sm font-bold mb-3">How to Use the API</p>
            <p className="text-sm leading-relaxed opacity-90 mb-4">
                Simply describe <strong>any event, situation, or scenario</strong> in natural language historical, hypothetical, current, or future.
            </p>

            <p className="text-sm leading-relaxed opacity-90 mb-3 font-medium">Valid examples of context you can send:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm opacity-90 mb-6">
                <li>Real historical event: “The fall of the Berlin Wall in November 1989”.</li>
                <li>Hypothetical historical: “What would have happened if the 1944 plot against Hitler had succeeded?”.</li>
                <li>Current/future real-world: “Economic and political situation in Argentina in March 2026 under Milei's government”.</li>
                <li>Corporate / crypto: “Launch of a new gold-backed stablecoin in 2027”.</li>
                <li>Geopolitical: “Military escalation in the South China Sea during 2028–2029”.</li>
            </ul>

            <p className="text-sm leading-relaxed opacity-90 mb-3">
                The API will automatically analyze the context and compute <strong>the five temporal phases</strong> of the event:
            </p>

            <ul className="list-disc pl-6 space-y-1.5 text-sm opacity-90 mb-6">
                <li><strong>Before</strong> — initial conditions and baseline state.</li>
                <li><strong>Prelude</strong> — buildup of tensions and early signals.</li>
                <li><strong>During</strong> — peak of the event / climax.</li>
                <li><strong>Transition</strong> — immediate aftermath and adjustment.</li>
                <li><strong>After</strong> — medium-term consequences and new equilibrium.</li>
            </ul>

            <p className="text-sm leading-relaxed opacity-90 mb-3">
                For each phase, the system estimates key metrics:
            </p>

            <ul className="list-disc pl-6 space-y-1.5 text-sm opacity-90 mb-6">
                <li><strong>CTH</strong> — Contextual Historical Harmony (stability & coherence score).</li>
                <li><strong>EVEI</strong> — Event Valuation Impact Estimate (scale & consequence magnitude).</li>
                <li><strong>Delta CTH</strong> — change / momentum between consecutive phases.</li>
            </ul>

            <p className="text-sm leading-relaxed opacity-90 mb-4">
                These phase-level values are then fed into the full ultra-synthesis process across six specialized engines, producing the final classification:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-1.5">RMD</h4>
                    <p className="text-sm opacity-90">
                        Positive Transformation / Renewal / Metamorphosis.
                    </p>
                    <p className="text-xs opacity-70 mt-1">(structural renewal, phase jump, rebirth).</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-1.5">CMN</h4>
                    <p className="text-sm opacity-90">
                        Decline / Stagnation / Controlled Degradation.
                    </p>
                    <p className="text-xs opacity-70 mt-1">(gradual decline, prolonged stagnation, managed degradation).</p>
                </div>
            </div>

            <p className="text-sm leading-relaxed opacity-90 mb-4">
                The <strong>CTH Framework</strong> is a specialized predictive analytics engine inspired by Isaac Asimov's concept of <em>psychohistory</em> the mathematical modeling of large-scale human behavior under combined social, economic, and political pressures.
            </p>

            <p className="text-sm leading-relaxed opacity-90 mb-4">
                It integrates several advanced techniques to deliver robust forecasts in high-uncertainty environments:
            </p>

            <ul className="list-disc pl-6 space-y-2 text-sm opacity-90 mb-6">
                <li>Monte Carlo simulations (thousands of stochastic runs).</li>
                <li>Chaos metrics based on Shannon entropy + exponential resonance.</li>
                <li>Multi-phase temporal projection (triphasic, pentaphasic, supraphasic).</li>
                <li>Stochastic butterfly-effect and causal-drift modeling.</li>
                <li>Weighted ultra-synthesis across six purpose-built engines.</li>
                <li>Detection of pantemporal invariants and residual black-swan risk.</li>
            </ul>

            <p className="text-sm leading-relaxed opacity-90">
                The final output classifies the most probable historical trajectory into one of two macro categories.
            </p>

            <p className="text-sm leading-relaxed opacity-90 mt-6 italic">
                Designed for strategic foresight in domains of extreme complexity: geopolitics, emerging-market economics, technological transitions, systemic crises, and large-scale societal shifts.
            </p>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-architecture" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">2. Architecture</h3>
            <p className="text-sm opacity-90 mb-4">The framework follows clean separation of concerns:</p>
            
            <div className="overflow-x-auto mb-8">
                <table className="min-w-full text-left text-xs opacity-90">
                    <thead className="border-b border-gray-600">
                        <tr>
                            <th className="py-2 pr-4 font-bold">Layer</th>
                            <th className="py-2 pr-4 font-bold">Class</th>
                            <th className="py-2 pr-4 font-bold">Responsibility</th>
                            <th className="py-2 font-bold">Public API Surface</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        <tr><td className="py-2 pr-4">Orchestration</td><td className="py-2 pr-4 font-mono">CTHAIBridge</td><td className="py-2 pr-4">Context lifecycle (MCP), natural language → structured data, batch execution.</td><td className="py-2">Main developer interface.</td></tr>
                        <tr><td className="py-2 pr-4">Prediction Core</td><td className="py-2 pr-4 font-mono">CTHMasterPredictorEngine</td><td className="py-2 pr-4">Executes the fused psychohistorical calculation across 6 engines + Token Dynamics.</td><td className="py-2">Internal – accessed via Bridge.</td></tr>
                        <tr><td className="py-2 pr-4">Empirical Projection</td><td className="py-2 pr-4 font-mono">CTHEPEEngine</td><td className="py-2 pr-4">Life-cycle phase, bifurcated CMN/RMD forecast, ET, PCN, Temporal Echo and Spectrum.</td><td className="py-2">calculateEPE(event, options).</td></tr>
                        <tr><td className="py-2 pr-4">Analog Retrieval</td><td className="py-2 pr-4 font-mono">CTHAnalogMatcher</td><td className="py-2 pr-4">Similarity search over 12,000 events and 12,000 characters.</td><td className="py-2">findEventAnalogs(), findCharacterAnalogs().</td></tr>
                        <tr><td className="py-2 pr-4">Data</td><td className="py-2 pr-4 font-mono">dataset/ · IDataAdapter</td><td className="py-2 pr-4">Pre-calculated corpus and adapters (TimeSeries, CSV, Snapshot).</td><td className="py-2">getEvents(), loadEpoch(), adapter.adapt().</td></tr>
                        <tr><td className="py-2 pr-4">Assumptions</td><td className="py-2 pr-4 font-mono">Policy</td><td className="py-2 pr-4">All weights and thresholds, versioned and swappable per domain.</td><td className="py-2">POLICY_GENERAL, POLICY_GEOPOLITICAL, …</td></tr>
                    </tbody>
                </table>
            </div>

            <p className="text-sm font-bold mb-2">Six Internal Engines <span className="font-normal opacity-90">(fused via weighted ultra-synthesis):</span></p>
            <ol className="list-decimal pl-5 space-y-1 text-sm opacity-90 mb-4">
                <li><strong>CoreFoundationEngine</strong> — Historical baseline & invariants.</li>
                <li><strong>TemporalEngine</strong> — Phase timing, pantemporality, zenith windows.</li>
                <li><strong>PredictiveDynamicsEngine</strong> — CMN/RMD probability, black swan VaR.</li>
                <li><strong>ChaosResilienceEngine</strong> — Shock absorption, societal fatigue, polarization.</li>
                <li><strong>ButterflyFieldEngine</strong> — Micro-fluctuations, causal drift, pantemporal coherence.</li>
                <li><strong>AnalysisEngine</strong> — Extended metrics & macro/micro margins (support layer).</li>
            </ol>
            <p className="text-sm opacity-90 mb-4">
                <strong>Token Dynamics Engine</strong> — models individual actors: computes the Token Impact Score (TIS) and applies role-weighted multipliers (TIM) to Foundation, Dynamics and Chaos risks before synthesis.
            </p>
            <p className="text-sm opacity-90">
                <strong>DeepZoom Refinement</strong> automatically triggers when aggregated risk &gt; ~0.65 (50,000+ Monte Carlo iterations).
            </p>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-installation" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">3. Installation</h3>
            <div className="bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mb-6">
                <pre className="p-4 text-xs text-black overflow-x-auto">
                    <code>
{`# Clone the repository (Node.js 18+, zero dependencies)
git clone https://github.com/AlejoMalia/CTHmodules.git
cd CTHmodules

npm test               # 13-test core suite
npm run validate       # out-of-sample validation
npm run test:analog    # historical analog matching demo
npm run test:epe       # EPE projection demo

// ESM
import { CTHAIBridge } from './cth-bridge.js';
import { CTHEPEEngine } from './cth-epe-engine.js';
import { CTHAnalogMatcher } from './cth-analog-matcher.js';`}
                    </code>
                </pre>
            </div>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-quickstart" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">4. Quick Start</h3>
            <div className="bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mb-6">
                <pre className="p-4 text-xs text-black overflow-x-auto">
                    <code>
{`import { CTHAIBridge } from './cth-bridge.js';
import { POLICY_GEOPOLITICAL } from './cth-policy-variants.js';

const cth = new CTHAIBridge();

// 1. Register a context with structured data and a Policy
//    (pass { adapter } to transform raw input: TimeSeries, CSV, Snapshot…)
await cth.registerContext("ukraine-2022-invasion", eventData, POLICY_GEOPOLITICAL);

// 2. Run the full prediction
//    Historical analogs are matched automatically from the dataset
const prediction = await cth.runFullPrediction("ukraine-2022-invasion");

console.log(prediction);`}
                    </code>
                </pre>
            </div>
            
            <p className="text-sm font-bold mb-2">Example output structure (simplified, illustrative values):</p>
            <div className="bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mb-6">
                <pre className="p-4 text-xs text-black overflow-x-auto">
                    <code>
{`{
  "source": "CTH API (CTHmodules.cc) by Alejo Malia",
  "schema_version": "4.2",
  "contextId": "ukraine-2022-invasion",
  "historical_analogs": { "analogs_count": 25, "average_distance": 0.094, ... },
  "prediction": {
    "rmd": false,
    "ultraCTH": 0.4836,
    "certainty_bracket": "BRACKET_BASE",
    "alphabreak": false,
    "mule_clause": false,
    "recommend_anchor": true
  },
  "engines": {
    "foundation_risk": 0.657,
    "temporal_risk": 0.512,
    "dynamics_risk": 0.526,
    "chaos_shield_risk": 0.657,
    "butterfly_risk": 0.289,
    "token_dynamics": { "token_impact_score": 0.71, "historical_role": "disruptor", ... }
  },
  "hash": "sha256:…",
  "processed_at": "2026-12-03T14:37:22.481Z"
}`}
                    </code>
                </pre>
            </div>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-public-api" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">5. Public API – CTHAIBridge</h3>
            <div className="overflow-x-auto mb-6">
                <table className="min-w-full text-left text-xs opacity-90">
                    <thead className="border-b border-gray-600">
                        <tr>
                            <th className="py-2 pr-4 font-bold">Method</th>
                            <th className="py-2 pr-4 font-bold">Description</th>
                            <th className="py-2 pr-4 font-bold">Parameters</th>
                            <th className="py-2 font-bold">Returns</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        <tr><td className="py-2 pr-4 font-mono">constructor()</td><td className="py-2 pr-4">Creates new bridge instance with empty context registry.</td><td className="py-2 pr-4">—</td><td className="py-2">—</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">registerContext(id, data, policy, [options])</td><td className="py-2 pr-4">Registers a new context with its Policy. Options: adapter, causal_parent_id, time_since_parent, metadata.</td><td className="py-2 pr-4">id: string<br/>data: any<br/>policy: Policy<br/>options: object (optional)</td><td className="py-2">Context object.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">switchContext(id)</td><td className="py-2 pr-4">Sets the active context for subsequent runFullPrediction() calls.</td><td className="py-2 pr-4">id: string</td><td className="py-2">true on success.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">runFullPrediction([contextId], [policy], [options])</td><td className="py-2 pr-4">Executes full psychohistorical prediction on one context (active by default), with causal inheritance and automatic analog matching.</td><td className="py-2 pr-4">contextId: string (optional)<br/>policy: Policy override<br/>options.auto_analogs, options.analogs_top_k</td><td className="py-2">Prediction result object.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">predictMultiContext([ids])</td><td className="py-2 pr-4">Batch prediction across multiple registered contexts.</td><td className="py-2 pr-4">ids: string[] (optional – defaults to all)</td><td className="py-2">Array of {`{contextId, success, result/error}`}.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">listAllContexts()</td><td className="py-2 pr-4">Lists all registered contexts and their status.</td><td className="py-2 pr-4">—</td><td className="py-2">Array of context summaries.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">compare(event, policies)</td><td className="py-2 pr-4">Runs the same event under several Policies.</td><td className="py-2 pr-4">event: object<br/>policies: Policy[]</td><td className="py-2">Comparison object.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">calibrate / sensitivityAnalysis / optimizePolicy</td><td className="py-2 pr-4">Calibrates, stress-tests and tunes a Policy against a corpus.</td><td className="py-2 pr-4">corpus, policy, options</td><td className="py-2">Metrics / optimised Policy.</td></tr>
                    </tbody>
                </table>
            </div>
            <div className="text-xs opacity-80 space-y-1">
                <p><strong>Notes:</strong></p>
                <ul className="list-disc pl-5">
                    <li>Every prediction requires prior <code>registerContext()</code> and a Policy.</li>
                    <li><code>runFullPrediction()</code> without argument uses the active context (last switched or first registered).</li>
                    <li>Contexts are stored in-memory (Map). No persistence across process restarts.</li>
                </ul>
            </div>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-schema" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">6. Prediction Result Schema</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full text-left text-xs opacity-90">
                    <thead className="border-b border-gray-600">
                        <tr>
                            <th className="py-2 pr-4 font-bold">Field</th>
                            <th className="py-2 pr-4 font-bold">Type</th>
                            <th className="py-2 pr-4 font-bold">Range / Values</th>
                            <th className="py-2 font-bold">Description</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        <tr><td className="py-2 pr-4 font-mono">source</td><td className="py-2 pr-4">string</td><td className="py-2 pr-4">—</td><td className="py-2">API identifier.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">schema_version</td><td className="py-2 pr-4">string</td><td className="py-2 pr-4">"4.2"</td><td className="py-2">Output schema version.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">contextId</td><td className="py-2 pr-4">string</td><td className="py-2 pr-4">—</td><td className="py-2">Context identifier used.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">causal_inheritance</td><td className="py-2 pr-4">object | null</td><td className="py-2 pr-4">—</td><td className="py-2">Parent id, inherited stress and decay factor.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">historical_analogs</td><td className="py-2 pr-4">object | null</td><td className="py-2 pr-4">—</td><td className="py-2">Analogs matched from the 12,000-event dataset.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">prediction.rmd</td><td className="py-2 pr-4">boolean</td><td className="py-2 pr-4">true / false</td><td className="py-2">true = Adaptive Transformation (RMD), false = Systemic Decline (CMN).</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">prediction.ultraCTH</td><td className="py-2 pr-4">number</td><td className="py-2 pr-4">0.00 – 1.00</td><td className="py-2">Master synthesis score across all engines.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">prediction.certainty_bracket</td><td className="py-2 pr-4">string</td><td className="py-2 pr-4">DEEP_CONVICTION · HIGH · BASE · UNCERTAIN</td><td className="py-2">Certainty classification.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">prediction.alphabreak</td><td className="py-2 pr-4">boolean</td><td className="py-2 pr-4">—</td><td className="py-2">Structural risk thresholds breached.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">prediction.mule_clause</td><td className="py-2 pr-4">boolean</td><td className="py-2 pr-4">—</td><td className="py-2">A single actor dominates macro predictability.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">engines.*_risk</td><td className="py-2 pr-4">number</td><td className="py-2 pr-4">0.00 – 1.00</td><td className="py-2">Foundation, temporal, dynamics, chaos shield and butterfly risks.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">engines.token_dynamics</td><td className="py-2 pr-4">object | null</td><td className="py-2 pr-4">—</td><td className="py-2">TIS, historical role, TIM multipliers.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">hash</td><td className="py-2 pr-4">string</td><td className="py-2 pr-4">SHA-256</td><td className="py-2">Reproducibility fingerprint.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">processed_at</td><td className="py-2 pr-4">string</td><td className="py-2 pr-4">ISO 8601</td><td className="py-2">UTC timestamp.</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-advanced" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">7. Advanced Usage – Multi-Context (What-If) Analysis</h3>
            <div className="bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mb-6">
                <pre className="p-4 text-xs text-black overflow-x-auto">
                    <code>
{`// Register competing futures
await cth.registerContext("base-case",          "Interest rates remain at 4.5% until 2028...");
await cth.registerContext("recession-trigger",  "Unexpected 2027 banking crisis...");
await cth.registerContext("tech-boom",          "Breakthrough in fusion energy announced Q3 2026...");

// Batch compare
const results = await cth.predictMultiContext();

results.forEach(r => {
  if (r.success) {
    console.log(
      \`\${r.contextId.padEnd(18)} → \` +
      \`\${r.result.prediction.label.padEnd(28)} \` +
      \`(score: \${r.result.prediction.score.toFixed(3)}, risk: \${r.result.analysis.risk_index.toFixed(3)})\`
    );
  } else {
    console.error(\`\${r.contextId} failed: \${r.error}\`);
  }
});`}
                    </code>
                </pre>
            </div>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-epe" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">8. EPE Projection & Historical Analogs</h3>
            <p className="text-sm leading-relaxed opacity-90 mb-4">
                New in v4.2. The EPE engine compares the current event with historical precedents of the same category and the same CTH / EVEI profile, and returns where the event is in its life cycle and how similar cases ended.
            </p>
            <div className="bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mb-6">
                <pre className="p-4 text-xs text-black overflow-x-auto">
                    <code>
{`import { CTHEPEEngine } from './cth-epe-engine.js';

const epe = new CTHEPEEngine().calculateEPE({
  name: "Frontier Escalation & Large-Scale Mobilization Crisis",
  year: 2026,
  category: "war",
  cth_global: 0.44,
  evei: 0.72,
  delta_cth: -0.18,
  macro_context: {
    blackSwanIndex: 0.52,
    extendedMetrics: { PPI: 0.78, IEC: 0.32, VVC: 0.68 }
  }
}, { category: "war", toleranceCTH: 0.035, toleranceEVEI: 0.035 });`}
                    </code>
                </pre>
            </div>
            <p className="text-sm font-bold mb-2">Output of <code>npm run test:epe</code> (v4.2):</p>
            <div className="bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mb-6">
                <pre className="p-4 text-xs text-black overflow-x-auto">
                    <code>
{`Precedents matched (category WAR): 30

Life-cycle phase distribution
  Antecedent 10%  ·  Prelude 26.7%  ·  During 3.3%
  Transition 46.7%  ◄ most probable  ·  Final 13.3%

Bifurcated projection        CMN (collapse)      RMD (transformation)
  Probability                66.7%  (20 / 30)    33.3%  (10 / 30)
  Typical ΔCTH               -0.203              -0.19
  Realization window         3 to 18 months      1 to 3 years

Temporal Equivalence (ET)    3.35%   NO_DISPARITY
Black Swans (PCN)            11.1%   (IPD = 0.605)
Temporal Echo                Kingdom of Italy 1915 · rotation margin 111 years

Temporal Spectrum            CMN branch     RMD branch
  T+0 current                0.44           0.44
  T+1 inflection             0.3248         0.4844
  T+2 climax                 0.1952         0.5362
  T+3 outcome                0.237          0.25`}
                    </code>
                </pre>
            </div>
            <p className="text-sm font-bold mb-2">Analog search on its own:</p>
            <div className="bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mb-6">
                <pre className="p-4 text-xs text-black overflow-x-auto">
                    <code>
{`import { CTHAnalogMatcher } from './cth-analog-matcher.js';

const matcher = new CTHAnalogMatcher();

// Closest events (weighted distance over E, S, A, P, CTH, ΔCTH, EVEI, Black Swan)
const events = matcher.findEventAnalogs(
  { cth_global: 0.55, delta_cth: -0.30, evei: 0.85, black_swan_index: 0.45 },
  { topK: 5, filterCategory: "revolution" }
);

// Closest historical actors (8 attributes + TIS)
const leaders = matcher.findCharacterAnalogs(
  { historical_role: "disruptor", power_index: 0.75, legitimacy: 0.25,
    charisma: 0.85, ideological_extremity: 0.92, momentum: 0.80 },
  { topK: 5 }
);`}
                    </code>
                </pre>
            </div>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-status" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">9. Status & Recommendation Codes</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full text-left text-xs opacity-90">
                    <thead className="border-b border-gray-600">
                        <tr>
                            <th className="py-2 pr-4 font-bold">Status</th>
                            <th className="py-2 pr-4 font-bold">Meaning</th>
                            <th className="py-2 font-bold">Recommended Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        <tr><td className="py-2 pr-4 font-mono">STABLE / FUNDACIÓN ESTABLE</td><td className="py-2 pr-4">Low systemic stress, predictable trajectory.</td><td className="py-2">Monitor normally.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">CONTROLLED CHAOS ...</td><td className="py-2 pr-4">Elevated entropy – multiple plausible paths exist.</td><td className="py-2">Activate hedging scenarios.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">ALPHABREAK ...</td><td className="py-2 pr-4">High convergence – outcome has become nearly inevitable.</td><td className="py-2">FIXED HISTORICAL ANCHOR protocol.</td></tr>
                        <tr><td className="py-2 pr-4 font-mono">DEEPZOOM_TRIGGERED (implicit)</td><td className="py-2 pr-4">Extra computation performed due to boundary conditions.</td><td className="py-2">— (automatic).</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-limitations" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">10. Limitations & Considerations</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm opacity-90">
                <li><strong>In-memory contexts</strong> → large numbers of contexts may consume significant RAM.</li>
                <li><strong>Fully deterministic</strong> → all noise is trigonometric and tied to event parameters; the same input always gives the same output and hash.</li>
                <li><strong>Structured input required</strong> → natural-language text must be turned into canonical data first (via an adapter or an LLM extraction step).</li>
                <li><strong>No persistence</strong> → you must re-register contexts after restart.</li>
                <li><strong>Dataset is pre-calculated</strong> → the 12,000 events and 12,000 characters are generated deterministically from calibrated epoch profiles; EPE probabilities are relative frequencies among those precedents.</li>
                <li><strong>Validation gap</strong> → on the 32-event benchmark a 4-feature linear baseline still outperforms the kernel; independent outcome coding is the next corrective.</li>
            </ul>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-solutions" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">11. Solutions</h3>
            <p className="text-sm leading-relaxed opacity-90 mb-4">
                The CTH Framework is designed as a flexible, high-precision psychohistorical prediction engine.
                It delivers maximum value both as a <strong>standalone quantitative tool</strong> and when <strong>supercharged with large language models (LLMs)</strong> such as Grok, GPT, Claude, Gemini or Llama.
            </p>
            <p className="text-sm leading-relaxed opacity-90 mb-6">
                Below are realistic integration patterns showing how organizations, teams and developers are (or can be) using CTH today.
            </p>

            <h4 className="text-sm font-bold mb-4">AI-Augmented / LLM-Powered Solutions</h4>
            <p className="text-sm leading-relaxed opacity-90 mb-4">
                When combined with modern language models, CTH becomes an extremely powerful foresight and decision-support system. The <code>cth-bridge.js</code> layer seamlessly translates any natural-language output or prompt result into structured input for the core engine.
            </p>

            <div className="overflow-x-auto mb-8">
                <table className="min-w-full text-left text-xs opacity-90">
                    <thead className="border-b border-gray-600">
                        <tr>
                            <th className="py-2 pr-4 font-bold">Scenario</th>
                            <th className="py-2 pr-4 font-bold">How to Implement (with LLM)</th>
                            <th className="py-2 pr-4 font-bold">Utility Level</th>
                            <th className="py-2 font-bold">Typical Users</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        <tr><td className="py-2 pr-4 font-bold">Real-time geopolitical / macro news analyst</td><td className="py-2 pr-4">LLM summarizes breaking news or analyst reports → feeds summary as context → CTH predicts trajectory & risk.</td><td className="py-2 pr-4">★★★★★</td><td className="py-2">Hedge funds, family offices, macro desks.</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Agentic strategic advisor</td><td className="py-2 pr-4">LLM agent (LangChain / CrewAI / AutoGen) generates multiple “what-if” scenarios → batch predict via <code>predictMultiContext()</code> → LLM ranks / narrates best paths.</td><td className="py-2 pr-4">★★★★★</td><td className="py-2">Corporate strategy teams, consultancies.</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Automated investment thesis generator</td><td className="py-2 pr-4">LLM researches company / country → writes narrative → CTH scores renewal vs decline probability → LLM turns score into investor memo.</td><td className="py-2 pr-4">★★★★☆</td><td className="py-2">Quant funds, VC / PE analysts.</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Crisis early-warning system</td><td className="py-2 pr-4">LLM monitors RSS / X / news APIs for keywords → generates context strings → CTH flags high blackSwanIndex → LLM drafts alert narrative.</td><td className="py-2 pr-4">★★★★☆</td><td className="py-2">Risk & intelligence teams.</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Scenario planning & stress-testing tool</td><td className="py-2 pr-4">LLM brainstorms 10–20 future scenarios from a seed prompt → CTH batch-predicts all → LLM visualizes RMD/CMN distribution & writes executive summary.</td><td className="py-2 pr-4">★★★★☆</td><td className="py-2">Think-tanks, government planning units.</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Personalized foresight chatbot</td><td className="py-2 pr-4">User asks questions in chat → LLM rephrases into precise context → CTH predicts → LLM explains result in natural language.</td><td className="py-2 pr-4">★★★★☆</td><td className="py-2">High-net-worth individuals, executives.</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Predictive content / research augmentation</td><td className="py-2 pr-4">LLM drafts report sections → CTH validates / scores macro assumptions → LLM revises with psychohistorical grounding.</td><td className="py-2 pr-4">★★★☆☆</td><td className="py-2">Journalists, researchers, authors.</td></tr>
                    </tbody>
                </table>
            </div>

            <h4 className="text-sm font-bold mb-4">Standalone Solutions (No LLM Required)</h4>
            <p className="text-sm leading-relaxed opacity-90 mb-4">
                CTH works perfectly as a pure quantitative engine no language model needed. Ideal for deterministic, auditable, backtestable workflows.
            </p>

            <div className="overflow-x-auto mb-8">
                <table className="min-w-full text-left text-xs opacity-90">
                    <thead className="border-b border-gray-600">
                        <tr>
                            <th className="py-2 pr-4 font-bold">Scenario</th>
                            <th className="py-2 pr-4 font-bold">How to Implement</th>
                            <th className="py-2 pr-4 font-bold">Utility Level</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        <tr><td className="py-2 pr-4 font-bold">Manual historical backtesting</td><td className="py-2 pr-4">Register dozens/hundreds of past events as contexts → run <code>predictMultiContext()</code> → store results in a database → analyze accuracy, patterns, or regime shifts retrospectively.</td><td className="py-2 pr-4">★★★★★</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Geopolitical monitoring dashboard</td><td className="py-2 pr-4">Set up a scheduled cron job / serverless function that daily/hourly registers predefined contexts (“Ukraine – Day X”, “Current Taiwan tensions”, etc.) and persists predictions.</td><td className="py-2 pr-4">★★★★☆</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Automated alert system</td><td className="py-2 pr-4">Monitor <code>risk_index &gt; 0.75</code> or <code>blackSwanIndex &gt; 0.30</code> → trigger email, Slack, Telegram, PagerDuty, or webhook notifications.</td><td className="py-2 pr-4">★★★★☆</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Internal “what-if” simulation tool</td><td className="py-2 pr-4">Build a simple internal web interface where analysts input scenarios → click “Predict” → display structured result (score, classification, recommendation).</td><td className="py-2 pr-4">★★★★☆</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Excel / Google Sheets integration</td><td className="py-2 pr-4">Use Google Apps Script or Microsoft Office Scripts to call your internal/private API endpoint and pull predictions into spreadsheets.</td><td className="py-2 pr-4">★★★☆☆</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Automated news / headline scorer</td><td className="py-2 pr-4">Parse RSS feeds, news APIs or scraped headlines → convert summaries into context strings → run predictions → attach CTH score as metadata/tag.</td><td className="py-2 pr-4">★★★★☆</td></tr>
                        <tr><td className="py-2 pr-4 font-bold">Game AI or strategic simulator</td><td className="py-2 pr-4">Use the engine as an “oracle” that evaluates long-term consequences of player/NPC decisions in strategy games, wargames, or business simulations.</td><td className="py-2 pr-4">★★★☆☆</td></tr>
                    </tbody>
                </table>
            </div>

            <h4 className="text-sm font-bold mb-4">Summary – Why CTH Fits Both Worlds</h4>
            <ul className="list-disc pl-5 space-y-4 text-sm opacity-90">
                <li>
                    <strong>Without LLM</strong><br/>
                    CTH remains a <strong>highly unique, standalone psychohistorical scoring & classification engine</strong>.<br/>
                    It excels in reproducible, auditable quantitative analysis perfect for institutional risk desks, academic validation, internal tooling, and backtesting.
                </li>
                <li>
                    <strong>With LLM</strong><br/>
                    The bridge turns any generative output into valid input → creating <strong>exponentially more powerful</strong>, natural-language-driven foresight systems.<br/>
                    This hybrid approach is where the real strategic edge emerges in 2026.
                </li>
            </ul>
            <p className="text-sm leading-relaxed opacity-90 mt-4 italic">
                Whether you need silent, deterministic scoring or conversational, agentic prediction — CTH adapts.
            </p>
        </div>

        <hr className="my-12 border-gray-700 opacity-30" />

        <div id="docs-pricing" className="scroll-mt-20">
            <h3 className="text-base font-bold mb-6">12. Pricing & Plans</h3>
            <div className="grid grid-cols-1 gap-6">
                {/* Basic Plan */}
                <div className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="mb-4">
                        <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Basic (Free)</span>
                        <div className="flex items-center gap-3">
                            <TelescopeIcon className="w-6 h-6 text-gray-900" />
                            <h4 className="text-2xl font-bold text-gray-900">The Explorer</h4>
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-gray-900">$0<span className="text-sm font-bold text-black">/month</span></p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tight mt-1">Requests: 1000 / Month | Rate Limit: 5 requests per minute</p>
                    
                    <div className="mt-4 space-y-3 text-sm">
                        <p><span className="font-semibold">Target:</span> Developers, students, and tech hobbyists.</p>
                        <p><span className="font-semibold">Focus:</span> Learning, testing, and personal projects.</p>
                        <p className="text-gray-600 leading-relaxed">This plan is designed for those who want to get their hands dirty with the CTH framework. It provides full access to the core modules for non-commercial or small-scale testing. Perfect for integrating CTH into a personal dashboard or for students researching systemic resonance.</p>
                        <p className="italic text-gray-500">"The gateway to the future of history at the price of a coffee subscription."</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100">
                        <a href="https://rapidapi.com/alejomalia/api/cthmodules/pricing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline">
                            <KeyIcon className="w-4 h-4 mr-2" />
                            Get Plan & API KEY
                        </a>
                    </div>
                </div>

                {/* Pro Plan */}
                <div className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="mb-4">
                        <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pro</span>
                        <div className="flex items-center gap-3">
                            <TrophyIcon className="w-6 h-6 text-gray-900" />
                            <h4 className="text-2xl font-bold text-gray-900">The Strategist</h4>
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-gray-900">$9.99<span className="text-sm font-bold text-black">/month</span></p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tight mt-1">Requests: 10.000 / Month | Rate Limit: 30 requests per minute</p>
                    
                    <div className="mt-4 space-y-3 text-sm">
                        <p><span className="font-semibold">Target:</span> Independent traders, financial analysts, and early-stage startups.</p>
                        <p><span className="font-semibold">Focus:</span> Professional decision-making and content creation.</p>
                        <p className="text-gray-600 leading-relaxed">For those whose work depends on high-quality data. The Pro plan offers increased rate limits and access to more complex engines. It's ideal for analysts who need to justify their forecasts with quantified historical context or startups looking to add a unique predictive layer to their products.</p>
                        <p className="italic text-gray-500">"Professional tools for those who need to see the patterns others miss."</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100">
                        <a href="https://rapidapi.com/alejomalia/api/cthmodules/pricing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline">
                            <KeyIcon className="w-4 h-4 mr-2" />
                            Get Plan & API KEY
                        </a>
                    </div>
                </div>

                {/* Ultra Plan */}
                <div className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="mb-4">
                        <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Ultra</span>
                        <div className="flex items-center gap-3">
                            <LandmarkIcon className="w-6 h-6 text-gray-900" />
                            <h4 className="text-2xl font-bold text-gray-900">The Institutional</h4>
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-gray-900">$29.99<span className="text-sm font-bold text-black">/month</span></p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tight mt-1">Requests: 25.000 / Month | Rate Limit: 100 requests per minute</p>
                    
                    <div className="mt-4 space-y-3 text-sm">
                        <p><span className="font-semibold">Target:</span> Family offices, boutique quant funds, and research labs.</p>
                        <p><span className="font-semibold">Focus:</span> High-volume analysis and risk management.</p>
                        <p className="text-gray-600 leading-relaxed">Built for professional environments where data is a constant requirement. The Ultra plan provides massive throughput and priority access to historical datasets. It is tailored for investment groups and labs that require consistent, high-speed calculations to feed into their own proprietary models.</p>
                        <p className="italic text-gray-500">"Scale and reliability for institutions managing the complexity of today's markets."</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100">
                        <a href="https://rapidapi.com/alejomalia/api/cthmodules/pricing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline">
                            <KeyIcon className="w-4 h-4 mr-2" />
                            Get Plan & API KEY
                        </a>
                    </div>
                </div>

                {/* Mega Plan */}
                <div className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="mb-4">
                        <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Mega</span>
                        <div className="flex items-center gap-3">
                            <SparklesIcon className="w-6 h-6 text-gray-900" />
                            <h4 className="text-2xl font-bold text-gray-900">The Foundation</h4>
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-gray-900">$99.99<span className="text-sm font-bold text-black">/month</span></p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tight mt-1">Requests: 100.000 / Month | Rate Limit: 500 requests per minute</p>
                    
                    <div className="mt-4 space-y-3 text-sm">
                        <p><span className="font-semibold">Target:</span> Large enterprises, global hedge funds, and custom academic projects.</p>
                        <p><span className="font-semibold">Focus:</span> Total integration, unlimited scale, and strategic partnership.</p>
                        <p className="text-gray-600 leading-relaxed">The ultimate tier for organizations that want to push the boundaries of CTH. This plan offers virtually unlimited API calls, dedicated infrastructure, and direct collaboration for custom engine development. By joining this tier, you become a primary patron of the CTH Research Fund.</p>
                        <p className="italic text-gray-500">"Become a cornerstone of the next generation of Psychohistory with personalized support."</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100">
                        <a href="https://rapidapi.com/alejomalia/api/cthmodules/pricing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline">
                            <KeyIcon className="w-4 h-4 mr-2" />
                            Get Plan & API KEY
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const EvaluationSection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Evaluation</h2>
        <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-800 tracking-wider uppercase mb-6">v4.2 / Latest State</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead className="border-b border-gray-200">
                        <tr>
                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">Psychohistory Criterion (Asimov)</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-400 whitespace-nowrap">v4.0</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-400 whitespace-nowrap">v4.1</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 whitespace-nowrap">v4.2</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Comment</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Quantifying macro-social trends.</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.8</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.3</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.6 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">Very strong — 4-dimension (E, S, A, P) dataset with 12,000 events across 6 epochs.</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Predicting large-scale events.</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.7</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.3</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.6 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">EPE bifurcated empirical projections, P(CMN) vs P(RMD), with realization timeframes and condition deltas.</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Handling "historical forces" (EVEI).</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.4</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.0</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.4 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">EVEI combined with tolerance-band matching and empirical life-cycle phase localization.</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Butterfly Effect + Chaos management.</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.8</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.3</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.5 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">Formal Lyapunov exponents, early-warning signals and endogenous PCN via the IPD index.</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Invariance / Pantemporal patterns.</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.2</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.0</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.7 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">Temporal Echo and Rotation Margin detect cycle resonances across epochs; Temporal Equivalence (ET) in %.</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Mathematical determinism.</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.0</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.6</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.8 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">Deterministic vectorized lookups in RAM; zero Math.random(); 13-test suite + JS↔Python parity Δ = 0.000000.</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Empirical validation / Real calibration.</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.7</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.5</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.8 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">Scaled from 32 calibration events to a pre-calculated corpus of 24,000 records (12,000 events + 12,000 tokens).</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Handling individual variables (Token).</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.6</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.2</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.6 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">Token analog matcher over 12,000 characters; leadership archetypes and Mule Clause dominance.</td></tr>
                        <tr><td className="whitespace-normal py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-0 align-top">Real future prediction capability.</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">8.4</td><td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400 align-top">9.2</td><td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 align-top">9.6 ⬆</td><td className="whitespace-normal px-3 py-4 text-sm text-gray-600 align-top">Temporal Spectrum fan (T+0 to T+3) with estimate of the next critical inflection window.</td></tr>
                    </tbody>
                </table>
            </div>
            <p className="mt-6 text-sm font-semibold text-gray-900">Overall Verdict: <span className="text-gray-400 font-normal">8.6 / 10 (v4.0) → 9.3 / 10 (v4.1)</span> → 9.6 / 10 (v4.2) ⬆</p>
        </div>
        <div className="mt-16">
            <h3 className="text-lg font-semibold text-gray-800 tracking-wider uppercase mb-2">Measured Validation</h3>
            <p className="text-sm text-gray-600 mb-6">Universal benchmark corpus: 32 events, −3100 → 2020, policy 4.1-general, fully deterministic. Reproducible with <code>npm run validate</code>.</p>
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead className="border-b border-gray-200">
                        <tr>
                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">Metric</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Value</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">In-sample MAE / RMSE</td><td className="px-3 py-3 text-sm font-mono text-gray-700">0.1429 / 0.1671</td></tr>
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">Leave-one-out MAE (out-of-sample)</td><td className="px-3 py-3 text-sm font-mono text-gray-700">0.1271</td></tr>
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">5-fold CV MAE (out-of-sample)</td><td className="px-3 py-3 text-sm font-mono text-gray-700">0.1259</td></tr>
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">Directional accuracy (in-sample / LOO)</td><td className="px-3 py-3 text-sm font-mono text-gray-700">87.5% / 75%</td></tr>
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">Beats constant-0.5 baseline</td><td className="px-3 py-3 text-sm font-mono text-gray-700">Yes (0.127 vs 0.150)</td></tr>
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">Beats climatology baseline</td><td className="px-3 py-3 text-sm font-mono text-gray-700">Yes (0.127 vs 0.151)</td></tr>
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">Cross-era transfer MAE (pre-1800→post / post→pre)</td><td className="px-3 py-3 text-sm font-mono text-gray-700">0.153 / 0.145</td></tr>
                        <tr><td className="py-3 pl-4 pr-3 text-sm text-gray-900 sm:pl-0">JS↔Python kernel parity</td><td className="px-3 py-3 text-sm font-mono text-gray-700">Δ = 0.000000 (8/8 fields)</td></tr>
                    </tbody>
                </table>
            </div>
            <p className="mt-6 text-xs text-gray-500 leading-relaxed"><strong className="text-gray-700">Known limitations (stated, not hidden):</strong> on this corpus a 4-feature linear regression baseline outperforms the kernel (MAE 0.0415), an artifact of outcome coding sharing provenance with the compact event specs. The corrective is independent outcome coding (dual-coder protocol / Seshat-derived targets). The pre-registered prediction ledger starts empty by design: a track record is earned, not declared.</p>
        </div>
    </div>
);

const ResearchSection = () => (
    <div className="max-w-4xl">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-gray-900">Research</h2>
        <div className="mt-12" id="research-germany">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">The End of the East-West Divide in Reunified Germany</h3>
            <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
                <p>
                    This paper presents a specialized analysis of German Reunification, applying a proprietary predictive engine to the East-West structural divide from 1945 to 2026. By utilizing the CTHUltra metric, the study diagnoses a period of "controlled chaos" (1961–1989) and a modern "unification paradox" in 2026, where high systemic stability (0.7748) masks a persistent 0.0207 gap. The research establishes the 2038 Milestone as the mathematical threshold for 100% Real Unification, marking the final transition into a "Stable Foundation" under the CTH framework.
                </p>
            </div>

            <div className="mt-12">
                <a 
                    href="https://www.academia.edu/165281188/The_End_of_the_East_West_Divide_in_Reunified_Germany" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline"
                >
                    <PaperFileIcon className="w-4 h-4 mr-2" />
                    Read Document
                </a>
            </div>
        </div>
    </div>
);

const Footer = () => (
    <footer className="py-8 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row items-baseline justify-between">
            <div className="text-xs text-gray-500">
                &copy; {new Date().getFullYear()} CTHmodules. Created by Alejo Malia. License CC BY-NC-SA 4.0.
            </div>
            <div className="flex items-center flex-wrap gap-x-6 gap-y-2 mt-4 sm:mt-0">
                <a href="https://github.com/AlejoMalia/CTHmodules/blob/main/WEIGHTS%E2%80%94TERMS_OF_USE.md" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-black hover:underline transition-colors duration-300">
                    Terms of Use
                </a>
                <a href="https://github.com/AlejoMalia/CTHmodules/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-black hover:underline transition-colors duration-300">
                    Contribute
                </a>
                <a href="https://github.com/AlejoMalia" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-black hover:underline transition-colors duration-300">
                    GitHub
                </a>
                <a href="mailto:alejomalia@gmail.com" className="text-xs text-gray-600 hover:text-black hover:underline transition-colors duration-300">
                    Contact
                </a>
            </div>
        </div>
    </footer>
);


const App = () => {
    const [activeIds, setActiveIds] = React.useState<ActiveIds>({ section: 'home', category: '', concept: '' });

    React.useEffect(() => {
        const getElementTop = (el: HTMLElement | null): number => {
            if (!el) return Infinity;
            // Use getBoundingClientRect for a reliable position relative to the document
            return el.getBoundingClientRect().top + window.scrollY;
        };

        const handleScroll = () => {
            // Add 1px tolerance to fix boundary errors from scroll finishing slightly off
            const scrollPosition = window.scrollY + window.innerHeight * 0.33 + 1; 
            
            let newActiveIds: ActiveIds = { section: 'home', category: '', concept: '' };

            // Determine active section
            for (const section of [...sections].reverse()) {
                const el = document.getElementById(section.id);
                if (getElementTop(el) <= scrollPosition) {
                    newActiveIds.section = section.id;
                    break;
                }
            }
            
            // Determine active sub-levels using an if-else chain for clarity and correctness
            if (newActiveIds.section === 'features') {
                 const featuresSectionData = sections.find(s => s.id === 'features');
                 if (featuresSectionData?.categories) {
                     for (const feature of [...featuresSectionData.categories].reverse()) {
                         const featureEl = document.getElementById(feature.id);
                         if (getElementTop(featureEl) <= scrollPosition) {
                             newActiveIds.category = feature.id;
                             break;
                         }
                     }
                 }
            } else if (newActiveIds.section === 'core') {
                const coreSectionData = sections.find(s => s.id === 'core');
                if (coreSectionData?.categories) {
                    for (const category of [...coreSectionData.categories].reverse()) {
                        const catEl = document.getElementById(category.id);
                        if (getElementTop(catEl) <= scrollPosition) {
                            newActiveIds.category = category.id;
                            break;
                        }
                    }
                    if (newActiveIds.category) {
                        const activeCategoryData = coreSectionData.categories.find(c => c.id === newActiveIds.category);
                        if (activeCategoryData?.concepts) {
                             for (const concept of [...activeCategoryData.concepts].reverse()) {
                                const conEl = document.getElementById(concept.id);
                                if (getElementTop(conEl) <= scrollPosition) {
                                    newActiveIds.concept = concept.id;
                                    break;
                                }
                            }
                        }
                    }
                }
            } else if (newActiveIds.section === 'theory') {
                const theorySectionData = sections.find(s => s.id === 'theory');
                if (theorySectionData?.categories) {
                    for (const category of [...theorySectionData.categories].reverse()) {
                        const catEl = document.getElementById(category.id);
                        if (getElementTop(catEl) <= scrollPosition) {
                            newActiveIds.category = category.id;
                            break;
                        }
                    }
                }
            } else if (newActiveIds.section === 'code') {
                const codeSectionData = sections.find(s => s.id === 'code');
                if (codeSectionData?.categories) {
                    for (const category of [...codeSectionData.categories].reverse()) {
                        const catEl = document.getElementById(category.id);
                        if (getElementTop(catEl) <= scrollPosition) {
                            newActiveIds.category = category.id;
                            break;
                        }
                    }
                    if (newActiveIds.category) {
                        const activeCategoryData = codeSectionData.categories.find(c => c.id === newActiveIds.category);
                        if (activeCategoryData?.concepts) {
                             for (const concept of [...activeCategoryData.concepts].reverse()) {
                                const conEl = document.getElementById(concept.id);
                                if (getElementTop(conEl) <= scrollPosition) {
                                    newActiveIds.concept = concept.id;
                                    break;
                                }
                            }
                        }
                    }
                }
            } else if (newActiveIds.section === 'prelude') {
                // Prelude has no categories, but we want to track its subsections if needed.
                // Since we added IDs to the VisionQuote component, we can track them here.
                const preludeCategories = [
                    'prelude-psychohistory',
                    'prelude-principles',
                    'prelude-methodology',
                    'prelude-application'
                ];
                for (const catId of [...preludeCategories].reverse()) {
                    const catEl = document.getElementById(catId);
                    if (getElementTop(catEl) <= scrollPosition) {
                        newActiveIds.category = catId;
                        break;
                    }
                }
            } else if (newActiveIds.section === 'api') {
                const apiSectionData = sections.find(s => s.id === 'api');
                if (apiSectionData?.categories) {
                    for (const category of [...apiSectionData.categories].reverse()) {
                        const catEl = document.getElementById(category.id);
                        if (getElementTop(catEl) <= scrollPosition) {
                            newActiveIds.category = category.id;
                            break;
                        }
                    }
                }
            } else if (newActiveIds.section === 'docs') {
                const docsSectionData = sections.find(s => s.id === 'docs');
                if (docsSectionData?.categories) {
                    for (const category of [...docsSectionData.categories].reverse()) {
                        const catEl = document.getElementById(category.id);
                        if (getElementTop(catEl) <= scrollPosition) {
                            newActiveIds.category = category.id;
                            break;
                        }
                    }
                }
            } else if (newActiveIds.section === 'research') {
                const researchSectionData = sections.find(s => s.id === 'research');
                if (researchSectionData?.categories) {
                    for (const category of [...researchSectionData.categories].reverse()) {
                        const catEl = document.getElementById(category.id);
                        if (getElementTop(catEl) <= scrollPosition) {
                            newActiveIds.category = category.id;
                            break;
                        }
                    }
                }
            }

            if (JSON.stringify(activeIds) !== JSON.stringify(newActiveIds)) {
                 setActiveIds(newActiveIds);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check
        return () => window.removeEventListener('scroll', handleScroll);
    }, [activeIds]);


    return (
        <div className="font-sans antialiased min-h-screen bg-[#f8fafc] text-gray-900">
             <div className="fixed left-0 top-0 h-screen w-64 hidden lg:flex flex-col z-10 p-8">
                <div className="flex-shrink-0">
                    <img 
                        src="https://res.cloudinary.com/dsecjnd6b/image/upload/v1754577939/CTHmodules_logo_dkef2c.png" 
                        alt="CTHmodules Logo" 
                        className="h-5 w-auto" 
                    />
                </div>
                <div className="flex-grow flex items-center">
                    <Sidebar activeIds={activeIds} />
                </div>
            </div>

            <div className="relative lg:ml-64">
                <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <section id="home" className="flex flex-col justify-center py-16 sm:pt-24 sm:pb-20 scroll-mt-16">
                        <div className="max-w-2xl">
                             <h1 className="font-serif text-5xl sm:text-[4.75rem] font-bold tracking-tight leading-none">
                                The<br />Tetrasociohistorical<br />Context
                            </h1>
                            <img 
                                src="https://res.cloudinary.com/dsecjnd6b/image/upload/v1754567750/cth_illus-01_wnypoo.png" 
                                alt="A technical blueprint, representing the framework's goal of mapping complex patterns." 
                                className="mt-6 w-full rounded-lg object-cover select-none cursor-default"
                                onContextMenu={(e) => e.preventDefault()}
                                draggable={false}
                            />
                            <blockquote className="mt-6 pl-4 border-l-2 border-gray-300">
                                <p className="text-sm text-gray-600 italic">
                                    “You can't connect the dots looking forward; you can only connect them looking backwards. So you have to trust that the dots will somehow connect in your future.”
                                </p>
                                <cite className="mt-2 block text-xs text-gray-500 not-italic">— Steve Jobs, Stanford Commencement Address, 2005</cite>
                            </blockquote>
                            <p className="mt-6 text-base text-gray-600">
                                A theoretical and methodological framework created by Alejo Malia for the quantitative analysis and projection of historical events, conceived as a precursor to Asimov's Psychohistory.
                            </p>
                            <div className="mt-8 border-l-2 border-black pl-4">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-900">New · v4.2</p>
                                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                                    The Empirical Dataset, Analog Matching & EPE Projection release: 12,000 pre-calculated events and 12,000 historical characters across 5,100+ years, historical analogs in milliseconds, and empirical CMN vs RMD forecasts with life-cycle phase, realization windows and a T+0 → T+3 trajectory fan.
                                </p>
                                <ul className="mt-3 space-y-1 text-sm text-gray-600">
                                    <li>Now the <strong className="text-gray-900">past</strong> into auditable data.</li>
                                    <li>Now the <strong className="text-gray-900">present</strong> into a technical diagnosis.</li>
                                    <li>Now the <strong className="text-gray-900">future</strong> into a manageable probability.</li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                            <a
                                href="https://github.com/AlejoMalia/CTHmodules"
                                target="_blank"
                                rel="noopener noreferrer"
                                 className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline"
                            >
                                <BracesIcon className="w-4 h-4 mr-2" />
                                GitHub Repository
                            </a>
                            <a
                                href="https://www.academia.edu/143241159/The_Tetrasociohistorical_Context_A_Quantitative_Model_for_the_Analysis_of_Historical_Events"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline"
                            >
                                <PaperFileIcon className="w-4 h-4 mr-2" />
                                Scientific Paper
                            </a>
 
                            <a
                                href="https://rapidapi.com/alejomalia/api/cthmodules"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-sm font-bold text-gray-900 hover:underline"
                            >
                                <ApiIcon className="w-4 h-4 mr-2" />
                                Official API
                            </a>
                        </div>
                    </section>
                    
                     <section id="features" className="py-16 sm:py-20 scroll-mt-16">
                        <FeaturesSection />
                    </section>

                    <section id="evaluation" className="py-16 sm:py-20 scroll-mt-16">
                        <EvaluationSection />
                    </section>

                    <section id="core" className="py-16 sm:py-20 scroll-mt-16">
                        <FeaturesTable />
                    </section>
                    
                    <section id="theory" className="py-16 sm:py-20 scroll-mt-16">
                        <TheorySection />
                    </section>

                    <section id="philosophy" className="py-16 sm:py-20 scroll-mt-16">
                        <PhilosophySection />
                    </section>

                    <section id="roadmap" className="py-16 sm:py-20 scroll-mt-16">
                        <RoadmapSection />
                    </section>

                    <section id="code" className="py-16 sm:py-20 scroll-mt-16">
                        <CodeSection data={codeDocsDataWithIds} />
                    </section>

                    <section id="prelude" className="min-h-screen flex flex-col justify-center py-16 sm:py-20 scroll-mt-16">
                        <VisionQuote />
                    </section>

                    <section id="api" className="py-16 sm:py-20 scroll-mt-16">
                        <ApiSection />
                    </section>

                    <section id="docs" className="py-16 sm:py-20 scroll-mt-16">
                        <DocsSection />
                    </section>

                    <section id="research" className="py-16 sm:py-20 scroll-mt-16">
                        <ResearchSection />
                    </section>

                     <section id="bibliography" className="py-16 sm:py-20 scroll-mt-16">
                        <BibliographySection />
                    </section>

                    <div className="h-16"></div>
                </main>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default App;
