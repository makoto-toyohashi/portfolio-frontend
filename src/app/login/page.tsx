
import copy from "@/data/copy/app-login-page.json";
import { PageHeading } from "@/components/ui/page-heading";
import { redirect } from 'next/navigation';
import { auth0 } from '@/lib/auth0';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: copy.text001 };
export default async function LoginPage() {
  if (await auth0.getSession()) redirect('/account');
  const email = process.env.DEMO_LOGIN_EMAIL;
  const password = process.env.DEMO_LOGIN_PUBLIC_PASSWORD;
  const demoReady = Boolean(email && password);
  const demoHref = `/auth/login?${new URLSearchParams({ returnTo: "/account", login_hint: email ?? "", prompt: "login" })}`;
  return <div className="w-full min-w-0">
    <PageHeading title={copy.text001} description={copy.text002} />
    <section className="mt-8 space-y-4 rounded-2xl border border-violet-100 bg-white/60 p-8">
      <aside className="space-y-2 rounded-xl border border-violet-100 bg-violet-50 p-4 text-sm leading-7 text-slate-700">
        <h2 className="font-semibold text-violet-800">{copy.noticeTitle}</h2>
        <p>{copy.privacyNotice}</p>
        <p>{copy.deletionNotice}</p>
        <p>{copy.demoNotice}</p>
      </aside>
      <a className="block rounded-xl bg-violet-600 p-4 text-center font-semibold text-white hover:bg-violet-600" href="/auth/login?returnTo=/account">{copy.text003}</a>
      <a className="block rounded-xl border border-violet-100 p-4 text-center text-[#44344f]" href="/auth/login?screen_hint=signup&returnTo=/account">{copy.text004}</a>
      <div className="flex items-center gap-3 text-xs text-slate-500"><span className="h-px flex-1 bg-violet-100" />{copy.separator}<span className="h-px flex-1 bg-violet-100" /></div>
      {demoReady ? (
        <div className="space-y-3">
          <a href={demoHref} className="block rounded-xl border border-violet-200 bg-violet-50 p-4 text-center font-semibold text-violet-800 hover:bg-violet-100">{copy.demoLogin}</a>
          <dl className="space-y-1 rounded-lg bg-slate-50 p-3 text-sm break-all"><dt>{copy.demoEmailLabel}</dt><dd className="font-mono">{email}</dd><dt>{copy.demoPasswordLabel}</dt><dd className="font-mono">{password}</dd></dl>
          <p className="text-xs leading-6 text-slate-600">{copy.demoHelp}</p>
        </div>
      ) : <p className="rounded-xl bg-slate-50 p-4 text-center text-sm text-slate-500">{copy.demoUnavailable}</p>}
      <p className="text-xs text-slate-600">{copy.text005}</p>
    </section>
  </div>;
}
