"use client";
import copy from "@/data/copy/components-contact-contact-page.json";

import { PageHeading } from "@/components/ui/page-heading";


import { useState } from "react";
import Link from "next/link";

import { ContactForm } from "@/components/contact/contact-form";

import {
  contactConfig,
  type ContactMode,
} from "@/config/contact";

import { FaGithub } from "react-icons/fa";

import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Code2,
  Briefcase,
  MessageSquare,
  ShieldCheck,
  Plus,
  CheckCircle2,
  Layers,
  Monitor,
  Settings2,
  AlertCircle,
} from "lucide-react";

// ========================================
// お問い合わせ種別
// ========================================

const contactCategories = [
  {
    icon: Code2,
    title: copy.text001,
    subtitle: copy.text002,
    description:
      copy.text003,
  },
  {
    icon: Briefcase,
    title: copy.text004,
    subtitle: copy.text005,
    description:
      copy.text006,
  },
  {
    icon: Monitor,
    title: copy.text007,
    subtitle: copy.text008,
    description:
      copy.text009,
  },
  {
    icon: Layers,
    title: copy.text010,
    subtitle: copy.text011,
    description:
      copy.text012,
  },
  {
    icon: MessageSquare,
    title: copy.text013,
    subtitle: copy.text014,
    description:
      copy.text015,
  },
];

// ========================================
// デモモード用FAQ
// ========================================

const demoFaqs = [
  {
    question:
      copy.text016,
    answer:
      copy.text017,
  },
  {
    question:
      copy.text018,
    answer:
      copy.text019,
  },
  {
    question:
      copy.text020,
    answer:
      copy.text021,
  },
  {
    question:
      copy.text022,
    answer:
      copy.text023,
  },
  {
    question:
      copy.text024,
    answer:
      copy.text025,
  },
];

// ========================================
// 本番モード用FAQ
// ========================================

const productionFaqs = [
  {
    question:
      copy.text026,
    answer: contactConfig.productionEnabled
      ? copy.text027
      : copy.text028,
  },
  {
    question:
      copy.text029,
    answer:
      contactConfig.productionEnabled &&
      contactConfig.acceptingProjects
        ? copy.text030
        : copy.text031,
  },
  {
    question:
      copy.text032,
    answer: contactConfig.productionEnabled
      ? copy.text033
      : copy.text034,
  },
  {
    question:
      copy.text035,
    answer:
      copy.text036,
  },
];

// ========================================
// モード切り替えコンポーネント
// ========================================

type ModeToggleProps = {
  mode: ContactMode;
  onChange: (mode: ContactMode) => void;
  disabled?: boolean;
};

function ModeToggle({
  mode,
  onChange,
  disabled = false,
}: ModeToggleProps) {

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-100 bg-white p-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-violet-900"><Settings2 size={18} /> {copy.text037}</div>
      <div className="inline-flex rounded-full bg-violet-50 p-1" role="group" aria-label={copy.text037}>
        {(["demo", "production"] as const).map((value) => (
          <button key={value} type="button" disabled={disabled} aria-pressed={mode === value} onClick={() => onChange(value)} className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${mode === value ? "bg-violet-700 text-white shadow-sm" : "text-violet-800 hover:bg-pink-100"}`}>
            {value === "demo" ? copy.text038 : copy.text039}
          </button>
        ))}
      </div>
    </div>
  );
}

function AvailabilityNotice() {

  const enabled =
    contactConfig.productionEnabled;

  const accepting =
    enabled && contactConfig.acceptingProjects;

  return (
    <section
      className={`rounded-2xl border p-6 sm:p-8 ${
        accepting
          ? "border-emerald-500/20 bg-emerald-500/5"
          : "border-amber-500/20 bg-amber-500/5"
      }`}
    >

      <div className="flex items-start gap-4">

        {accepting ? (

          <CheckCircle2
            size={24}
            className="shrink-0 text-emerald-400"
          />

        ) : (

          <AlertCircle
            size={24}
            className="shrink-0 text-amber-400"
          />

        )}

        <div>

          <p className="font-mono text-xs tracking-widest text-slate-600">
            {copy.text040}
          </p>

          <h2 className={`mt-3 text-lg font-semibold ${
            accepting
              ? "text-emerald-400"
              : "text-amber-400"
          }`}>

            {!enabled
              ? copy.text041
              : accepting
                ? copy.text030
                : copy.text042}

          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">

            {!enabled
              ? copy.text043
              : accepting
                ? copy.text044
                : copy.text045}

          </p>

        </div>

      </div>

    </section>
  );
}

// ========================================
// Contactページ本体
// ========================================

export function ContactPage() {

  // ========================================
  // State管理
  // ========================================

  const [mode, setMode] =
    useState<ContactMode>(
      contactConfig.defaultMode
    );

  const [isFormBusy, setIsFormBusy] =
    useState(false);

  // ========================================
  // モード判定
  // ========================================

  const isDemo = mode === "demo";

  const productionEnabled =
    contactConfig.productionEnabled;

  const canSubmit =
    isDemo || productionEnabled;

  const faqs = isDemo
    ? demoFaqs
    : productionFaqs;

  // ========================================
  // モード切り替え処理
  // ========================================

  function handleModeChange(
    nextMode: ContactMode
  ) {

    // 送信中は切り替えない
    if (isFormBusy) return;

    // 同じモードの場合は処理しない
    if (mode === nextMode) return;

    setMode(nextMode);

  }

  // ========================================
  // 画面表示
  // ========================================

  return (
    <div className="w-full min-w-0 space-y-5 pb-8">
      <PageHeading title={copy.text046} description={copy.text047} />
      <ModeToggle mode={mode} onChange={handleModeChange} disabled={isFormBusy} />
      {!isDemo && <AvailabilityNotice />}
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
        <section className="min-w-0 rounded-3xl border border-violet-100 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-3"><span className="rounded-xl bg-pink-50 p-2.5 text-violet-700"><Mail size={22}/></span><div><h2 className="font-bold text-[#44344f]">{copy.text048}</h2><p className="text-xs text-slate-600">{canSubmit ? copy.text049 : copy.text050}</p></div></div>
          <ContactForm key={mode} mode={mode} acceptingProjects={isDemo || contactConfig.acceptingProjects} onBusyChange={setIsFormBusy} />
        </section>
        <aside className="space-y-3">
          <section className="rounded-2xl border border-violet-100 bg-white p-4">
            <h2 className="mb-3 text-sm font-bold text-[#44344f]">{copy.text051}</h2>
            <ul className="space-y-3">{contactCategories.map(({icon: Icon, title, subtitle, description}) => <li key={title} title={description} className="flex items-center gap-2 text-xs text-slate-700"><Icon size={16} className="shrink-0 text-violet-600"/>{subtitle}</li>)}</ul>
          </section>
          <section className="rounded-2xl border border-pink-100 bg-pink-50 p-4 text-xs leading-relaxed text-slate-700"><ShieldCheck size={18} className="mb-2 text-violet-700"/>{isDemo ? copy.text052 : copy.text053}</section>
          <a href={contactConfig.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl border border-violet-100 bg-white p-3 text-sm text-violet-800"><FaGithub/> {copy.text054} <ArrowUpRight size={14} className="ml-auto"/></a>
          <Link href="/works" className="flex items-center gap-2 rounded-xl border border-violet-100 bg-white p-3 text-sm text-violet-800"><Code2 size={16}/> {copy.text055} <ArrowRight size={14} className="ml-auto"/></Link>
        </aside>
      </div>
      <section className="space-y-2">
        <h2 className="text-sm font-bold text-[#44344f]">{copy.text056}</h2>
        {faqs.map(faq => <details key={`${mode}-${faq.question}`} className="group rounded-xl border border-violet-100 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm text-slate-800 [&::-webkit-details-marker]:hidden">{faq.question}<Plus size={16} className="shrink-0 text-violet-700 group-open:rotate-45"/></summary><p className="border-t border-violet-100 px-4 py-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p></details>)}
      </section>
    </div>
  );
}
