/**
 * Example usage and template utilities for the enhanced action plan system
 */

import {
  getNicheActionPlan,
  getNicheActionPlanWithTemplate,
  ActionPlanSection,
  UserProfile,
} from '../lib/gemini';

/**
 * Example 1: Generate plan with default sections
 */
export async function exampleDefaultPlan() {
  const plan = await getNicheActionPlan(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses'
  );
  console.log('Default plan:', plan);
}

/**
 * Example 2: Generate plan with custom sections
 */
export async function exampleCustomSections() {
  const customSections: ActionPlanSection[] = [
    {
      name: "Quick Start Checklist",
      instructions: "A single-page checklist of 10 items to complete in the first week.",
      required: true,
    },
    {
      name: "Common Mistakes to Avoid",
      instructions: "List 5 specific mistakes beginners make in this niche and how to avoid them.",
      required: true,
    },
    {
      name: "First Client Case Study",
      instructions: "A realistic case study of landing the first paying client, with actual numbers.",
      required: true,
    },
  ];

  const plan = await getNicheActionPlan(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    customSections
  );
  console.log('Custom sections plan:', plan);
}

/**
 * Example 3: Generate plan with user profile context
 */
export async function exampleWithUserProfile() {
  const userProfile: UserProfile = {
    region: 'Wellington',
    budget: 500,
    timeframe: '30-days',
    experienceLevel: 'Beginner',
    industry: 'Marketing',
  };

  const plan = await getNicheActionPlan(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    undefined, // Use default sections
    userProfile
  );
  console.log('Personalized plan:', plan);
}

/**
 * Example 4: Use pre-built templates
 */
export async function exampleWithTemplates() {
  const userProfile: UserProfile = {
    region: 'Auckland',
    budget: 5000,
    timeframe: '6-months',
    experienceLevel: 'Intermediate',
  };

  // Investor-focused plan
  const investorPlan = await getNicheActionPlanWithTemplate(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    'investor-ready',
    userProfile
  );
  console.log('Investor-ready plan:', investorPlan);

  // Solo operator plan
  const soloPlan = await getNicheActionPlanWithTemplate(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    'solo-operator'
  );
  console.log('Solo operator plan:', soloPlan);

  // Bootstrap plan
  const bootstrapPlan = await getNicheActionPlanWithTemplate(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    'bootstrap-focused'
  );
  console.log('Bootstrap plan:', bootstrapPlan);

  // Scale-ready plan
  const scalePlan = await getNicheActionPlanWithTemplate(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    'scale-ready'
  );
  console.log('Scale-ready plan:', scalePlan);
}

/**
 * Example 5: Combine custom sections with user profile
 */
export async function exampleAdvanced() {
  const customSections: ActionPlanSection[] = [
    {
      name: "Risk Assessment",
      instructions: "Identify top 3 risks for this niche in the NZ market and mitigation strategies.",
      required: true,
    },
    {
      name: "Competitive Landscape",
      instructions: "Name 3-5 existing competitors and how to differentiate from them.",
      required: true,
    },
  ];

  const userProfile: UserProfile = {
    region: 'Regional NZ',
    budget: 2000,
    timeframe: '90-days',
    experienceLevel: 'Intermediate',
    industry: 'Technology',
  };

  const plan = await getNicheActionPlan(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    customSections,
    userProfile
  );
  console.log('Advanced plan:', plan);
}

/**
 * Example 6: Build a custom template
 */
export async function exampleCustomTemplate() {
  // Create a custom "MVP Launch" template
  const mvpLaunchTemplate: ActionPlanSection[] = [
    {
      name: "MVP Definition",
      instructions: "Define the absolute minimum viable product (MVP) with exactly 3 core features.",
      required: true,
    },
    {
      name: "Build Phase (Week 1-2)",
      instructions: "Concrete tasks to build the MVP in 2 weeks using no-code tools only.",
      required: true,
    },
    {
      name: "Launch Phase (Week 3)",
      instructions: "How to launch and get first 10 users in one week.",
      required: true,
    },
    {
      name: "Feedback Loop (Week 4)",
      instructions: "How to collect feedback and iterate based on user input.",
      required: true,
    },
  ];

  const plan = await getNicheActionPlan(
    'AI Workflow Designer for SMEs',
    'Use free AI tools to automate basic admin for Kiwi small businesses',
    mvpLaunchTemplate
  );
  console.log('MVP Launch template plan:', plan);
}

/**
 * Utility: Get template names and descriptions
 */
export const TEMPLATE_CATALOG = {
  'investor-ready': {
    label: 'Investor Ready',
    description: 'Plan optimized for raising capital: includes pitch, financial projections, and TAM analysis.',
    icon: '💰',
  },
  'solo-operator': {
    label: 'Solo Operator',
    description: 'For solo founders: automation strategies, daily sprints, and personal productivity focus.',
    icon: '👤',
  },
  'bootstrap-focused': {
    label: 'Bootstrap Focused',
    description: 'Lean and mean: $0–$500 setup, early revenue tactics, and sustainable growth.',
    icon: '🚀',
  },
  'scale-ready': {
    label: 'Scale Ready',
    description: 'Team-oriented: hiring strategies, automation, and 6-month scaling roadmap.',
    icon: '📈',
  },
};

/**
 * Utility: Get region options
 */
export const REGION_OPTIONS = [
  { value: 'Auckland', label: 'Auckland' },
  { value: 'Wellington', label: 'Wellington' },
  { value: 'Christchurch', label: 'Christchurch' },
  { value: 'Regional NZ', label: 'Regional NZ' },
  { value: 'National', label: 'National' },
];

/**
 * Utility: Get experience level options
 */
export const EXPERIENCE_OPTIONS = [
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Advanced', label: 'Advanced' },
];

/**
 * Utility: Get timeframe options
 */
export const TIMEFRAME_OPTIONS = [
  { value: '30-days', label: '30 Days' },
  { value: '90-days', label: '90 Days' },
  { value: '6-months', label: '6 Months' },
  { value: '1-year', label: '1 Year' },
];
