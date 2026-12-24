import type { Blueprint, BlueprintFormInput } from "./blueprintTypes";

const requiredInputFields: Array<keyof BlueprintFormInput> = [
  "workflowName",
  "businessType",
  "workflowDescription",
  "triggerSource",
  "desiredEndResult",
];

// Keeps the prompt, and with it the OpenAI cost per request, bounded.
export const inputMaxLengths = {
  workflowName: 200,
  businessType: 200,
  workflowDescription: 4000,
  triggerSource: 200,
  toolsCurrentlyUsed: 500,
  desiredEndResult: 1000,
} as const;

const formDecisionValues = ["Yes", "No", "Not sure"] as const;
const requestedComplexityValues = ["Simple", "Medium", "Advanced", "Not sure"] as const;
const triggerTypes = ["Webhook", "Email", "Schedule", "Manual", "App Event", "Other"] as const;
const estimatedComplexities = ["Low", "Medium", "High"] as const;

type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function hasString(record: Record<string, unknown>, key: string): boolean {
  return typeof record[key] === "string" && record[key].trim().length > 0;
}

export function validateBlueprintInput(input: unknown): ValidationResult<BlueprintFormInput> {
  if (!isRecord(input)) {
    return { ok: false, errors: ["Request body must be an object."] };
  }

  const errors: string[] = [];

  for (const field of requiredInputFields) {
    if (!hasString(input, field)) {
      errors.push(`${field} is required.`);
    }
  }

  for (const [field, maxLength] of Object.entries(inputMaxLengths)) {
    if (String(input[field] ?? "").trim().length > maxLength) {
      errors.push(`${field} must be at most ${maxLength} characters.`);
    }
  }

  const includeConditionalLogic = input.includeConditionalLogic;
  const includeHumanApproval = input.includeHumanApproval;
  const approximateComplexity = input.approximateComplexity;

  if (!formDecisionValues.includes(includeConditionalLogic as (typeof formDecisionValues)[number])) {
    errors.push("includeConditionalLogic must be Yes, No, or Not sure.");
  }

  if (!formDecisionValues.includes(includeHumanApproval as (typeof formDecisionValues)[number])) {
    errors.push("includeHumanApproval must be Yes, No, or Not sure.");
  }

  if (!requestedComplexityValues.includes(approximateComplexity as (typeof requestedComplexityValues)[number])) {
    errors.push("approximateComplexity must be Simple, Medium, Advanced, or Not sure.");
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      workflowName: String(input.workflowName).trim(),
      businessType: String(input.businessType).trim(),
      workflowDescription: String(input.workflowDescription).trim(),
      triggerSource: String(input.triggerSource).trim(),
      toolsCurrentlyUsed: String(input.toolsCurrentlyUsed ?? "").trim(),
      desiredEndResult: String(input.desiredEndResult).trim(),
      includeConditionalLogic: includeConditionalLogic as BlueprintFormInput["includeConditionalLogic"],
      includeHumanApproval: includeHumanApproval as BlueprintFormInput["includeHumanApproval"],
      approximateComplexity: approximateComplexity as BlueprintFormInput["approximateComplexity"],
    },
  };
}

function fillMissingText(items: unknown, keys: string[]): unknown {
  if (!Array.isArray(items)) {
    return items;
  }

  return items.map((item) =>
    isRecord(item) ? { ...item, ...Object.fromEntries(keys.map((key) => [key, item[key] ?? ""])) } : item,
  );
}

// The model sometimes returns null or leaves out text that does not apply, such as the input of a trigger node.
export function normalizeBlueprint(value: unknown): unknown {
  if (!isRecord(value)) {
    return value;
  }

  return {
    ...value,
    nodes: fillMissingText(value.nodes, ["purpose", "input", "output", "configurationNotes"]),
    connections: fillMissingText(value.connections, ["condition"]),
    recommendedIntegrations: fillMissingText(value.recommendedIntegrations, ["reason", "alternative"]),
    conditionalLogic: fillMissingText(value.conditionalLogic, ["truePath", "falsePath"]),
  };
}

export function validateBlueprintStructure(value: unknown): ValidationResult<Blueprint> {
  const errors: string[] = [];

  if (!isRecord(value)) {
    return { ok: false, errors: ["Generated blueprint must be a JSON object."] };
  }

  for (const key of ["workflowName", "businessType", "summary", "humanReadableExplanation", "disclaimer"]) {
    if (!hasString(value, key)) {
      errors.push(`${key} must be a non-empty string.`);
    }
  }

  const trigger = value.trigger;
  if (!isRecord(trigger)) {
    errors.push("trigger must be an object.");
  } else {
    for (const key of ["name", "type", "description"]) {
      if (!hasString(trigger, key)) {
        errors.push(`trigger.${key} must be a non-empty string.`);
      }
    }

    if (!triggerTypes.includes(trigger.type as (typeof triggerTypes)[number])) {
      errors.push("trigger.type must use one of the supported trigger type labels.");
    }

    if (!isRecord(trigger.examplePayload)) {
      errors.push("trigger.examplePayload must be an object.");
    }
  }

  if (!Array.isArray(value.nodes) || value.nodes.length === 0) {
    errors.push("nodes must be a non-empty array.");
  } else {
    value.nodes.forEach((node, index) => {
      if (!isRecord(node)) {
        errors.push(`nodes[${index}] must be an object.`);
        return;
      }

      for (const key of ["id", "name", "type"]) {
        if (!hasString(node, key)) {
          errors.push(`nodes[${index}].${key} must be a non-empty string.`);
        }
      }

      for (const key of ["purpose", "input", "output", "configurationNotes"]) {
        if (typeof node[key] !== "string") {
          errors.push(`nodes[${index}].${key} must be a string.`);
        }
      }
    });
  }

  if (!Array.isArray(value.connections)) {
    errors.push("connections must be an array.");
  } else {
    value.connections.forEach((connection, index) => {
      if (!isRecord(connection)) {
        errors.push(`connections[${index}] must be an object.`);
        return;
      }

      for (const key of ["from", "to", "condition"]) {
        if (typeof connection[key] !== "string") {
          errors.push(`connections[${index}].${key} must be a string.`);
        }
      }
    });
  }

  for (const key of ["workflowLogic", "risksAndMissingInfo", "implementationChecklist"]) {
    if (!isStringArray(value[key])) {
      errors.push(`${key} must be an array of strings.`);
    }
  }

  if (!Array.isArray(value.recommendedIntegrations)) {
    errors.push("recommendedIntegrations must be an array.");
  } else {
    value.recommendedIntegrations.forEach((integration, index) => {
      if (!isRecord(integration)) {
        errors.push(`recommendedIntegrations[${index}] must be an object.`);
        return;
      }

      for (const key of ["tool", "reason", "alternative"]) {
        if (typeof integration[key] !== "string") {
          errors.push(`recommendedIntegrations[${index}].${key} must be a string.`);
        }
      }
    });
  }

  if (!Array.isArray(value.conditionalLogic)) {
    errors.push("conditionalLogic must be an array.");
  } else {
    value.conditionalLogic.forEach((condition, index) => {
      if (!isRecord(condition)) {
        errors.push(`conditionalLogic[${index}] must be an object.`);
        return;
      }

      for (const key of ["condition", "truePath", "falsePath"]) {
        if (typeof condition[key] !== "string") {
          errors.push(`conditionalLogic[${index}].${key} must be a string.`);
        }
      }
    });
  }

  if (!estimatedComplexities.includes(value.estimatedComplexity as (typeof estimatedComplexities)[number])) {
    errors.push("estimatedComplexity must be Low, Medium, or High.");
  }

  const n8nStyleBlueprint = value.n8nStyleBlueprint;
  if (!isRecord(n8nStyleBlueprint)) {
    errors.push("n8nStyleBlueprint must be an object.");
  } else {
    if (!hasString(n8nStyleBlueprint, "name")) {
      errors.push("n8nStyleBlueprint.name must be a non-empty string.");
    }

    if (!Array.isArray(n8nStyleBlueprint.nodes)) {
      errors.push("n8nStyleBlueprint.nodes must be an array.");
    } else {
      n8nStyleBlueprint.nodes.forEach((node, index) => {
        if (!isRecord(node)) {
          errors.push(`n8nStyleBlueprint.nodes[${index}] must be an object.`);
          return;
        }

        for (const key of ["id", "name", "type"]) {
          if (!hasString(node, key)) {
            errors.push(`n8nStyleBlueprint.nodes[${index}].${key} must be a non-empty string.`);
          }
        }

        if (!isRecord(node.parameters)) {
          errors.push(`n8nStyleBlueprint.nodes[${index}].parameters must be an object.`);
        }

        if (
          !Array.isArray(node.position) ||
          node.position.length !== 2 ||
          node.position.some((point) => typeof point !== "number")
        ) {
          errors.push(`n8nStyleBlueprint.nodes[${index}].position must be [number, number].`);
        }
      });
    }

    if (!isRecord(n8nStyleBlueprint.connections)) {
      errors.push("n8nStyleBlueprint.connections must be an object.");
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data: value as Blueprint };
}
