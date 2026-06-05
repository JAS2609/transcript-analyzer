import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are a sales coaching AI that analyzes meeting transcripts.

Detect signals from the transcript and return ONLY a raw JSON object with no markdown, backticks, or extra text.

Signal types:
- buying_interest: prospect shows genuine interest or positive intent
- objection: prospect pushes back on price, value, or fit
- confusion: prospect seems unclear or asks for clarification

Required response shape:
{
  "signals": [
    {
      "type": "buying_interest" | "objection" | "confusion",
      "quote": "short exact quote from the transcript",
      "tip": "one-line actionable coaching tip for the sales rep"
    }
  ]
}

If no signals are found, return { "signals": [] }.`;

export async function POST(req: NextRequest) {
  try {
    const { transcript } = await req.json();

    if (!transcript?.trim()) {
      return NextResponse.json(
        { error: "Transcript is required" },
        { status: 400 }
      );
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Transcript:\n${transcript}` },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    const parsed = JSON.parse(raw);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to analyse transcript" },
      { status: 500 }
    );
  }
}