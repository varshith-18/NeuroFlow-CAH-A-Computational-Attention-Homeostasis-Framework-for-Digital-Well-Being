export const attentionTrend = [
  { day: "Mon", score: 58, coins: 76 },
  { day: "Tue", score: 64, coins: 81 },
  { day: "Wed", score: 52, coins: 63 },
  { day: "Thu", score: 68, coins: 88 },
  { day: "Fri", score: 72, coins: 91 },
  { day: "Sat", score: 75, coins: 96 },
  { day: "Sun", score: 78, coins: 99 },
];

export const attentionPortfolio = [
  { week: "W1", invested: 42, spent: 18, returns: 54, debt: 12, capital: 68, roi: 300 },
  { week: "W2", invested: 49, spent: 21, returns: 61, debt: 11, capital: 78, roi: 290 },
  { week: "W3", invested: 58, spent: 17, returns: 70, debt: 9, capital: 92, roi: 412 },
  { week: "W4", invested: 66, spent: 15, returns: 79, debt: 8, capital: 110, roi: 527 },
];

export const switchingPenaltyTimeline = [
  { week: "W1", spbi: 98, recoveryTrend: 38 },
  { week: "W2", spbi: 91, recoveryTrend: 41 },
  { week: "W3", spbi: 76, recoveryTrend: 49 },
  { week: "W4", spbi: 61, recoveryTrend: 57 },
];

export const neuroplasticityMap = [
  { label: "Cue", value: "Boredom", strength: 62 },
  { label: "Old routine", value: "Night scrolling", strength: 48 },
  { label: "Replacement", value: "Breath reset", strength: 74 },
  { label: "Reward", value: "Calmness streak", strength: 80 },
];

export const habitGraphNodes = [
  { id: "triggers", label: "Distraction triggers", nodeType: "trigger", strength: 46, x: 12, y: 36 },
  { id: "interventions", label: "Interventions", nodeType: "intervention", strength: 68, x: 36, y: 16 },
  { id: "habits", label: "Habits", nodeType: "habit", strength: 72, x: 62, y: 34 },
  { id: "loops", label: "Focus loops", nodeType: "loop", strength: 84, x: 82, y: 56 },
];

export const habitGraphEdges = [
  { source: "Distraction triggers", target: "Interventions", repetition: 18, reinforcementStrength: 55, relapseProbability: 0.42, weight: 0.58 },
  { source: "Interventions", target: "Habits", repetition: 16, reinforcementStrength: 72, relapseProbability: 0.28, weight: 0.74 },
  { source: "Habits", target: "Focus loops", repetition: 22, reinforcementStrength: 81, relapseProbability: 0.19, weight: 0.89 },
];

export const digitalWellnessWeights = [
  { label: "Attention", weight: 25 },
  { label: "Sleep", weight: 20 },
  { label: "Detox", weight: 15 },
  { label: "Focus consistency", weight: 20 },
  { label: "Habit strength", weight: 20 },
];

export const switchingHeatmap = [
  { hour: "08", switches: 2 },
  { hour: "10", switches: 5 },
  { hour: "12", switches: 9 },
  { hour: "14", switches: 7 },
  { hour: "16", switches: 10 },
  { hour: "18", switches: 6 },
  { hour: "20", switches: 4 },
];

export const dopamineExposure = [
  { label: "Shorts", value: 38 },
  { label: "Reels", value: 29 },
  { label: "Feeds", value: 19 },
  { label: "Search", value: 14 },
];

export const focusSessions = [
  { title: "Deep work sprint", duration: "90m", result: "Attention score +18" },
  { title: "Night detox", duration: "20m", result: "Sleep risk -12" },
  { title: "Overthinking reset", duration: "8m", result: "Stress down" },
];

export const featureHighlights = [
  "Attention Wallet / focus portfolio",
  "Switching Penalty Calculator",
  "Digital Wellness Score",
  "Neuroplasticity Rewiring Map",
  "Dopamine Balance Dashboard",
  "AI Wellness Coach",
];

export const testimonials = [
  {
    quote: "It feels like a wellness product, not a guilt-tripping tracker.",
    name: "Ava, Design Student",
  },
  {
    quote: "The switching penalty view made my distraction visible for the first time.",
    name: "Noah, Product Manager",
  },
  {
    quote: "The attention wallet is the most intuitive habit metaphor I have seen.",
    name: "Mina, Founder",
  },
];

export const dashboardCards = [
  { label: "Attention Score", value: 61, delta: "+8 today" },
  { label: "Focus Streak", value: "12 days", delta: "Longest: 21" },
  { label: "Dopamine Balance", value: 45, delta: "High stimulation: 2h" },
  { label: "Switching Lost", value: "47m", delta: "14 app hops" },
  { label: "Downtime", value: 44, delta: "Brain rest due" },
  { label: "Sleep Score", value: 58, delta: "Screen drift at night" },
];

export const adminStats = [
  { label: "Weekly active users", value: "12.4k" },
  { label: "Average focus gain", value: "+14%" },
  { label: "Detox completion", value: "73%" },
  { label: "Coach satisfaction", value: "4.8/5" },
];

export const pricingTiers = [
  {
    name: "Starter",
    price: "$0",
    description: "Daily attention insights and habit nudges.",
    features: ["Attention Wallet", "Basic dashboard", "Weekly report"],
  },
  {
    name: "Plus",
    price: "$12",
    description: "AI coach, detox mode, and deeper analytics.",
    features: ["AI coach", "Detox automation", "Sleep guardian", "Realtime sessions"],
  },
  {
    name: "Team",
    price: "$29",
    description: "For cohorts, classrooms, and accountability circles.",
    features: ["Shared challenges", "Admin insights", "Cohort analytics", "Custom policies"],
  },
];
