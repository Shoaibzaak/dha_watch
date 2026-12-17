"use client";

import { useRef, useState } from "react";
import { answerQuestion, QUICK_QUESTIONS } from "@/lib/assistant";
import { brand, type Sector } from "@/data/site";

interface Msg {
  role: "user" | "assistant";
  text: string;
}

/** Rule-based DHA Watch assistant — answers from site data, no API key. */
export default function ChatAssistant({ sectors }: { sectors: Sector[] }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: 'Assalam o Alaikum! I\'m the DHA Watch assistant. Ask me a DHA Gujranwala sector price (for example "5 Marla in Sector A"), tell me your budget, or ask about buying from abroad.',
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  function ask(text: string) {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }, { role: "assistant", text: answerQuestion(q, sectors) }]);
    setInput("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-50 flex h-[min(480px,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-gold-500/40 bg-white shadow-2xl">
          <div className="bg-navy-900 px-4 py-3 text-white">
            <p className="font-bold">DHA Watch Assistant</p>
            <p className="text-xs text-gold-300">Gujranwala prices · city info · overseas guides</p>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`whitespace-pre-line break-words rounded-xl px-3 py-2 ${
                  m.role === "user" ? "ml-8 bg-navy-900 text-gold-100" : "mr-8 bg-cream text-neutral-800"
                }`}
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="border-t border-gold-500/20 px-3 py-2">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => ask(q)}
                  className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-navy-900 ring-1 ring-gold-500/40 hover:bg-gold-100"
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              className="mt-2 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a sector, budget, city..."
                className="min-w-0 flex-1 rounded-full border border-neutral-300 px-3.5 py-2 text-sm"
                aria-label="Ask the DHA Watch assistant"
              />
              <button type="submit" className="rounded-full bg-gold-500 px-4 py-2 text-sm font-bold text-navy-950 hover:bg-gold-400">
                Ask
              </button>
            </form>
            <p className="mt-2 text-center text-[11px] text-neutral-500">
              Need a human?{" "}
              <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="font-bold text-teal2-700 underline">
                DM Zaak {brand.instagramHandle}
              </a>
            </p>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close DHA Watch assistant" : "Open DHA Watch assistant"}
        className="fixed bottom-5 right-4 z-50 rounded-full bg-navy-900 px-5 py-3.5 font-extrabold text-gold-300 shadow-2xl ring-2 ring-gold-500/70 transition hover:bg-navy-800"
      >
        {open ? "Close ✕" : "Ask DHA Watch"}
      </button>
    </>
  );
}
