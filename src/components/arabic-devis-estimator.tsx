"use client";

import { useMemo, useState } from "react";
import {
  calculateDevisEstimate,
  formatMoneyRange,
  type EstimatorMarket,
  type EstimatorOptionKey,
  type EstimatorProjectType,
  type EstimatorScope,
  type EstimatorTimeline,
} from "@/data/devis";
import { whatsappUrl } from "@/config/site";

const projectTypes: Record<EstimatorProjectType, string> = {
  vitrine: "موقع شركة",
  ecommerce: "متجر إلكتروني",
  webapp: "تطبيق ويب مخصص",
  redesign: "إعادة تصميم موقع",
};

const scopes: Record<EstimatorScope, string> = {
  small: "أساسي (١–٥ صفحات)",
  medium: "متوسط (٦–١٢ صفحة)",
  advanced: "متقدم (صفحات مخصصة ومدونة)",
};

const optionLabels: Record<EstimatorOptionKey, string> = {
  seoPerf: "SEO والأداء",
  bilingual: "محتوى متعدد اللغات",
  cmsBlog: "إدارة محتوى ومدونة",
  apiCustom: "تكاملات وميزات تفاعلية",
  bookingContact: "الحجز وأتمتة التواصل",
};

const optionKeys = Object.keys(optionLabels) as EstimatorOptionKey[];

function isProjectType(value: string): value is EstimatorProjectType {
  return Object.hasOwn(projectTypes, value);
}

function isScope(value: string): value is EstimatorScope {
  return Object.hasOwn(scopes, value);
}

export function ArabicDevisEstimator() {
  const [market, setMarket] = useState<EstimatorMarket>("ma");
  const [projectType, setProjectType] = useState<EstimatorProjectType>("vitrine");
  const [scope, setScope] = useState<EstimatorScope>("small");
  const [timeline, setTimeline] = useState<EstimatorTimeline>("standard");
  const [options, setOptions] = useState<EstimatorOptionKey[]>(["seoPerf"]);

  const estimate = useMemo(
    () => calculateDevisEstimate({ market, projectType, scope, timeline, options }),
    [market, projectType, scope, timeline, options],
  );
  const budget = formatMoneyRange(estimate.min, estimate.max, market);
  const weeks = `${estimate.minWeeks}–${estimate.maxWeeks} أسابيع`;
  const message = [
    "مرحباً ياسين، أود مناقشة مشروع موقع إلكتروني.",
    `السوق والعملة: ${market === "ma" ? "المغرب (MAD)" : "فرنسا / عن بُعد (EUR)"}`,
    `نوع المشروع: ${projectTypes[projectType]}`,
    `النطاق: ${scopes[scope]}`,
    `الخيارات: ${options.length ? options.map((option) => optionLabels[option]).join("، ") : "النطاق الأساسي"}`,
    `المدة التقديرية: ${weeks}`,
    `التقدير الاسترشادي: ${budget}`,
  ].join("\n");

  return (
    <section
      className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]"
      aria-label="حاسبة تقدير الميزانية"
    >
      <div className="space-y-5">
        <label className="block rounded-2xl border border-slate-200 bg-white p-5">
          <span className="font-semibold">السوق والعملة</span>
          <select
            value={market}
            onChange={(event) => {
              if (event.target.value === "ma" || event.target.value === "fr") {
                setMarket(event.target.value);
              }
            }}
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3"
          >
            <option value="ma">المغرب (درهم مغربي)</option>
            <option value="fr">فرنسا / عن بُعد (يورو)</option>
          </select>
        </label>
        <label className="block rounded-2xl border border-slate-200 bg-white p-5">
          <span className="font-semibold">نوع المشروع</span>
          <select
            value={projectType}
            onChange={(event) => {
              if (isProjectType(event.target.value)) setProjectType(event.target.value);
            }}
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3"
          >
            {Object.entries(projectTypes).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <label className="block rounded-2xl border border-slate-200 bg-white p-5">
          <span className="font-semibold">حجم المشروع</span>
          <select
            value={scope}
            onChange={(event) => {
              if (isScope(event.target.value)) setScope(event.target.value);
            }}
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3"
          >
            {Object.entries(scopes).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <label className="block rounded-2xl border border-slate-200 bg-white p-5">
          <span className="font-semibold">الجدول الزمني</span>
          <select
            value={timeline}
            onChange={(event) => {
              if (event.target.value === "standard" || event.target.value === "priority") {
                setTimeline(event.target.value);
              }
            }}
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3"
          >
            <option value="standard">مدة اعتيادية</option>
            <option value="priority">أولوية زمنية</option>
          </select>
        </label>
        <fieldset className="rounded-2xl border border-slate-200 bg-white p-5">
          <legend className="px-1 font-semibold">خيارات إضافية</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {optionKeys.map((option) => (
              <label key={option} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={options.includes(option)}
                  onChange={() => setOptions((current) =>
                    current.includes(option)
                      ? current.filter((item) => item !== option)
                      : [...current, option],
                  )}
                  className="h-4 w-4 accent-sky-600"
                />
                {optionLabels[option]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="self-start rounded-3xl border border-sky-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold text-sky-700">تقدير استرشادي</p>
        <h2 className="mt-3 text-2xl font-bold">نطاق الميزانية المتوقع</h2>
        <p className="mt-4 text-3xl font-bold text-slate-900">{budget}</p>
        <p className="mt-6 font-semibold">مدة التنفيذ التقريبية</p>
        <p className="mt-2 text-lg text-slate-700">{weeks}</p>
        <p className="mt-5 text-sm leading-7 text-slate-600">
          تقدير أولي فقط. يُحدد العرض النهائي بعد مراجعة المحتوى والصفحات والوظائف والتكاملات المطلوبة.
        </p>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
        >
          أرسل ملخص المشروع عبر واتساب
        </a>
      </div>
    </section>
  );
}
