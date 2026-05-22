import { BookOpenText, CheckCircle2, Clock3, MessageSquareWarning, MessagesSquare, TrendingUp } from "lucide-react";
import { Nav } from "@/components/nav";
import { articles, conversations } from "@/lib/data";

const statusStyles = {
  Open: "bg-fog text-teal",
  Resolved: "bg-lime/35 text-ink",
  Escalated: "bg-coral/15 text-red-800"
};

export default function AdminPage() {
  const escalated = conversations.filter((conversation) => conversation.status === "Escalated").length;
  const resolved = conversations.filter((conversation) => conversation.status === "Resolved").length;

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase text-teal">Admin dashboard</p>
            <h1 className="mt-2 text-3xl font-black">Support operations</h1>
          </div>
          <button className="w-fit rounded-lg bg-teal px-4 py-3 font-black text-white shadow-soft hover:bg-teal/90">Add article</button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <Stat icon={<MessagesSquare size={22} />} label="Conversations" value={String(conversations.length)} />
          <Stat icon={<CheckCircle2 size={22} />} label="Resolved" value={String(resolved)} />
          <Stat icon={<MessageSquareWarning size={22} />} label="Escalated" value={String(escalated)} />
          <Stat icon={<BookOpenText size={22} />} label="Articles" value={String(articles.length)} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-soft">
            <div className="grid grid-cols-[1fr_150px_140px_120px] gap-3 border-b border-ink/10 bg-fog px-4 py-3 text-sm font-black text-ink/70">
              <span>Conversation</span>
              <span>Customer</span>
              <span>Status</span>
              <span>Confidence</span>
            </div>
            <div className="divide-y divide-ink/10">
              {conversations.map((conversation) => (
                <div key={conversation.id} className="grid grid-cols-1 gap-3 px-4 py-4 text-sm md:grid-cols-[1fr_150px_140px_120px] md:items-center">
                  <div>
                    <p className="font-black">{conversation.topic}</p>
                    <p className="text-ink/55">{conversation.lastMessage}</p>
                  </div>
                  <div>
                    <p className="font-bold">{conversation.customer}</p>
                    <p className="text-ink/55">{conversation.email}</p>
                  </div>
                  <span className={`w-fit rounded-full px-3 py-1 text-xs font-black ${statusStyles[conversation.status]}`}>{conversation.status}</span>
                  <span className="font-black">{conversation.confidence}%</span>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
              <h2 className="text-lg font-black">Resolution health</h2>
              <div className="mt-5 space-y-4">
                <Health label="AI confidence" value={82} />
                <Health label="Answer coverage" value={74} />
                <Health label="Escalation quality" value={91} />
              </div>
            </div>

            <div className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
              <h2 className="text-lg font-black">Knowledge articles</h2>
              <div className="mt-4 space-y-3">
                {articles.map((article) => (
                  <div key={article.id} className="rounded-lg border border-ink/10 p-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-black">{article.title}</p>
                      <span className={`rounded-full px-2 py-1 text-xs font-black ${article.status === "Published" ? "bg-fog text-teal" : "bg-ink/10 text-ink"}`}>{article.status}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-ink/55">{article.category}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <div className="text-coral">{icon}</div>
      <p className="mt-4 text-3xl font-black">{value}</p>
      <p className="flex items-center gap-1 text-sm font-bold text-ink/60">
        <TrendingUp size={14} aria-hidden="true" />
        {label}
      </p>
    </div>
  );
}

function Health({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-black">{label}</span>
        <span className="font-bold text-ink/55">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-lime" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
