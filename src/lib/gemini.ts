import { GoogleGenAI } from "@google/genai";
import { Niche } from "../data/niches";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Section configuration for action plan generation
 */
export interface ActionPlanSection {
  name: string;
  instructions: string;
  required?: boolean; // If true, must appear in output
}

/**
 * User profile context for personalized action plans
 */
export interface UserProfile {
  region?: 'Auckland' | 'Wellington' | 'Christchurch' | 'Regional NZ' | 'National';
  budget?: number; // In NZD
  timeframe?: '30-days' | '90-days' | '6-months' | '1-year';
  experienceLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  industry?: string; // Current industry/background
}

/**
 * Default action plan sections - can be overridden or extended
 */
export const DEFAULT_ACTION_PLAN_SECTIONS: ActionPlanSection[] = [
  {
    name: "Resource Audit // Zero-Cost Start",
    instructions: "List 3 specific free tools with functional URLs (e.g., https://canva.com, https://substack.com) and exactly how to apply each tool to this niche.",
    required: true,
  },
  {
    name: "NZ Market Momentum",
    instructions: "Identify 2 concrete local trends currently affecting this niche. Include recent market signals (e.g., demand growth, emerging competitors, regulatory changes).",
    required: true,
  },
  {
    name: "The 30-Day Execution Matrix",
    instructions: "Break down 3 concrete, sequential action steps to acquire your first NZ client. Include specific platforms (TradeMe, LinkedIn, etc.) and clear milestones.",
    required: true,
  },
  {
    name: "The Alpha Edge (USP)",
    instructions: "How to beat the competition in Auckland vs Regional NZ. Provide distinct positioning strategies for urban vs rural markets.",
    required: true,
  },
  {
    name: "Upskilling & Education",
    instructions: "Mention specific free AU/NZ courses or micro-credentials (prioritize AUT University for NZ residents). Link to real courses that yield immediate skill dividends.",
    required: true,
  },
  {
    name: "Official Resource Nodes",
    instructions: "Include exactly 3 links to: https://www.business.govt.nz/, https://www.ird.govt.nz/, or https://www.regionalbusinesspartners.co.nz/. Provide context for each link.",
    required: true,
  },
];

/**
 * Build a prompt for action plan generation
 */
function buildActionPlanPrompt(
  nicheTitle: string,
  description: string,
  sections: ActionPlanSection[] = DEFAULT_ACTION_PLAN_SECTIONS,
  userProfile?: UserProfile
): string {
  // Build sections text
  const sectionsText = sections
    .map((section, index) => {
      return `${index + 1}. **${section.name}**: ${section.instructions}`;
    })
    .join('\n    ');

  // Build user context if provided
  const userContextText = userProfile
    ? `
    
    User Context:
    - Region: ${userProfile.region || 'Not specified'}
    - Budget: ${userProfile.budget ? `$${userProfile.budget} NZD` : 'Not specified'}
    - Timeframe: ${userProfile.timeframe || 'Not specified'}
    - Experience Level: ${userProfile.experienceLevel || 'Not specified'}
    ${userProfile.industry ? `- Current Industry: ${userProfile.industry}` : ''}
    
    Tailor all advice to the user's specific constraints, region, and experience level.`
    : '';

  return `
    Produce a high-performance business blueprint for the following NZ niche:
    
    Niche: ${nicheTitle}
    Description: ${description}${userContextText}
    
    Format the response with professional Markdown headings.
    Include exactly the following sections with data-backed advice:
    
    ${sectionsText}
    
    IMPORTANT REQUIREMENTS:
    - Be extremely specific. No generic filler or vague advice.
    - All URLs must be functional and directly relevant.
    - Use NZ-specific examples, platforms, and resources.
    - Ground recommendations in current market conditions.
    - Avoid repeating the same advice across sections.
  `;
}

/**
 * Generate a personalized action plan for a niche
 * Supports custom sections and user profile context
 */
export async function getNicheActionPlan(
  nicheTitle: string,
  description: string,
  customSections?: ActionPlanSection[],
  userProfile?: UserProfile
) {
  const model = "gemini-2.0-flash";
  const sections = customSections || DEFAULT_ACTION_PLAN_SECTIONS;
  const prompt = buildActionPlanPrompt(nicheTitle, description, sections, userProfile);

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
    });
    return response.text || "Failed to generate plan. Please try again.";
  } catch (error: any) {
    const isQuotaError = error?.status === 429 || error?.message?.includes('429');
    if (isQuotaError) {
      console.warn("Gemini Quota Exceeded for Plan Generation.");
      return "The strategic synthesis engine is at capacity. High-priority advice: Start with your first client today using an MVP approach on TradeMe or LinkedIn while the system recalibrates.";
    }
    console.error("Gemini Error:", error);
    return "The AI is currently unavailable. Please check your network connection.";
  }
}

/**
 * Generate an action plan with a pre-defined template (e.g., "Investor Ready", "Solo Operator", "Bootstrap-Focused")
 */
export async function getNicheActionPlanWithTemplate(
  nicheTitle: string,
  description: string,
  template: 'investor-ready' | 'solo-operator' | 'bootstrap-focused' | 'scale-ready',
  userProfile?: UserProfile
): Promise<string> {
  const templates: Record<string, ActionPlanSection[]> = {
    'investor-ready': [
      ...DEFAULT_ACTION_PLAN_SECTIONS,
      {
        name: "Investor Pitch (60 seconds)",
        instructions: "A compelling elevator pitch for angel investors or venture capital. Include TAM (Total Addressable Market), traction milestones, and funding ask.",
        required: true,
      },
      {
        name: "Financial Projections",
        instructions: "12-month revenue forecast, unit economics, and break-even timeline for this NZ niche.",
        required: true,
      },
    ],
    'solo-operator': [
      {
        name: "Solo Founder Roadmap",
        instructions: "Realistic solo operation plan: which tasks to automate, which to outsource, which to handle personally.",
        required: true,
      },
      ...DEFAULT_ACTION_PLAN_SECTIONS.filter(s => s.name !== "The 30-Day Execution Matrix"),
      {
        name: "Solo 30-Day Sprint",
        instructions: "Condensed, solo-focused execution: 3 daily habits, 3 weekly milestones, 1 monthly goal.",
        required: true,
      },
    ],
    'bootstrap-focused': [
      {
        name: "$0-$500 Bootstrap Plan",
        instructions: "Absolute minimum viable setup with zero budget or <$500 maximum. Every recommendation must be free or ultra-low cost.",
        required: true,
      },
      ...DEFAULT_ACTION_PLAN_SECTIONS,
      {
        name: "Revenue Before Scale",
        instructions: "How to generate first $500-$1000 quickly to reinvest in growth. Focus on service arbitrage, affiliate revenue, or micro-SaaS.",
        required: true,
      },
    ],
    'scale-ready': [
      ...DEFAULT_ACTION_PLAN_SECTIONS,
      {
        name: "Team & Process Automation",
        instructions: "Where to hire contractors/employees, which processes to automate with no-code tools, systems to put in place for 10x growth.",
        required: true,
      },
      {
        name: "Scaling Playbook (6-Month Roadmap)",
        instructions: "Month-by-month milestones to scale from 1-person to team operation. Include hiring, tool stack, and revenue targets.",
        required: true,
      },
    ],
  };

  const selectedTemplate = templates[template] || DEFAULT_ACTION_PLAN_SECTIONS;
  return getNicheActionPlan(nicheTitle, description, selectedTemplate, userProfile);
}

export async function generateCustomNiche(userPrompt: string): Promise<Partial<Niche>> {
  const model = "gemini-2.0-flash";
  const prompt = `
    Generate a unique, high-potential, and specifically LOW-COST (ideally $0 startup) money-making niche for the New Zealand market based on this request: "${userPrompt}".
    
    The response MUST be a JSON object with the following fields:
    - title: A short, catchy name.
    - category: One of "Digital", "Service", "Local", "Creative", or "Tech".
    - difficulty: One of "Beginner", "Intermediate", or "Expert".
    - shortDescription: A one-sentence summary.
    - potential: One of "$", "$$", or "$$$".
    - startupCost: A number from 0-2 (MUST be low).
    - timeCommitment: A number from 1-10.
    - marketSaturation: A number from 1-10.
    - skillRequired: A number from 1-10.
    
    Only return the JSON object, no other text.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
    });
    const text = response.text || "{}";
    const jsonString = text.replace(/```json|```/g, "").trim();
    return JSON.parse(jsonString);
  } catch (error: any) {
    const isQuotaError = error?.status === 429 || error?.message?.includes('429');
    if (isQuotaError) {
      throw new Error("SYNTHESIS_RECHARGING: The agent has exhausted its neural tokens. Try again in 60 seconds.");
    }
    console.error("Custom Niche Generation Error:", error);
    throw error;
  }
}

export async function generateDailyNicheDiscovery(): Promise<Partial<Niche>> {
  const model = "gemini-2.0-flash";
  const prompt = `
    Generate a completely new, high-potential "Daily Alpha" business niche for the New Zealand market.
    It should be an emerging opportunity (e.g. involving new tech like AI, or a specific local need).
    
    The response MUST be a JSON object with the following fields:
    - title: A short, catchy name.
    - category: One of "Digital", "Service", "Local", "Creative", or "Tech".
    - difficulty: One of "Beginner", "Intermediate", or "Expert".
    - shortDescription: A one-sentence summary.
    - potential: One of "$", "$$", or "$$$".
    - startupCost: A number from 0-10.
    - timeCommitment: A number from 1-10.
    - marketSaturation: A number from 1-10.
    - skillRequired: A number from 1-10.
    
    Only return the JSON object, no other text.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
    });
    const text = response.text || "{}";
    const jsonString = text.replace(/```json|```/g, "").trim();
    return JSON.parse(jsonString);
  } catch (error: any) {
    const isQuotaError = error?.status === 429 || error?.message?.includes('429');
    if (isQuotaError) {
      console.warn("Daily Niche Quota Hit. Using static archive fallback.");
      return {
        title: "Micro-SaaS for NZ Tradies",
        category: "Tech",
        difficulty: "Intermediate",
        shortDescription: "Specialized booking forms for local Auckland contractors.",
        potential: "$$$",
        startupCost: 1,
        timeCommitment: 8,
        marketSaturation: 3,
        skillRequired: 7
      };
    }
    console.error("Daily Niche Generation Error:", error);
    throw error;
  }
}

export async function generateNicheImage(nicheTitle: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp-image-generation",
      contents: {
        parts: [
          {
            text: `A high-quality, professional photography representing the business niche: "${nicheTitle}". 
            Style: Modern, brutalist architectural aesthetic, sharp lighting, realistic textures, New Zealand business context. 
            Composition: Clean, centered, professional.`,
          },
        ],
      },
      config: {
        responseModalities: ["IMAGE"],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error: any) {
    const isQuotaError = error?.status === 429 || error?.message?.includes('429') || error?.code === 429 || JSON.stringify(error).includes('429');
    
    if (isQuotaError) {
      console.warn("Gemini Image Quota Exceeded. Using high-quality source fallback.");
      return "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop";
    }

    console.error("Gemini Image Error:", error);
    return null;
  }
}
