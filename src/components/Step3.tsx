"use client";

import { useState } from "react";
import { FormData, ProjectedResults, calculateResults } from "@/lib/benchmarks";
import AnimatedCounter from "./AnimatedCounter";

interface Props {
  data: FormData;
  onBack: () => void;
}

function ComparisonCard({
  label,
  currentValue,
  projectedValue,
  improvement,
  prefix = "",
  suffix = "",
  decimals = 0,
  inverse = false,
}: {
  label: string;
  currentValue: number;
  projectedValue: number;
  improvement: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  inverse?: boolean;
}) {
  const isPositive = inverse ? improvement > 0 : improvement > 0;
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <p className="text-sm text-gray-500 mb-4 font-medium">{label}</p>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Nu</p>
          <p className="text-xl font-bold text-gray-400">
            {prefix}{decimals > 0 ? currentValue.toFixed(decimals) : currentValue.toLocaleString("nl-NL")}{suffix}
          </p>
        </div>
        <div className="text-gray-300 text-2xl font-light pb-0.5">→</div>
        <div className="text-right">
          <p className="text-xs text-gray-400 mb-1">Met Nodefy</p>
          <p className="text-xl font-bold text-primary">
            <AnimatedCounter
              end={projectedValue}
              prefix={prefix}
              suffix={suffix}
              decimals={decimals}
            />
          </p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-50">
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            isPositive
              ? "bg-accent/10 text-emerald-700"
              : "bg-red-50 text-red-600"
          }`}
        >
          {inverse ? "−" : "+"}{Math.abs(improvement)}% {inverse ? "lager" : "hoger"}
        </span>
      </div>
    </div>
  );
}

function BarChart({ results }: { results: ProjectedResults }) {
  const items = [
    { label: "ROAS", current: results.currentRoas, projected: results.projectedRoas },
    { label: "Omzet/mnd", current: results.currentMonthlyRevenue / 1000, projected: results.projectedMonthlyRevenue / 1000 },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <p className="text-sm text-gray-500 mb-6 font-medium">Vergelijking</p>
      <div className="space-y-6">
        {items.map((item) => {
          const max = Math.max(item.current, item.projected);
          return (
            <div key={item.label}>
              <p className="text-xs font-medium text-gray-600 mb-2">{item.label}</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <div className="w-8 text-xs text-gray-400">Nu</div>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full bg-gray-300 rounded-full transition-all duration-1000"
                      style={{ width: `${(item.current / max) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 text-xs text-primary font-medium">NF</div>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-light-blue rounded-full transition-all duration-1000"
                      style={{ width: `${(item.projected / max) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Step3({ data, onBack }: Props) {
  const results = calculateResults(data);
  const [lead, setLead] = useState({ name: "", email: "", phone: "", company: "" });
  const [submitted, setSubmitted] = useState(false);

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}?i=${data.industry}&s=${data.monthlyAdSpend}&g=${data.growthTarget}`
    : "";

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: "Mijn Nodefy ROI Berekening", url: shareUrl });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      alert("Link gekopieerd!");
    }
  };

  return (
    <div className="animate-slide-in-right space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1">Jouw verwachte resultaten</h2>
        <p className="text-gray-500 text-sm">
          Op basis van industrie-benchmarks en Nodefy&apos;s track record
        </p>
      </div>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ComparisonCard
          label="ROAS"
          currentValue={results.currentRoas}
          projectedValue={results.projectedRoas}
          improvement={results.roasImprovement}
          suffix="x"
          decimals={1}
        />
        <ComparisonCard
          label="CPA (Cost per Acquisition)"
          currentValue={results.currentCpa}
          projectedValue={results.projectedCpa}
          improvement={results.cpaReduction}
          prefix="€"
          inverse
        />
        <ComparisonCard
          label="Maandelijkse omzet uit ads"
          currentValue={results.currentMonthlyRevenue}
          projectedValue={results.projectedMonthlyRevenue}
          improvement={results.roasImprovement}
          prefix="€"
        />
        <ComparisonCard
          label="Conversieratio"
          currentValue={results.currentConversionRate}
          projectedValue={results.projectedConversionRate}
          improvement={Math.round(((results.projectedConversionRate - results.currentConversionRate) / results.currentConversionRate) * 100)}
          suffix="%"
          decimals={1}
        />
      </div>

      {/* Bar Chart */}
      <BarChart results={results} />

      {/* Annual Impact */}
      <div className="bg-gradient-to-br from-primary to-light-blue rounded-2xl p-8 text-white">
        <h3 className="text-lg font-bold mb-6">Jaarlijkse impact</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="text-white/70 text-sm mb-1">Extra omzet</p>
            <p className="text-3xl font-bold">
              <AnimatedCounter end={results.additionalAnnualRevenue} prefix="€" />
            </p>
          </div>
          <div>
            <p className="text-white/70 text-sm mb-1">Besparing op waste</p>
            <p className="text-3xl font-bold">
              <AnimatedCounter end={results.costSavings} prefix="€" />
            </p>
          </div>
          <div>
            <p className="text-white/70 text-sm mb-1">Netto ROI</p>
            <p className="text-3xl font-bold">
              <AnimatedCounter end={results.netRoi} prefix="€" />
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center space-y-6">
        <h3 className="text-2xl font-bold">Klaar om deze resultaten te behalen?</h3>
        <p className="text-gray-500">
          Plan een gratis strategiegesprek en ontdek wat Nodefy voor jouw bedrijf kan betekenen.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://nodefy.nl/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition shadow-lg shadow-primary/20"
          >
            Plan een gratis strategiegesprek
          </a>
          <a
            href="https://nodefy.nl"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-gray-200 text-gray-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition"
          >
            Bezoek nodefy.nl
          </a>
        </div>

        {/* Lead Capture */}
        {!submitted ? (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-4">Of laat je gegevens achter voor een persoonlijk advies:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
              <input
                placeholder="Naam"
                value={lead.name}
                onChange={(e) => setLead({ ...lead, name: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
              />
              <input
                placeholder="E-mail"
                type="email"
                value={lead.email}
                onChange={(e) => setLead({ ...lead, email: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
              />
              <input
                placeholder="Telefoon"
                value={lead.phone}
                onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
              />
              <input
                placeholder="Bedrijf"
                value={lead.company}
                onChange={(e) => setLead({ ...lead, company: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
              />
            </div>
            <button
              onClick={() => {
                if (lead.name && lead.email) {
                  console.log("Lead captured:", lead);
                  setSubmitted(true);
                }
              }}
              className="mt-4 bg-accent text-black px-8 py-3 rounded-xl font-semibold hover:bg-accent/80 transition"
            >
              Verstuur
            </button>
          </div>
        ) : (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-primary font-semibold">Bedankt! We nemen snel contact met je op.</p>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-4">
          Projecties zijn gebaseerd op industrie-benchmarks en Nodefy&apos;s track record. Werkelijke resultaten kunnen variëren.
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 bg-white border border-gray-200 text-gray-600 py-4 rounded-xl font-semibold hover:bg-gray-50 transition"
        >
          Terug
        </button>
        <button
          onClick={handleShare}
          className="flex-1 bg-white border border-primary text-primary py-4 rounded-xl font-semibold hover:bg-primary/5 transition"
        >
          Deel resultaten
        </button>
      </div>
    </div>
  );
}
