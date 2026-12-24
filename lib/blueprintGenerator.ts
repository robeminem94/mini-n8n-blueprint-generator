import type { Blueprint, BlueprintFormInput } from "./blueprintTypes";
import { getOpenAIClient } from "./openai";
import { normalizeBlueprint, validateBlueprintStructure } from "./validation";

const disclaimer =
  "This is a conceptual n8n-style blueprint and may need manual configuration before it can run in production.";

// Its message is written by this app and safe to show to the user.
export class InvalidAiResponseError extends Error {}

function extractJsonObject(content: string): unknown {
  const trimmed = content.trim();
  const withoutFence = trimmed
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  return JSON.parse(withoutFence);
}

function buildSystemPrompt() {
  return `You are an expert automation architect who designs conceptual n8n-style workflow blueprints.

Return only valid JSON. Do not include markdown, comments, code fences, or explanatory text outside the JSON object.

Important constraints:
- The blueprint is conceptual planning output, not a guaranteed directly importable n8n workflow.
- Do not claim production readiness or direct n8n import compatibility.
- Use clear, realistic node names and realistic conceptual node types.
- If details are vague, list practical questions or gaps in risksAndMissingInfo.
- Make the explanation understandable for non-technical business owners.
- Estimate complexity from number of steps, number of integrations, conditions, approvals, and data transformation needs.
- The n8nStyleBlueprint should look structurally similar to workflow JSON, but stay conceptual.

Use this exact JSON shape:
{
  "workflowName": "",
  "businessType": "",
  "summary": "",
  "trigger": {
    "name": "",
    "type": "Webhook | Email | Schedule | Manual | App Event | Other",
    "description": "",
    "examplePayload": {}
  },
  "nodes": [
    {
      "id": "",
      "name": "",
      "type": "",
      "purpose": "",
      "input": "",
      "output": "",
      "configurationNotes": ""
    }
  ],
  "connections": [
    {
      "from": "",
      "to": "",
      "condition": ""
    }
  ],
  "workflowLogic": [""],
  "recommendedIntegrations": [
    {
      "tool": "",
      "reason": "",
      "alternative": ""
    }
  ],
  "conditionalLogic": [
    {
      "condition": "",
      "truePath": "",
      "falsePath": ""
    }
  ],
  "risksAndMissingInfo": [""],
  "implementationChecklist": [""],
  "estimatedComplexity": "Low | Medium | High",
  "humanReadableExplanation": "",
  "n8nStyleBlueprint": {
    "name": "",
    "nodes": [
      {
        "id": "",
        "name": "",
        "type": "",
        "parameters": {},
        "position": [0, 0]
      }
    ],
    "connections": {}
  },
  "disclaimer": "${disclaimer}"
}`;
}

function buildUserPrompt(input: BlueprintFormInput) {
  return `Create a conceptual n8n-style automation blueprint from this business workflow request.

Workflow name: ${input.workflowName}
Business type: ${input.businessType}
Workflow description: ${input.workflowDescription}
Trigger source: ${input.triggerSource}
Tools currently used: ${input.toolsCurrentlyUsed || "Not specified"}
Desired end result: ${input.desiredEndResult}
Should include conditional logic: ${input.includeConditionalLogic}
Should include human approval: ${input.includeHumanApproval}
Approximate workflow complexity from user: ${input.approximateComplexity}

Use realistic node types such as Webhook Trigger, Gmail Send Email, HubSpot Search Contact, HubSpot Create Contact, Slack Send Message, IF Condition, Set Data, Google Sheets Append Row, HTTP Request, Notion Create Page, Moneybird Create Contact, Moneybird Create Invoice, CRM Search Record, CRM Update Record, Schedule Trigger, or Manual Trigger when appropriate.

The output must be only valid JSON and must match the exact shape in the system message.`;
}

export async function generateBlueprint(input: BlueprintFormInput): Promise<Blueprint> {
  const openai = getOpenAIClient();
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const completion = await openai.chat.completions.create({
    model,
    temperature: 0.2,
    max_completion_tokens: 8000,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: buildSystemPrompt() },
      { role: "user", content: buildUserPrompt(input) },
    ],
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new InvalidAiResponseError("The AI response was empty.");
  }

  let parsed: unknown;
  try {
    parsed = extractJsonObject(content);
  } catch {
    throw new InvalidAiResponseError("The AI response could not be parsed as valid JSON. Please retry.");
  }

  const validation = validateBlueprintStructure(normalizeBlueprint(parsed));

  if (!validation.ok) {
    throw new InvalidAiResponseError(`The AI response did not match the expected blueprint structure: ${validation.errors.join(" ")}`);
  }

  return validation.data;
}
