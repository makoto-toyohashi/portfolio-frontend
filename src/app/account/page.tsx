
import copy from "@/data/copy/app-account-page.json";
import { PageHeading } from "@/components/ui/page-heading";
import { auth0 } from '@/lib/auth0';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:copy.text001};
export default async function AccountPage() {
  const session = await auth0.getSession();
  if (!session) redirect('/auth/login?returnTo=/account');
  const {user} = session;
  const fields = [[copy.text002,user.sub],[copy.text003,user.name ?? copy.text004],[copy.text005,user.email ?? copy.text004],[copy.text006,user.email_verified === true ? copy.text007 : copy.text008]];
  return <div className="w-full min-w-0">
    <PageHeading title={copy.text001} description={copy.text009} />
    <section className="mt-8 rounded-2xl border border-violet-100 bg-white/60 p-6 sm:p-8">
      <p className="text-sm text-emerald-400">{copy.text010}</p>
      <dl className="mt-6 divide-y divide-violet-100">{fields.map(([label,value])=><div key={label} className="py-4"><dt className="text-sm text-slate-600">{label}</dt><dd className="mt-1 break-all text-[#44344f]">{value}</dd></div>)}</dl>
      <a className="mt-6 inline-block rounded-lg border border-violet-200 px-5 py-3 text-[#44344f]" href="/auth/logout">{copy.text011}</a>
    </section>
    <Link href="/" className="mt-6 inline-block text-violet-700">{copy.text012}</Link>
  </div>;
}
