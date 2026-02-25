"use client";

import { FormData } from "@/lib/benchmarks";

interface Props {
  data: FormData;
  onChange: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const goals = [
  { value: "revenue", label: "Meer omzet" },
  { value: "cpa", label: "Lagere CPA" },
  { value: "roas", label: "Hogere ROAS" },
  { value: "awareness", label: "Merkbekendheid" },
  { value: "all", label: "Alles bovenstaande" },
];

const timelines = [
  { value: "3", label: "3 maanden" },
  { value: "6", label: "6 maanden" },
  { value: "12", label: "12 maanden" },
];

export default function Step2({ data, onChange, onNext, onBack }: Props) {
  return (
    <div className="animate-slide-in-right space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1">Jouw doelen</h2>
        <p className="text-gray-500 text-sm">Wat wil je bereiken met je marketing?</p>
      </div>

      {/* Primary Goal */}
      <div>
        <label className="block text-sm font-medium mb-3">Primaire doel</label>
        <div className="space-y-2">
          {goals.map((g) => (
            <label
              key={g.value}
              className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                data.primaryGoal === g.value
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-gray-200 bg-white hover:border-primary/30"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                  data.primaryGoal === g.value
                    ? "border-primary"
                    : "border-gray-300"
                }`}
              >
                {data.primaryGoal === g.value && (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                )}
              </div>
              <span className="font-medium text-sm">{g.label}</span>
              <input
                type="radio"
                name="goal"
                value={g.value}
                checked={data.primaryGoal === g.value}
                onChange={(e) => onChange({ primaryGoal: e.target.value })}
                className="sr-only"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Growth Target */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Groeidoel:{" "}
          <span className="text-primary font-bold">{data.growthTarget}%</span>
        </label>
        <input
          type="range"
          min={10}
          max={100}
          step={5}
          value={data.growthTarget}
          onChange={(e) => onChange({ growthTarget: +e.target.value })}
          className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer slider-thumb"
          style={{
            background: `linear-gradient(to right, #0047FF ${((data.growthTarget - 10) / 90) * 100}%, #e5e7eb ${((data.growthTarget - 10) / 90) * 100}%)`,
          }}
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>10%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Timeline */}
      <div>
        <label className="block text-sm font-medium mb-3">Tijdlijn</label>
        <div className="grid grid-cols-3 gap-3">
          {timelines.map((t) => (
            <button
              key={t.value}
              onClick={() => onChange({ timeline: t.value })}
              className={`py-3 rounded-xl text-sm font-semibold transition-all ${
                data.timeline === t.value
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-primary/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 bg-white border border-gray-200 text-gray-600 py-4 rounded-xl font-semibold hover:bg-gray-50 transition"
        >
          Terug
        </button>
        <button
          onClick={onNext}
          className="flex-2 bg-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-primary/90 transition shadow-lg shadow-primary/20"
        >
          Bekijk resultaten
        </button>
      </div>
    </div>
  );
}
