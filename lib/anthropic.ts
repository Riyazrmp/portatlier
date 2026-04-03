import Anthropic from '@anthropic-ai/sdk'
import type { ParsedQuery } from './types'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `You are a fashion sourcing assistant. Extract structured search parameters from the buyer's natural language query. Return ONLY valid JSON with these fields (use null for any field not mentioned):
{
  "garmentType": string or null,
  "style": string or null,
  "fabric": string or null,
  "finish": string or null,
  "moq": number or null,
  "leadTimeWeeks": number or null,
  "priceRange": "low" | "mid" | "high" | null,
  "certifications": array of strings or null
}

garmentType examples: "hoodie", "t-shirt", "jeans", "kurta", "jacket", "sweatshirt"
fabric examples: "cotton", "denim", "polyester", "linen", "fleece", "french terry"
finish examples: "washed", "enzyme wash", "pigment dyed", "acid wash"
priceRange: "low" = budget/cheap, "mid" = mid-range/reasonable, "high" = premium/expensive`

const EMPTY_RESULT: ParsedQuery = {
  garmentType: null,
  style: null,
  fabric: null,
  finish: null,
  moq: null,
  leadTimeWeeks: null,
  priceRange: null,
  certifications: null,
}

export async function parseNLQuery(query: string): Promise<ParsedQuery> {
  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 256,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: query }],
    })
    const text = message.content[0].type === 'text' ? message.content[0].text.trim() : '{}'
    return { ...EMPTY_RESULT, ...JSON.parse(text) }
  } catch {
    return EMPTY_RESULT
  }
}
