import { NextResponse } from "next/server";
import { APIConnectionTimeoutError, RateLimitError } from "openai";
import { generateBlueprint, InvalidAiResponseError } from "@/lib/blueprintGenerator";
import { validateBlueprintInput } from "@/lib/validation";

export const runtime = "nodejs";
export const maxDuration = 60;

// OpenAI messages can name the organization, limits or part of the key, so they stay in the server log.
function toPublicError(error: unknown) {
  if (error instanceof InvalidAiResponseError) {
    return { status: 502, message: error.message };
  }

  if (error instanceof APIConnectionTimeoutError) {
    return { status: 504, message: "The AI service took too long to respond. Please retry." };
  }

  if (error instanceof RateLimitError) {
    return { status: 503, message: "The AI service is busy or has reached its usage limit. Please retry later." };
  }

  return { status: 500, message: "The AI service is not available right now." };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const validation = validateBlueprintInput(body);

  if (!validation.ok) {
    return NextResponse.json({ error: "Validation failed.", details: validation.errors }, { status: 400 });
  }

  try {
    const blueprint = await generateBlueprint(validation.data);
    return NextResponse.json({ blueprint });
  } catch (error) {
    console.error("Blueprint generation failed.", error);
    const { status, message } = toPublicError(error);

    return NextResponse.json(
      {
        error: "Blueprint generation failed.",
        message,
      },
      { status },
    );
  }
}
