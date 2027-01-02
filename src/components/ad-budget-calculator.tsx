"use client";

import { useState } from "react";

/** Ranges published by Moroccan guides in 2025-2026, quoted in the article. In dirhams. */
const CPC = { low: 0.8, high: 4 };
const CPM = { low: 20, high: 90 };
const VAT = 0.2;
const presets = [1000, 3000, 6000, 12000];

const format = (value: number) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value);
/** Two significant figures: these are estimates, so exact numbers would mislead. */
const rounded = (value: number) => {
  if (value < 10) return Math.round(value);
  const step = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / step) * step;
};

export function AdBudgetCalculator() {
  const [budget, setBudget] = useState("3000");
  const [vat, setVat] = useState(true);

  const total = Math.min(Math.max(Number(budget) || 0, 0), 1_000_000);
  const media = vat ? total / (1 + VAT) : total;
  const range = (low: number, high: number) =>
    total > 0 ? `${format(rounded(low))} à ${format(rounded(high))}` : "0";

  const results = [
    { label: "Budget réellement diffusé", value: `${format(media)} DH` },
    { label: "TVA ajoutée par Meta", value: `${format(total - media)} DH` },
    { label: "Clics possibles", value: range(media / CPC.high, media / CPC.low) },
    { label: "Affichages possibles", value: range((media / CPM.high) * 1000, (media / CPM.low) * 1000) },
  ];

  return (
    <section
      id="calculateur"
      aria-labelledby="ad-calculator-title"
      className="mb-10 scroll-mt-28 rounded-[24px] border border-slate-200 bg-[#ffffff] p-6 sm:p-8"
    >
      <h2 id="ad-calculator-title" className="font-display text-2xl font-bold tracking-tight text-slate-900">
        Calculez ce que votre budget peut donner
      </h2>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="ad-budget" className="text-sm font-semibold text-slate-900">
            Votre budget par mois, en dirhams
          </label>
          <input
            id="ad-budget"
            type="number"
            inputMode="numeric"
            min={0}
            max={1000000}
            step={100}
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-[#ffffff] px-4 text-lg font-semibold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {presets.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={total === value}
                onClick={() => setBudget(String(value))}
                className="min-h-11 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:border-sky-400 aria-pressed:border-sky-600 aria-pressed:bg-sky-600/10 aria-pressed:text-sky-700"
              >
                {format(value)} DH
              </button>
            ))}
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-slate-900">
            Votre compte publicitaire a-t-il un identifiant fiscal ?
          </legend>
          <div className="mt-2 grid gap-2">
            {[
              { value: true, label: "Non, ou je ne sais pas", hint: "Meta ajoute 20 % de TVA" },
              { value: false, label: "Oui", hint: "Pas de TVA ajoutée, l'entreprise la déclare" },
            ].map((option) => (
              <label
                key={option.label}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-2 has-checked:border-sky-600 has-checked:bg-sky-600/[0.06]"
              >
                <input
                  type="radio"
                  name="ad-vat"
                  checked={vat === option.value}
                  onChange={() => setVat(option.value)}
                  className="h-4 w-4 accent-[#2b2ff0]"
                />
                <span>
                  <span className="block text-sm font-semibold text-slate-900">{option.label}</span>
                  <span className="block text-sm text-slate-600">{option.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <dl aria-live="polite" className="mt-6 grid gap-3 sm:grid-cols-2">
        {results.map((item) => (
          <div key={item.label} className="rounded-2xl bg-[#f1f2fa] p-4">
            <dt className="text-sm text-slate-600">{item.label}</dt>
            <dd className="font-display mt-1 text-2xl font-bold text-slate-900">{item.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Calcul fait avec un clic entre 0,80 et 4 DH et 1&nbsp;000 affichages entre 20 et 90 DH, des fourchettes publiées par des
        agences marocaines. C&apos;est un ordre de grandeur, pas une promesse : votre secteur, votre ville et la qualité de
        l&apos;annonce changent le résultat.
      </p>
    </section>
  );
}
