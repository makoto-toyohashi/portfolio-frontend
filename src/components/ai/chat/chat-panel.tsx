"use client";
import copy from "@/data/copy/components-ai-chat-chat-panel.json";


import { useState } from "react";
import { useAiChat } from "@/hooks/use-ai-chat";
import { ChatMessage } from "./chat-message";

const QUESTIONS = [
  copy.text001,
  copy.text002,
  copy.text003,
];

export function ChatPanel() {
  const [input, setInput] = useState("");
  const { messages, pending, error, send, clear } = useAiChat();

  return (
    <section className="space-y-5 rounded-2xl border border-[#e8dcef] bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">{copy.text004}</h2>
        <button type="button" disabled={pending} onClick={clear}
          className="text-sm text-slate-600 hover:text-[#44344f] disabled:opacity-50">
          {copy.text005}
        </button>
      </div>
      <p className="text-sm text-slate-600">{copy.text006}</p>
      <div className="flex flex-wrap gap-2">
        {QUESTIONS.map(question => (
          <button key={question} type="button" disabled={pending}
            onClick={() => setInput(question)}
            className="rounded-full border border-violet-400 px-3 py-2 text-xs text-violet-700 disabled:opacity-50">
            {question}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="max-h-[480px] space-y-3 overflow-y-auto">
        {messages.length === 0 && <p className="text-sm text-slate-600">{copy.text007}</p>}
        {messages.map((message, index) => <ChatMessage key={index} message={message} />)}
        {pending && <p className="animate-pulse text-sm text-violet-700">{copy.text008}</p>}
      </div>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <form className="space-y-2" onSubmit={async event => {
        event.preventDefault();
        if (await send(input)) setInput("");
      }}>
        <textarea aria-label={copy.text009} value={input} maxLength={1000} disabled={pending}
          onChange={event => setInput(event.target.value)} rows={3}
          placeholder={copy.text010}
          className="w-full rounded-xl border border-[#e8dcef] bg-white p-3 text-sm text-[#44344f]" />
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-600">{input.length}{copy.text011}</span>
          <button disabled={pending || !input.trim()}
            className="rounded-xl bg-violet-600 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {pending ? copy.text012 : copy.text013}
          </button>
        </div>
      </form>
    </section>
  );
}
