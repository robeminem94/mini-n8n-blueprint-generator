# Mini n8n Blueprint Generator

Mini n8n Blueprint Generator is a practical AI automation web app that turns a plain-language business process into a conceptual n8n-style workflow blueprint. It is designed as a portfolio-ready project that demonstrates AI workflow generation, structured JSON output, reusable TypeScript types, server-side API integration, and local blueprint management.

The app helps users understand what triggers, nodes, conditions, integrations, and implementation steps may be needed before building an automation in n8n.

## Screenshots

Screenshots can be added here after running the app locally.

- Landing page
- Blueprint generator
- Blueprint result cards
- Saved blueprints library
- Documentation page

## Features

- Professional SaaS-style landing page
- AI-powered blueprint generation using the OpenAI API
- Structured workflow output with summary, trigger, nodes, connections, logic, integrations, risks, checklist, and conceptual JSON
- Reusable TypeScript types for form input and generated blueprint output
- Server-side API route that validates input, calls OpenAI, parses JSON, and validates the response shape
- Example workflow templates that fill the form automatically
- Copy buttons for full JSON, checklist, and client explanation
- Local storage saving for generated blueprints
- Saved blueprints page with search, complexity filter, trigger filter, view details, and delete actions
- Documentation page explaining conceptual blueprints, triggers, nodes, connections, and limitations
- Responsive Tailwind CSS interface with cards, badges, empty states, loading states, and error states

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- OpenAI API
- Browser local storage

## How It Works

1. The user describes a business workflow in plain language.
2. The app sends the validated form data to `/api/generate-blueprint`.
3. The server-side route calls the OpenAI API with instructions to return only valid JSON.
4. The JSON is parsed and validated against the expected blueprint structure.
5. The frontend displays the result in clean, readable cards.
6. The user can copy sections or save the blueprint locally.

## How to Run Locally

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.local.example .env.local
```

Add your OpenAI API key to `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Start the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

## OpenAI API Key

The OpenAI API key is used only on the server side in the API route. It should never be exposed in frontend code.

Required environment variable:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Optional model override:

```env
OPENAI_MODEL=gpt-4o-mini
```

## Example Workflow Input

```text
Workflow name:
New lead intake automation

Business type:
AI automation agency

Workflow description:
When a potential customer fills in a contact form on the website, check if the contact already exists in the CRM. If the contact does not exist, create a new contact. Then send a confirmation email to the customer, notify the sales team in Slack, and create a follow-up task.

Trigger source:
Website form / webhook

Tools currently used:
Website form, HubSpot, Gmail, Slack

Desired end result:
The lead is stored in the CRM, the customer receives a confirmation email, and sales gets notified.

Conditional logic:
Yes

Human approval:
No

Complexity:
Medium
```

## Example Generated Output

Short conceptual workflow:

```text
Website form -> Check CRM contact -> IF contact exists -> Create or update contact -> Send confirmation email -> Notify Slack -> Create follow-up task
```

Example conceptual JSON excerpt:

```json
{
  "workflowName": "New lead intake automation",
  "trigger": {
    "name": "Website Form Webhook",
    "type": "Webhook",
    "description": "Starts when a new contact form submission is received."
  },
  "nodes": [
    "Webhook Trigger",
    "HubSpot Search Contact",
    "IF Condition",
    "HubSpot Create Contact",
    "Gmail Send Email",
    "Slack Send Message",
    "CRM Create Follow-up Task"
  ],
  "disclaimer": "This is a conceptual n8n-style blueprint and may need manual configuration before it can run in production."
}
```

## What I Learned

- How to design an AI prompt that returns predictable, structured JSON
- How to separate server-side AI logic from frontend UI code
- How to validate user input and AI-generated output before rendering it
- How to model workflow concepts with shared TypeScript types
- How to build a useful local-storage dashboard without adding unnecessary backend complexity
- How to communicate automation concepts clearly to both technical and non-technical users

## Why This Project Matters

Many businesses understand their manual processes but struggle to translate them into automation logic. This project demonstrates how AI can convert plain-language workflow descriptions into structured automation blueprints with triggers, nodes, conditions, and implementation steps.

## Limitations

- The generated blueprint is conceptual.
- Version 1 does not guarantee direct n8n import compatibility.
- Manual configuration is still required inside n8n.
- Real credentials and production authentication are not included.
- Production apps should include authentication, rate limiting, audit logging, and stronger abuse prevention.
- Local storage is browser-specific and not suitable for team collaboration.

## Future Improvements

- Real n8n import/export compatibility
- Visual workflow canvas
- Drag-and-drop node editor
- Supabase authentication
- Team workspaces
- More integrations
- Blueprint validation against actual n8n node schemas
- Direct n8n API deployment
- PDF export
- Multi-language support
- Template marketplace

## Portfolio Notes

Suggested GitHub repository description:

```text
AI-powered Next.js app that turns business process descriptions into conceptual n8n-style automation blueprints with structured JSON, workflow logic, local saving, and implementation checklists.
```

Suggested CV bullet:

```text
Built a full-stack AI automation planning tool with Next.js, TypeScript, Tailwind CSS, and OpenAI that converts business workflow descriptions into structured n8n-style blueprints, including nodes, triggers, conditional logic, risks, and implementation checklists.
```
