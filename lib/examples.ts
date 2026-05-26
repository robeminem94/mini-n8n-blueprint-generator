import type { BlueprintFormInput } from "./blueprintTypes";

export type WorkflowTemplate = BlueprintFormInput & {
  id: string;
  title: string;
  shortDescription: string;
};

export const emptyBlueprintInput: BlueprintFormInput = {
  workflowName: "",
  businessType: "",
  workflowDescription: "",
  triggerSource: "Website form / webhook",
  toolsCurrentlyUsed: "",
  desiredEndResult: "",
  includeConditionalLogic: "Not sure",
  includeHumanApproval: "Not sure",
  approximateComplexity: "Not sure",
};

export const workflowTemplates: WorkflowTemplate[] = [
  {
    id: "lead-intake",
    title: "Lead intake automation",
    shortDescription: "Website form to CRM, email, Slack, and sales follow-up.",
    workflowName: "New lead intake automation",
    businessType: "AI automation agency",
    workflowDescription:
      "When a potential customer fills in a contact form on the website, check if the contact already exists in the CRM. If the contact does not exist, create a new contact. Then send a confirmation email to the customer, notify the sales team in Slack, and create a follow-up task.",
    triggerSource: "Website form / webhook",
    toolsCurrentlyUsed: "Website form, HubSpot, Gmail, Slack",
    desiredEndResult:
      "The lead is stored in the CRM, the customer receives a confirmation email, and sales gets notified.",
    includeConditionalLogic: "Yes",
    includeHumanApproval: "No",
    approximateComplexity: "Medium",
  },
  {
    id: "invoice-routing",
    title: "Invoice request routing",
    shortDescription: "Route invoice requests to finance with validation steps.",
    workflowName: "Invoice request routing",
    businessType: "Professional services company",
    workflowDescription:
      "When a team member submits an invoice request form, check whether all required invoice details are present. If details are missing, ask the requester for more information. If complete, create a draft invoice task for finance and notify the finance Slack channel.",
    triggerSource: "Website form / webhook",
    toolsCurrentlyUsed: "Google Forms, Google Sheets, Slack, Trello",
    desiredEndResult:
      "Finance receives complete invoice requests with a clear task and missing requests are routed back for correction.",
    includeConditionalLogic: "Yes",
    includeHumanApproval: "Yes",
    approximateComplexity: "Medium",
  },
  {
    id: "support-ticket-classification",
    title: "Support ticket classification",
    shortDescription: "Classify incoming tickets and route urgent issues.",
    workflowName: "Support ticket classification",
    businessType: "SaaS support team",
    workflowDescription:
      "When a new support email arrives, classify the request by topic and urgency. If it is urgent, notify the support team in Slack. Create or update a support ticket with the category, priority, and customer details.",
    triggerSource: "Gmail",
    toolsCurrentlyUsed: "Gmail, Slack, Notion",
    desiredEndResult:
      "Support tickets are categorized, urgent issues are highlighted quickly, and the team has a clean queue.",
    includeConditionalLogic: "Yes",
    includeHumanApproval: "Not sure",
    approximateComplexity: "Advanced",
  },
  {
    id: "customer-onboarding",
    title: "New customer onboarding",
    shortDescription: "Create onboarding records and notify internal teams.",
    workflowName: "New customer onboarding",
    businessType: "B2B consultancy",
    workflowDescription:
      "When a deal is marked as won in the CRM, create an onboarding project, send a welcome email to the customer, notify the account manager, and add onboarding tasks for the delivery team.",
    triggerSource: "CRM",
    toolsCurrentlyUsed: "HubSpot, Gmail, Notion, Slack",
    desiredEndResult:
      "Every new customer gets a consistent onboarding process without manual setup work.",
    includeConditionalLogic: "Yes",
    includeHumanApproval: "No",
    approximateComplexity: "Medium",
  },
  {
    id: "appointment-reminder",
    title: "Appointment reminder workflow",
    shortDescription: "Send reminders before appointments and flag no confirmations.",
    workflowName: "Appointment reminder workflow",
    businessType: "Local service business",
    workflowDescription:
      "Every morning, check tomorrow's appointments in Google Sheets. Send a reminder email to each customer. If the customer has not confirmed by the end of the day, notify the operations team.",
    triggerSource: "Schedule",
    toolsCurrentlyUsed: "Google Sheets, Gmail, Slack",
    desiredEndResult:
      "Customers receive timely reminders and operations can follow up on unconfirmed appointments.",
    includeConditionalLogic: "Yes",
    includeHumanApproval: "No",
    approximateComplexity: "Medium",
  },
  {
    id: "form-to-crm",
    title: "Website form to CRM workflow",
    shortDescription: "Capture website submissions and keep CRM data clean.",
    workflowName: "Website form to CRM workflow",
    businessType: "Marketing agency",
    workflowDescription:
      "When someone submits a website inquiry form, validate the email address, add the contact to the CRM, tag the contact by service interest, and append the submission to a Google Sheet for reporting.",
    triggerSource: "Website form / webhook",
    toolsCurrentlyUsed: "Website form, HubSpot, Google Sheets",
    desiredEndResult:
      "New inquiries are captured in the CRM with reporting data stored in Google Sheets.",
    includeConditionalLogic: "Yes",
    includeHumanApproval: "No",
    approximateComplexity: "Simple",
  },
];
