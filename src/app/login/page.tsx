
import copy from "@/data/copy/app-login-page.json";
import { PageHeading } from "@/components/ui/page-heading";
import { redirect } from 'next/navigation';
import { auth0 } from '@/lib/auth0';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: copy.text001 };
export default async function LoginPage() {
  if (await auth0.getSession()) redirect('/account');
  return <div className="w-full min-w-0">
    <PageHeading title={copy.text001} description={copy.text002} />
    <section className="mt-8 space-y-4 rounded-2xl border border-violet-100 bg-white/60 p-8">
      <a className="block rounded-xl bg-violet-600 p-4 text-center font-semibold text-white hover:bg-violet-600" href="/auth/login?returnTo=/account">{copy.text003}</a>
      <a className="block rounded-xl border border-violet-100 p-4 text-center text-[#44344f]" href="/auth/login?screen_hint=signup&returnTo=/account">{copy.text004}</a>
      <p className="text-xs text-slate-600">{copy.text005}</p>
    </section>
  </div>;
}
