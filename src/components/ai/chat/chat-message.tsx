
import copy from "@/data/copy/components-ai-chat-chat-message.json";
import type { Message } from "@/hooks/use-ai-chat";

export function ChatMessage({ message }: { message: Message }) {
  const user = message.role === "user";
  return (
    <article className={`rounded-2xl p-4 ${user ? "ml-8 bg-violet-50" : "mr-8 bg-violet-100"}`}>
      <p className="mb-2 text-xs font-semibold text-violet-700">
        {user ? "You" : "Portfolio AI"}
      </p>
      <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-800">
        {message.content}
      </p>
      {!!message.sources?.length && (
        <div className="mt-3 border-t border-[#e8dcef] pt-3 text-xs text-slate-600">
          {copy.text001}{message.sources.join("、")}
        </div>
      )}
    </article>
  );
}
