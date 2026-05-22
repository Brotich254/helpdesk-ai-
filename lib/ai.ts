import type { Article } from "@/lib/data";

export async function generateSupportAnswer(question: string, articles: Article[]) {
  if (!process.env.OPENAI_API_KEY) {
    return buildFallbackAnswer(question, articles);
  }

  const context = articles.map((article) => `Title: ${article.title}\nCategory: ${article.category}\nContent: ${article.content}`).join("\n\n");

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "You are HelpDesk AI. Answer customer support questions using only the provided knowledge base context. If the answer is not in the context, say you need to escalate to a human support agent."
        },
        {
          role: "user",
          content: `Knowledge base:\n${context || "No matching articles found."}\n\nCustomer question:\n${question}`
        }
      ]
    })
  });

  if (!response.ok) {
    return buildFallbackAnswer(question, articles);
  }

  const data = (await response.json()) as { output_text?: string };

  return {
    answer: data.output_text ?? buildFallbackAnswer(question, articles).answer,
    confidence: articles.length > 0 ? 0.86 : 0.38,
    sources: articles.map((article) => article.title),
    escalated: articles.length === 0
  };
}

function buildFallbackAnswer(question: string, articles: Article[]) {
  if (articles.length === 0) {
    return {
      answer:
        "I could not find a confident answer in the knowledge base. I can collect your details and escalate this to a human support agent.",
      confidence: 0.34,
      sources: [],
      escalated: true
    };
  }

  const sourceList = articles.map((article) => article.title).join(", ");
  const summary = articles.map((article) => article.content).join(" ");

  return {
    answer: `Based on the support knowledge base, ${summary} If this does not fully answer your question about "${question}", I can escalate it to a human support agent.`,
    confidence: Math.min(0.92, 0.58 + articles.length * 0.11),
    sources: articles.map((article) => article.title),
    escalated: false,
    sourceList
  };
}
