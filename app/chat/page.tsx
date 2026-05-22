"use client";

import { useState } from "react";
import { Bot, Send, UserRound } from "lucide-react";
import { Nav } from "@/components/nav";
import { articles } from "@/lib/data";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  confidence?: number;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi, I am HelpDesk AI. Ask me about refunds, password resets, support hours, or subscription changes."
    }
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;

    const userMessage = message.trim();
    setMessages((current) => [...current, { role: "user", content: userMessage }]);
    setMessage("");
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message: userMessage })
    });

    const data = await response.json();
    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        content: data.answer ?? "I could not answer that yet. I can escalate this to a support agent.",
        sources: data.sources ?? [],
        confidence: data.confidence
      }
    ]);
    setLoading(false);
  }

  return (
    <main>
      <Nav />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-[1fr_340px]">
        <div className="flex min-h-[720px] flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-soft">
          <div className="border-b border-ink/10 bg-pearl p-5">
            <p className="text-sm font-black uppercase text-teal">Customer chat</p>
            <h1 className="mt-1 text-2xl font-black">Support assistant</h1>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((item, index) => (
              <div key={`${item.role}-${index}`} className={`flex gap-3 ${item.role === "user" ? "justify-end" : "justify-start"}`}>
                {item.role === "assistant" && <Avatar icon={<Bot size={18} />} />}
                <div className={`max-w-[78%] rounded-xl p-4 text-sm leading-7 ${item.role === "user" ? "bg-teal text-white" : "bg-fog text-ink"}`}>
                  {item.content}
                  {item.sources && item.sources.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.sources.map((source) => (
                        <span key={source} className="rounded-full bg-white px-2 py-1 text-xs font-black text-teal">
                          {source}
                        </span>
                      ))}
                    </div>
                  )}
                  {typeof item.confidence === "number" && <p className="mt-2 text-xs font-bold opacity-70">Confidence: {Math.round(item.confidence * 100)}%</p>}
                </div>
                {item.role === "user" && <Avatar icon={<UserRound size={18} />} />}
              </div>
            ))}
            {loading && <p className="text-sm font-bold text-ink/55">HelpDesk AI is checking the knowledge base...</p>}
          </div>

          <form onSubmit={sendMessage} className="border-t border-ink/10 p-4">
            <div className="mb-3 grid gap-3 md:grid-cols-2">
              <input className="h-11 rounded-lg border border-ink/15 px-3 text-sm outline-none focus:border-teal" placeholder="Name for escalation" value={name} onChange={(event) => setName(event.target.value)} />
              <input className="h-11 rounded-lg border border-ink/15 px-3 text-sm outline-none focus:border-teal" placeholder="Email for follow-up" value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <div className="flex gap-3">
              <input className="h-12 flex-1 rounded-lg border border-ink/15 px-3 outline-none focus:border-teal" placeholder="Ask a support question..." value={message} onChange={(event) => setMessage(event.target.value)} />
              <button disabled={loading} className="inline-flex h-12 items-center gap-2 rounded-lg bg-coral px-4 font-black text-white hover:bg-coral/90 disabled:opacity-60">
                <Send size={18} aria-hidden="true" />
                Send
              </button>
            </div>
          </form>
        </div>

        <aside className="h-fit rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
          <p className="text-sm font-black uppercase text-teal">Knowledge base</p>
          <h2 className="mt-1 text-xl font-black">Available articles</h2>
          <div className="mt-5 space-y-3">
            {articles
              .filter((article) => article.status === "Published")
              .map((article) => (
                <div key={article.id} className="rounded-lg border border-ink/10 p-4">
                  <p className="font-black">{article.title}</p>
                  <p className="mt-1 text-sm font-bold text-ink/55">{article.category}</p>
                </div>
              ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

function Avatar({ icon }: { icon: React.ReactNode }) {
  return <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink text-white">{icon}</span>;
}
