
import copy from "@/data/copy/app-assistant-page.json";
import { PageHeading } from "@/components/ui/page-heading";
import { auth0 } from "@/lib/auth0";
import Link from "next/link";
import { ChatPanel } from "@/components/ai/chat/chat-panel";
import { AnalysisPanel } from "@/components/ai/analysis/analysis-panel";

export default async function AssistantPage() {
  const session = await auth0.getSession();

  return (
    <div className="w-full min-w-0 space-y-8 text-slate-800">
      <PageHeading title={copy.text001} description={copy.text002} />
      {session ? (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <ChatPanel />
          <AnalysisPanel />
        </div>
      ) : (
        <section className="rounded-2xl border border-[#e8dcef] bg-white p-6">
          <p className="mb-4 text-sm">{copy.text003}</p>
          <Link
            href="/login"
            className="text-violet-700 hover:underline"
          >
            ログインする
          </Link>
        </section>
      )}
    </div>
  );
}
