"use client";
import copy from "@/data/copy/components-contact-contact-form.json";


import {
  useState,
  useRef,
  type FormEvent,
} from "react";

import {
  ArrowRight,
  ArrowLeft,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";

import {
  contactConfig,
  type ContactMode,
} from "@/config/contact";

import { submitContact } from "@/services/contact";

import type {
  ContactFormData,
  ContactCategory,
  FormErrors,
  FormStep,
} from "@/types/contact";

// ========================================
// Props定義
// ========================================

type ContactFormProps = {
  mode: ContactMode;
  acceptingProjects: boolean;
  onBusyChange?: (busy: boolean) => void;
};

// ========================================
// フォーム初期値
// ========================================

const initialFormData: ContactFormData = {
  name: copy.text001,
  company: "",
  email: "",
  category: "",
  subject: "",
  message: copy.text001,
  consent: false,
};

// ========================================
// お問い合わせ種別
// ========================================

const categories: {
  value: ContactCategory;
  label: string;
}[] = [
  {
    value: "technical",
    label: copy.text003,
  },
  {
    value: "project",
    label: copy.text005,
  },
  {
    value: "portfolio",
    label: copy.text007,
  },
  {
    value: "collaboration",
    label: copy.text009,
  },
  {
    value: "other",
    label: copy.text011,
  },
];

// ========================================
// 共通スタイル
// ========================================

const inputStyle =
  "w-full rounded-xl border border-violet-100 " +
  "bg-white/60 px-4 py-2.5 text-sm " +
  "text-slate-800 outline-none " +
  "placeholder:text-slate-500 " +
  "transition-all duration-200 " +
  "focus:border-violet-400 " +
  "focus:ring-2 focus:ring-violet-400/20 " +
  "disabled:cursor-not-allowed";

const labelStyle =
  "mb-1.5 block text-sm font-medium text-slate-800";

const secondaryButton =
  "inline-flex items-center justify-center gap-3 " +
  "rounded-xl border border-violet-100 " +
  "px-4 py-2.5 text-sm font-medium text-slate-800 " +
  "transition-all hover:border-violet-400 " +
  "hover:text-violet-700 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

// ========================================
// 必須マーク
// ========================================

function RequiredMark() {
  return (
    <span className="ml-1 text-violet-700">
      *
    </span>
  );
}

// ========================================
// エラーメッセージ
// ========================================

function ErrorMessage({
  message,
}: {
  message?: string;
}) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="mt-2 flex items-center gap-2 text-xs text-red-700"
    >
      <AlertCircle
        size={14}
        className="shrink-0"
      />

      {message}
    </p>
  );
}

// ========================================
// お問い合わせフォーム
// ========================================

export function ContactForm({
  mode,
  acceptingProjects,
  onBusyChange,
}: ContactFormProps) {

  // ========================================
  // モード判定
  // ========================================

  const isDemo = mode === "demo";

  const canSubmit =
    isDemo || contactConfig.productionEnabled;

  const primaryButton =
    "inline-flex items-center justify-center gap-3 " +
    "rounded-xl px-4 py-2.5 text-sm font-semibold " +
    "transition-all duration-200 " +
    "disabled:cursor-not-allowed disabled:opacity-50 " +
    (
      isDemo
        ? "bg-violet-600 text-white hover:bg-violet-300"
        : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
    );

  // ========================================
  // State管理
  // ========================================

  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [step, setStep] =
    useState<FormStep>("input");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [submitError, setSubmitError] =
    useState("");

  // 二重送信防止
  const submitLock = useRef(false);

  // ========================================
  // 入力値更新
  // ========================================

  function updateField<K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K]
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setSubmitError("");
  }

  // ========================================
  // サンプルデータ入力
  // ========================================

  function fillSampleData() {
    if (!isDemo) return;

    setFormData({
      name: copy.text012,
      company: copy.text013,
      email: "sample@example.com",
      category: "technical",
      subject: copy.text014,
      message:
        copy.text015 +
        copy.text016 +
        copy.text017 +
        copy.text018,
      consent: false,
    });

    setErrors({});
    setSubmitError("");
  }

  // ========================================
  // バリデーション
  // ========================================

  function validate(): boolean {

    const nextErrors: FormErrors = {};

    // お名前
    if (!formData.name.trim()) {
      nextErrors.name =
        copy.text019;

    } else if (formData.name.length > 100) {
      nextErrors.name =
        copy.text020;
    }

    // 会社名
    if (formData.company.length > 100) {
      nextErrors.company =
        copy.text020;
    }

    // メールアドレス
    if (!formData.email.trim()) {
      nextErrors.email =
        copy.text021;

    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      nextErrors.email =
        copy.text022;

    } else if (formData.email.length > 254) {
      nextErrors.email =
        copy.text023;
    }

    // お問い合わせ種別
    const validCategory = categories.some(
      (category) =>
        category.value === formData.category
    );

    if (!validCategory) {
      nextErrors.category =
        copy.text024;

    } else if (
      formData.category === "project" &&
      !isDemo &&
      !acceptingProjects
    ) {
      nextErrors.category =
        copy.text025;
    }

    // 件名
    if (!formData.subject.trim()) {
      nextErrors.subject =
        copy.text026;

    } else if (formData.subject.length > 100) {
      nextErrors.subject =
        copy.text020;
    }

    // お問い合わせ内容
    if (!formData.message.trim()) {
      nextErrors.message =
        copy.text027;

    } else if (formData.message.length > 3000) {
      nextErrors.message =
        copy.text028;
    }

    // 同意確認
    if (!formData.consent) {
      nextErrors.consent = isDemo
        ? copy.text029
        : copy.text030;
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  // ========================================
  // 確認画面への遷移
  // ========================================

  function handleConfirm(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!canSubmit) return;

    if (!validate()) return;

    setSubmitError("");
    setStep("confirm");
  }

  // ========================================
  // 入力画面へ戻る
  // ========================================

  function handleBack() {
    if (isSubmitting) return;

    setSubmitError("");
    setStep("input");
  }

  // ========================================
  // 送信処理
  // ========================================

  async function handleSubmit() {

    // 二重送信・無効状態のチェック
    if (
      submitLock.current ||
      isSubmitting ||
      !canSubmit
    ) {
      return;
    }

    // 送信前の再バリデーション
    if (!validate()) {
      setStep("input");
      return;
    }

    submitLock.current = true;

    setIsSubmitting(true);
    setSubmitError("");

    // 親コンポーネントへ送信中であることを通知
    onBusyChange?.(true);

    try {

      const requestData: ContactFormData = {
        ...formData,
        name: formData.name.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      // Service側でデモ・本番処理を切り替える
      await submitContact(
        requestData,
        mode
      );

      // 入力情報の初期化
      setFormData(initialFormData);
      setErrors({});

      // 完了画面へ遷移
      setStep("complete");

    } catch {

      setSubmitError(
        isDemo
          ? copy.text031
          : copy.text032
      );

    } finally {

      submitLock.current = false;

      setIsSubmitting(false);

      // 親コンポーネントの送信中状態を解除
      onBusyChange?.(false);

    }
  }

  // ========================================
  // フォーム初期化
  // ========================================

  function resetForm() {
    setFormData(initialFormData);
    setErrors({});
    setSubmitError("");
    setStep("input");
  }

  // ========================================
  // 確認画面表示用データ
  // ========================================

  const confirmationItems = [
    {
      label: copy.text033,
      value: formData.name,
    },
    {
      label: copy.text034,
      value: formData.company || copy.text035,
    },
    {
      label: copy.text036,
      value: formData.email,
    },
    {
      label: copy.text037,
      value:
        categories.find(
          (category) =>
            category.value === formData.category
        )?.label || "",
    },
    {
      label: copy.text038,
      value: formData.subject,
    },
    {
      label: copy.text039,
      value: formData.message,
    },
  ];

  const currentStepIndex =
    step === "input"
      ? 0
      : step === "confirm"
        ? 1
        : 2;

  // ========================================
  // 画面表示
  // ========================================

  return (
    <div className="space-y-4">

      {/* ==================================
          現在のモード表示
      ================================== */}

      <div
        className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 ${
          isDemo
            ? "border-violet-400/30 bg-violet-600/5"
            : canSubmit
              ? "border-emerald-500/30 bg-emerald-500/5"
              : "border-amber-500/30 bg-amber-500/5"
        }`}
      >

        <div className="flex items-center gap-3">

          {isDemo ? (
            <FlaskConical
              size={23}
              className="text-violet-700"
            />
          ) : (
            <Send
              size={23}
              className={
                canSubmit
                  ? "text-emerald-700"
                  : "text-amber-800"
              }
            />
          )}

          <div>

            <p className="font-mono text-[10px] tracking-widest text-slate-600">
              {copy.text040}
            </p>

            <p
              className={`mt-1 text-sm font-bold ${
                isDemo
                  ? "text-violet-700"
                  : canSubmit
                    ? "text-emerald-700"
                    : "text-amber-800"
              }`}
            >
              {isDemo
                ? copy.text041
                : copy.text042}
            </p>

          </div>

        </div>

        <span
          className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
            isDemo
              ? "border-violet-400/20 bg-violet-600/10 text-violet-700"
              : canSubmit
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700"
                : "border-amber-500/20 bg-amber-500/10 text-amber-800"
          }`}
        >
          {isDemo
            ? copy.text043
            : canSubmit
              ? copy.text044
              : copy.text045}
        </span>

      </div>

      {/* ==================================
          ステップ表示
      ================================== */}

      <ol
        aria-label={copy.text046}
        className="flex items-center"
      >

        {[copy.text047, copy.text048, copy.text049].map(
          (label, index) => {

            const active =
              index <= currentStepIndex;

            const completed =
              index < currentStepIndex;

            return (
              <li
                key={label}
                aria-current={
                  index === currentStepIndex
                    ? "step"
                    : undefined
                }
                className={`flex items-center ${
                  index < 2 ? "flex-1" : ""
                }`}
              >

                <div className="flex shrink-0 flex-col items-center gap-2">

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono text-sm transition-all ${
                      active
                        ? isDemo
                          ? "border-violet-400 bg-violet-600/10 text-violet-700"
                          : "border-emerald-400 bg-emerald-500/10 text-emerald-700"
                        : "border-violet-100 bg-white text-slate-600"
                    }`}
                  >

                    {completed ? (
                      <CheckCircle2 size={19} />
                    ) : (
                      index + 1
                    )}

                  </span>

                  <span
                    className={`text-xs ${
                      active
                        ? isDemo
                          ? "text-violet-700"
                          : "text-emerald-700"
                        : "text-slate-600"
                    }`}
                  >
                    {label}
                  </span>

                </div>

                {index < 2 && (
                  <div
                    className={`mx-4 mb-6 h-px flex-1 ${
                      completed
                        ? isDemo
                          ? "bg-violet-600"
                          : "bg-emerald-400"
                        : "bg-violet-100"
                    }`}
                  />
                )}

              </li>
            );
          }
        )}

      </ol>

      {/* ==================================
          完了画面
      ================================== */}

      {step === "complete" ? (

        <div
          role="status"
          className="py-12 text-center"
        >

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">

            <CheckCircle2
              size={48}
              strokeWidth={1.5}
              className="text-emerald-700"
            />

          </div>

          <p className="mt-8 font-mono text-xs tracking-widest text-emerald-700">
            {isDemo ? "DEMO SUCCESS" : "SUCCESS"}
          </p>

          <h3 className="mt-4 text-3xl font-bold text-[#44344f]">
            {isDemo
              ? "Demo Completed."
              : "Message Sent."}
          </h3>

          <p className="mt-3 text-sm font-medium text-slate-800">
            {isDemo
              ? copy.text050
              : copy.text051}
          </p>

          <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-slate-600">
            {isDemo
              ? copy.text052
              : copy.text053}
          </p>

          <button
            type="button"
            onClick={resetForm}
            className={`${secondaryButton} mt-8`}
          >
            <ArrowLeft size={17} />
            {copy.text054}
          </button>

        </div>

      ) : step === "confirm" ? (

        /* ==================================
            確認画面
        ================================== */

        <div className="space-y-4">

          <div>

            <h3 className="text-xl font-bold text-[#44344f]">
              {copy.text055}
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              {copy.text056}
            </p>

          </div>

          {/* 送信前の注意事項 */}

          <div
            className={`flex items-start gap-3 rounded-xl border p-4 text-xs leading-6 ${
              isDemo
                ? "border-violet-400/20 bg-violet-600/5 text-violet-700"
                : "border-emerald-500/20 bg-emerald-500/5 text-emerald-300"
            }`}
          >

            <AlertCircle
              size={18}
              className="mt-1 shrink-0"
            />

            {isDemo
              ? copy.text057
              : copy.text058}

          </div>

          {/* 入力内容一覧 */}

          <dl className="divide-y divide-violet-100 overflow-hidden rounded-xl border border-violet-100">

            {confirmationItems.map((item) => (

              <div
                key={item.label}
                className="grid gap-3 bg-white/30 p-3 sm:grid-cols-[140px_1fr]"
              >

                <dt className="text-xs text-slate-600">
                  {item.label}
                </dt>

                <dd className="min-w-0 whitespace-pre-wrap break-words text-sm leading-6 text-slate-800">
                  {item.value}
                </dd>

              </div>

            ))}

          </dl>

          {/* 送信エラー */}

          {submitError && (

            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm leading-6 text-red-700"
            >

              <AlertCircle
                size={18}
                className="mt-1 shrink-0"
              />

              {submitError}

            </div>

          )}

          {/* 操作ボタン */}

          <div className="grid gap-3 sm:grid-cols-2">

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleBack}
              className={secondaryButton}
            >
              <ArrowLeft size={17} />
              {copy.text059}
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={
                isSubmitting || !canSubmit
              }
              className={primaryButton}
            >

              {isSubmitting ? (

                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />

                  {isDemo
                    ? copy.text060
                    : copy.text061}
                </>

              ) : (

                <>
                  <Send size={18} />

                  {isDemo
                    ? copy.text062
                    : copy.text063}
                </>

              )}

            </button>

          </div>

        </div>

      ) : (

        /* ==================================
            入力画面
        ================================== */

        <form
          onSubmit={handleConfirm}
          noValidate
          className="space-y-4"
        >

          {/* 本番機能が無効な場合 */}

          {!canSubmit && (

            <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">

              <AlertCircle
                size={22}
                className="mt-0.5 shrink-0 text-amber-800"
              />

              <div>

                <h3 className="text-sm font-semibold text-amber-800">
                  {copy.text064}
                </h3>

                <p className="mt-3 text-xs leading-6 text-slate-600">
                  {copy.text065}
                </p>

              </div>

            </div>

          )}

          {/* デモ用サンプルデータ */}

          {isDemo && (

            <div className="rounded-xl border border-violet-400/20 bg-violet-600/5 p-3">

              <div className="flex items-center gap-2">

                <FlaskConical
                  size={17}
                  className="text-violet-700"
                />

                <p className="font-mono text-xs tracking-widest text-violet-700">
                  {copy.text066}
                </p>

              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#44344f]">
                {copy.text067}
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-600">
                {copy.text068}
              </p>

              <button
                type="button"
                onClick={fillSampleData}
                className="mt-4 rounded-lg border border-violet-400/30 bg-violet-600/10 px-4 py-2.5 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-600/20"
              >
                {copy.text069}
              </button>

            </div>

          )}

          {/* ==================================
              入力項目
          ================================== */}

          <fieldset
            disabled={!canSubmit || isSubmitting}
            className="min-w-0 space-y-4 disabled:opacity-50"
          >

            {/* お名前・会社名 */}

            <div className="grid gap-3 sm:grid-cols-2">

              {/* お名前 */}

              <div>

                <label
                  htmlFor="name"
                  className={labelStyle}
                >
                  {copy.text033}
                  <RequiredMark />
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete={
                    isDemo ? "off" : "name"
                  }
                  value={formData.name}
                  onChange={(event) =>
                    updateField(
                      "name",
                      event.target.value
                    )
                  }
                  placeholder={copy.text012}
                  aria-invalid={
                    Boolean(errors.name)
                  }
                  className={inputStyle}
                />

                <ErrorMessage
                  message={errors.name}
                />

              </div>

              {/* 会社名 */}

              <div>

                <label
                  htmlFor="company"
                  className={labelStyle}
                >
                  {copy.text034}

                  <span className="ml-2 text-xs font-normal text-slate-600">
                    {copy.text070}
                  </span>

                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  maxLength={100}
                  autoComplete={
                    isDemo
                      ? "off"
                      : "organization"
                  }
                  value={formData.company}
                  onChange={(event) =>
                    updateField(
                      "company",
                      event.target.value
                    )
                  }
                  placeholder={copy.text071}
                  aria-invalid={
                    Boolean(errors.company)
                  }
                  className={inputStyle}
                />

                <ErrorMessage
                  message={errors.company}
                />

              </div>

            </div>

            <div className="grid gap-3 sm:grid-cols-2">
            {/* メールアドレス */}

            <div>

              <label
                htmlFor="email"
                className={labelStyle}
              >
                {copy.text036}
                <RequiredMark />
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete={
                  isDemo ? "off" : "email"
                }
                value={formData.email}
                onChange={(event) =>
                  updateField(
                    "email",
                    event.target.value
                  )
                }
                placeholder={copy.text072}
                aria-invalid={
                  Boolean(errors.email)
                }
                className={inputStyle}
              />

              <ErrorMessage
                message={errors.email}
              />

            </div>

            {/* お問い合わせ種別 */}

            <div>

              <label
                htmlFor="category"
                className={labelStyle}
              >
                {copy.text037}
                <RequiredMark />
              </label>

              <select
                id="category"
                name="category"
                required
                value={formData.category}
                onChange={(event) =>
                  updateField(
                    "category",
                    event.target.value as
                      ContactCategory | ""
                  )
                }
                aria-invalid={
                  Boolean(errors.category)
                }
                className={`${inputStyle} cursor-pointer [color-scheme:light]`}
              >

                <option value="" disabled>
                  {copy.text073}
                </option>

                {categories.map((category) => {

                  const disabled =
                    category.value === "project" &&
                    !isDemo &&
                    !acceptingProjects;

                  return (

                    <option
                      key={category.value}
                      value={category.value}
                      disabled={disabled}
                    >

                      {category.label}

                      {disabled
                        ? copy.text074
                        : ""}

                    </option>

                  );
                })}

              </select>

              <ErrorMessage
                message={errors.category}
              />

            </div>

            </div>
            {/* 件名 */}

            <div>

              <label
                htmlFor="subject"
                className={labelStyle}
              >
                {copy.text038}
                <RequiredMark />
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                required
                maxLength={100}
                value={formData.subject}
                onChange={(event) =>
                  updateField(
                    "subject",
                    event.target.value
                  )
                }
                placeholder={copy.text075}
                aria-invalid={
                  Boolean(errors.subject)
                }
                className={inputStyle}
              />

              <ErrorMessage
                message={errors.subject}
              />

            </div>

            {/* お問い合わせ内容 */}

            <div>

              <label
                htmlFor="message"
                className={labelStyle}
              >
                {copy.text039}
                <RequiredMark />
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={3000}
                value={formData.message}
                onChange={(event) =>
                  updateField(
                    "message",
                    event.target.value
                  )
                }
                placeholder={copy.text076}
                aria-invalid={
                  Boolean(errors.message)
                }
                className={`${inputStyle} min-h-28 resize-y leading-6`}
              />

              <div className="mt-2 flex items-start justify-between gap-3">

                <ErrorMessage
                  message={errors.message}
                />

                <p className="ml-auto shrink-0 font-mono text-xs text-slate-600">
                  {formData.message.length.toLocaleString()}
                  {" / 3,000"}
                </p>

              </div>

            </div>

            {/* 注意事項・同意 */}

            <div className="rounded-xl border border-violet-100 bg-white/40 p-3">

              <div className="flex items-center gap-2">

                <ShieldCheck
                  size={18}
                  className={
                    isDemo
                      ? "text-violet-700"
                      : "text-emerald-700"
                  }
                />

                <h3 className="text-sm font-medium text-slate-800">

                  {isDemo
                    ? copy.text077
                    : copy.text078}

                </h3>

              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600">

                {isDemo
                  ? copy.text079
                  : copy.text080}

              </p>

              <label className="mt-3 flex cursor-pointer items-start gap-3 border-t border-violet-100 pt-3">

                <input
                  type="checkbox"
                  name="consent"
                  required
                  checked={formData.consent}
                  onChange={(event) =>
                    updateField(
                      "consent",
                      event.target.checked
                    )
                  }
                  aria-invalid={
                    Boolean(errors.consent)
                  }
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isDemo
                      ? "accent-sky-400"
                      : "accent-emerald-400"
                  }`}
                />

                <span className="text-sm leading-6 text-slate-800">

                  {isDemo
                    ? copy.text081
                    : copy.text082}

                  <RequiredMark />

                </span>

              </label>

              <ErrorMessage
                message={errors.consent}
              />

            </div>

          </fieldset>

          {/* ==================================
              確認ボタン
          ================================== */}

          <button
            type="submit"
            disabled={
              !canSubmit || isSubmitting
            }
            className={`${primaryButton} w-full`}
          >

            {canSubmit
              ? copy.text083
              : copy.text084}

            <ArrowRight size={18} />

          </button>

        </form>

      )}

    </div>
  );
}
