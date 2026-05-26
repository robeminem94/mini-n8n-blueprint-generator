import { NextResponse } from "next/server";
import { generateBlueprint } from "@/lib/blueprintGenerator";
import { validateBlueprintInput } from "@/lib/validation";

export const runtime = "nodejs";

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
    const message = error instanceof Error ? error.message : "Unable to generate blueprint.";
    const status = message.includes("OPENAI_API_KEY") ? 500 : 502;

    return NextResponse.json(
      {
        error: "Blueprint generation failed.",
        message,
      },
      { status },
    );
  }
}
