export type TriggerType = "Webhook" | "Email" | "Schedule" | "Manual" | "App Event" | "Other";
export type EstimatedComplexity = "Low" | "Medium" | "High";
export type FormDecision = "Yes" | "No" | "Not sure";
export type RequestedComplexity = "Simple" | "Medium" | "Advanced" | "Not sure";

export type BlueprintFormInput = {
  workflowName: string;
  businessType: string;
  workflowDescription: string;
  triggerSource: string;
  toolsCurrentlyUsed: string;
  desiredEndResult: string;
  includeConditionalLogic: FormDecision;
  includeHumanApproval: FormDecision;
  approximateComplexity: RequestedComplexity;
};

export type BlueprintNode = {
  id: string;
  name: string;
  type: string;
  purpose: string;
  input: string;
  output: string;
  configurationNotes: string;
};

export type BlueprintConnection = {
  from: string;
  to: string;
  condition: string;
};

export type RecommendedIntegration = {
  tool: string;
  reason: string;
  alternative: string;
};

export type ConditionalLogic = {
  condition: string;
  truePath: string;
  falsePath: string;
};

export type N8nStyleNode = {
  id: string;
  name: string;
  type: string;
  parameters: Record<string, unknown>;
  position: [number, number];
};

export type Blueprint = {
  workflowName: string;
  businessType: string;
  summary: string;
  trigger: {
    name: string;
    type: TriggerType;
    description: string;
    examplePayload: Record<string, unknown>;
  };
  nodes: BlueprintNode[];
  connections: BlueprintConnection[];
  workflowLogic: string[];
  recommendedIntegrations: RecommendedIntegration[];
  conditionalLogic: ConditionalLogic[];
  risksAndMissingInfo: string[];
  implementationChecklist: string[];
  estimatedComplexity: EstimatedComplexity;
  humanReadableExplanation: string;
  n8nStyleBlueprint: {
    name: string;
    nodes: N8nStyleNode[];
    connections: Record<string, unknown>;
  };
  disclaimer: string;
};

export type SavedBlueprint = {
  id: string;
  createdAt: string;
  blueprint: Blueprint;
};
