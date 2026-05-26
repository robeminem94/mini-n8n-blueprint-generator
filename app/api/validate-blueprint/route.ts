import { NextResponse } from "next/server";
import { validateBlueprintStructure } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ valid: false, errors: ["Invalid JSON request body."] }, { status: 400 });
  }

  const blueprint = typeof body === "object" && body !== null && "blueprint" in body ? body.blueprint : body;
  const validation = validateBlueprintStructure(blueprint);

  if (!validation.ok) {
    return NextResponse.json({ valid: false, errors: validation.errors }, { status: 400 });
  }

  return NextResponse.json({ valid: true });
}
