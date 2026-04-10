import { NextRequest, NextResponse } from "next/server";
import { findFormula } from "@/lib/knnSearch";

// Scaffold for future Claude API integration.
// When NEXT_PUBLIC_USE_AI=true, replace findFormula with Claude API call.
// ANTHROPIC_API_KEY must be set in environment.

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { r, g, b } = body as { r: number; g: number; b: number };

  if (
    typeof r !== "number" ||
    typeof g !== "number" ||
    typeof b !== "number"
  ) {
    return NextResponse.json({ error: "Invalid RGB values" }, { status: 400 });
  }

  const results = findFormula(r, g, b);
  return NextResponse.json(results);
}
