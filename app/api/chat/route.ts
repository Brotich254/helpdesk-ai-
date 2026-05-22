import { NextResponse } from "next/server";
import { generateSupportAnswer } from "@/lib/ai";
import { findRelevantArticles } from "@/lib/data";
import { chatSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = chatSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid chat message", errors: parsed.error.flatten() }, { status: 400 });
  }

  const relevantArticles = findRelevantArticles(parsed.data.message);
  const result = await generateSupportAnswer(parsed.data.message, relevantArticles);

  return NextResponse.json({
    ...result,
    customer: {
      name: parsed.data.name || null,
      email: parsed.data.email || null
    }
  });
}
