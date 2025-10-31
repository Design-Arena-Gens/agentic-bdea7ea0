import { NextRequest, NextResponse } from "next/server";
import { analyzeReceipt } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    const result = await analyzeReceipt(imageBase64);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Receipt analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze receipt" },
      { status: 500 }
    );
  }
}
