export const FUTURE_SKILL_PATH = [
  {
    name: "Systems Thinking & Architecture",
    href: "/courses/systems-thinking-architecture",
    horizon: "5–15 yrs",
    score: 9.5,
    help: "Seeing how pieces fit together when AI generates parts fast",
  },
  {
    name: "Verification, Testing & Security",
    href: "/courses/verification-testing-security",
    horizon: "5–15 yrs",
    score: 9.5,
    help: "Catching bugs, bias, and security flaws before users hit them",
  },
  {
    name: "AI Agent & Workflow Design",
    href: "/courses/ai-agent-workflow-design",
    horizon: "5–10 yrs",
    score: 9,
    help: "Turning repetitive multi-step work into reliable automated pipelines",
  },
  {
    name: "Domain Expertise & Problem Framing",
    href: "/courses/domain-expertise-problem-framing",
    horizon: "5–15 yrs",
    score: 9,
    help: "Knowing the right problem to solve in a specific industry",
  },
  {
    name: "Communication, Trust & Leadership",
    href: "/courses/communication-trust-leadership",
    horizon: "5–15 yrs",
    score: 8.5,
    help: "Aligning people, negotiating trade-offs, and owning outcomes",
  },
  {
    name: "Hands-On & Trade Skills",
    href: "/courses/hands-on-trade-skills",
    horizon: "5–15 yrs",
    score: 8.5,
    help: "Unpredictable real-world work resists pure software automation",
  },
] as const;

export const DIGITAL_TRUST_PATH = [
  {
    name: "AI Agent & Workflow Architects",
    href: "/courses/ai-agent-workflow-architecture",
    growth: null,
    signal: "Design demand",
    growthNote: "Connect agents to software you already run",
    help: "Orchestrate multi-agent systems with one permission per job and a person at the stop",
  },
  {
    name: "AI Governance, Compliance & Safety",
    href: "/courses/ai-governance-compliance-safety",
    growth: null,
    signal: "Tightening rules",
    growthNote: "Bias, provenance, and a signed check",
    help: "Test models for bias, trace data, and use AI to prepare an audit you still sign",
  },
  {
    name: "Data & Research Science",
    href: "/courses/data-science-research-with-ai",
    growth: 35,
    signal: "35%",
    growthNote: "Data scientists. Research scientists: 22%",
    help: "Own the question and the metric. Let AI draft the measurement, not the result",
  },
  {
    name: "Cybersecurity & Digital Trust",
    href: "/courses/cybersecurity-digital-trust",
    growth: 21,
    signal: "21%",
    growthNote: "Information security analysts, through 2035",
    help: "Verify every request, catch a deepfake, and secure systems that act on their own",
  },
] as const;
