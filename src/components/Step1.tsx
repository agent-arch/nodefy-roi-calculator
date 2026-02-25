"use client";

import { FormData, Industry, industryLabels } from "@/lib/benchmarks";

interface Props {
  data: FormData;
  onChange: (data: Partial<FormData>) => void;
  onNext: () => void;
}

const platforms = ["Google Ads", "Meta Ads", "LinkedIn Ads", "TikTok", "Overig"];

export default function Step1({ data, onChange, onNext }: Props) {
  const togglePlatform = (p: string) => {
    const next = data.platforms.includes(p)
      ? data.platforms.filter((x) => x !== p)
      : [...data.platforms, p];
    onChange({ platforms: next });
  };

  return (
    <div className="animate-slide-in-right space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1">Jouw huidige situatie</h2>
        <p className="text-gray-500 text-sm">Vertel ons over je marketing setup</p>
      </div>

      {/* Industry */}
      <div>
        <label className="block text-sm font-medium mb-2">Industrie</label>
        <select
          value={data.industry}
          onChange={(e) => onChange({ industry: e.target.value as Industry })}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
        >
          {Object.entries(industryLabels).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      {/* Monthly Ad Spend */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Maandelijks advertentiebudget:{" "}
          <span className="text-primary font-bold">
            €{data.monthlyAdSpend.toLocaleString("nl-NL")}
          </span>
        </label>
        <input
          type="range"
          min={1000}
          max={100000}
          step={1000}
          value={data.monthlyAdSpend}
          onChange={(e) => onChange({ monthlyAdSpend: +e.target.value })}
          className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer slider-thumb"
          style={{
            background: `linear-gradient(to right, #0047FF ${((data.monthlyAdSpend - 1000) / 99000) * 100}%, #e5e7eb ${((data.monthlyAdSpend - 1000) / 99000) * 100}%)`,
          }}
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>€1.000</span>
          <span>€100.000</span>
        </div>
      </div>

      {/* Platforms */}
      <div>
        <label className="block text-sm font-medium mb-3">Huidige platformen</label>
        <div className="flex flex-wrap gap-2">
          {platforms.map((p) => (
            <button
              key={p}
              onClick={() => togglePlatform(p)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                data.platforms.includes(p)
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-primary/40"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Optional fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Huidige ROAS <span className="text-gray-400">(optioneel)</span></label>
          <input
            type="number"
            step="0.1"
            placeholder="bijv. 4.5"
            value={data.currentRoas ?? ""}
            onChange={(e) => onChange({ currentRoas: e.target.value ? +e.target.value : null })}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Huidige CPA <span className="text-gray-400">(optioneel)</span></label>
          <input
            type="number"
            placeholder="bijv. €25"
            value={data.currentCpa ?? ""}
            onChange={(e) => onChange({ currentCpa: e.target.value ? +e.target.value : null })}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Maandelijkse bezoekers <span className="text-gray-400">(optioneel)</span></label>
          <input
            type="number"
            placeholder="bijv. 50000"
            value={data.monthlyVisitors ?? ""}
            onChange={(e) => onChange({ monthlyVisitors: e.target.value ? +e.target.value : null })}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Conversieratio % <span className="text-gray-400">(optioneel)</span></label>
          <input
            type="number"
            step="0.1"
            placeholder="bijv. 2.5"
            value={data.conversionRate ?? ""}
            onChange={(e) => onChange({ conversionRate: e.target.value ? +e.target.value : null })}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
          />
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full bg-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-primary/90 transition shadow-lg shadow-primary/20"
      >
        Volgende stap
      </button>
    </div>
  );
}
