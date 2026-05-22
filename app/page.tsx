import Link from "next/link";
import { ArrowRight, BotMessageSquare, BrainCircuit, LifeBuoy, ShieldCheck } from "lucide-react";
import { Nav } from "@/components/nav";
import { articles, conversations } from "@/lib/data";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-fog px-4 py-2 text-sm font-black text-teal">
            <BrainCircuit size={16} aria-hidden="true" />
            Knowledge-base customer support
          </p>
          <h1 className="text-5xl font-black leading-tight tracking-normal md:text-7xl">HelpDesk AI</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-ink/68">
            Give customers instant answers from your own support articles, track unresolved issues, and hand off tricky cases to your team.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-3 font-black text-white shadow-soft hover:bg-teal/90" href="/chat">
              Try chatbot
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="rounded-lg border border-ink/15 bg-white px-5 py-3 font-black hover:bg-fog" href="/admin">
              View admin
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Metric icon={<BotMessageSquare size={20} />} value="24/7" label="AI support" />
            <Metric icon={<ShieldCheck size={20} />} value="Grounded" label="KB answers" />
            <Metric icon={<LifeBuoy size={20} />} value="Human" label="Escalation" />
          </div>
        </div>

        <div className="rounded-xl border border-ink/10 bg-white p-4 shadow-soft">
          <div className="rounded-lg bg-ink p-4 text-white">
            <p className="text-sm font-black text-lime">Live conversation</p>
            <div className="mt-5 space-y-3">
              <Bubble side="left">Hi, can I get a refund for my subscription?</Bubble>
              <Bubble side="right">Customers can request a refund within 14 days of purchase. Refunds are processed in 5 to 7 business days.</Bubble>
              <Bubble side="left">Great, can you send this to my email?</Bubble>
              <Bubble side="right">I can capture your email and create a support follow-up for the billing team.</Bubble>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Panel title="Knowledge articles" value={String(articles.length)} />
            <Panel title="Conversations" value={String(conversations.length)} />
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-4 shadow-soft">
      <div className="text-coral">{icon}</div>
      <p className="mt-3 text-2xl font-black">{value}</p>
      <p className="text-sm font-semibold text-ink/58">{label}</p>
    </div>
  );
}

function Bubble({ children, side }: { children: React.ReactNode; side: "left" | "right" }) {
  return (
    <div className={`max-w-[82%] rounded-lg px-4 py-3 text-sm leading-6 ${side === "right" ? "ml-auto bg-teal text-white" : "bg-white/10 text-white/88"}`}>
      {children}
    </div>
  );
}

function Panel({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-pearl p-4">
      <p className="text-sm font-bold text-ink/60">{title}</p>
      <p className="mt-2 text-3xl font-black">{value}</p>
    </div>
  );
}
