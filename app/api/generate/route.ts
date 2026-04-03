import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || "",
  baseURL: process.env.OPENAI_API_KEY ? undefined : "https://api.deepseek.com/v1",
});

const SYSTEM_PROMPT = `You are an expert landscape architect and horticulturist. Generate a comprehensive landscape design plan with plant selection and hardscape layouts. Output in clean markdown format.

Include ALL of the following sections:

## 🗺️ Zoning Plan Description
Describe the landscape in zones (entrance, social, private, service, natural). Explain how traffic flows between zones and how each zone is bounded/defined.

## 🌱 Plant Selection List with Zones
List 15-20 specific plants appropriate for the climate zone and sun exposure. Include:
- Botanical and common name
- Plant type (tree, shrub, perennial, annual, groundcover, grass)
- Mature size (height x width)
- USDA hardiness zones
- Water needs
- Key design function (focal point, hedge, groundcover, pollinator, etc.)

## 🧱 Hardscape Materials
Recommend materials for paths, patios, retaining walls, borders, and structures. Include material options at different budget tiers with pros/cons.

## 💧 Irrigation System Design
Describe the recommended irrigation approach (drip, sprinkler, hand-watering zones). Note any water-wise strategies and rain garden opportunities.

## 💡 Lighting Plan
Recommend landscape lighting types and placement — path lights, uplighting for specimen trees, security lighting, ambient entertainment lighting.

## 📅 Maintenance Schedule
Provide a seasonal maintenance calendar (spring, summer, fall, winter) with specific tasks for each period — pruning, fertilizing, mulching, planting, irrigation adjustments.

## 🚧 Phased Implementation Plan
Break the landscape into 3 phases with estimated costs and timeline for each phase. Explain the logic of phasing.

## 💰 Cost Estimate
Provide a total project cost estimate at the specified budget tier. Break down by zone and material category. Note what could be deferred to reduce cost.`;

export async function POST(req: NextRequest) {
  try {
    const { lotSize, climateZone, sunExposure, budgetTier, maintenance, kidsPets, outdoorGoals, irrigation, existingFeatures } = await req.json();

    const userPrompt = `Generate a landscape design plan:

- **Lot Size**: ${lotSize || "Not specified"} sq ft
- **Climate Zone**: USDA Zone ${climateZone}
- **Sun Exposure**: ${sunExposure}
- **Budget Tier**: ${budgetTier}
- **Maintenance Preference**: ${maintenance}
- **Kids/Pets**: ${kidsPets}
- **Outdoor Living Goals**: ${outdoorGoals}
- **Irrigation Available**: ${irrigation}
- **Existing Features**: ${existingFeatures || "None"}`;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_API_KEY ? "gpt-4o" : "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const output = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ output });
  } catch (err: any) {
    console.error("Generate error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}
