"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { FormData, defaultFormData, Industry } from "@/lib/benchmarks";
import ProgressBar from "@/components/ProgressBar";
import Step1 from "@/components/Step1";
import Step2 from "@/components/Step2";
import Step3 from "@/components/Step3";

function Calculator() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(defaultFormData);

  useEffect(() => {
    const i = searchParams.get("i") as Industry | null;
    const s = searchParams.get("s");
    const g = searchParams.get("g");
    if (i || s || g) {
      setData((prev) => ({
        ...prev,
        ...(i && { industry: i }),
        ...(s && { monthlyAdSpend: +s }),
        ...(g && { growthTarget: +g }),
      }));
      if (i && s) setStep(3);
    }
  }, [searchParams]);

  const update = (partial: Partial<FormData>) => setData((prev) => ({ ...prev, ...partial }));

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="https://nodefy.nl" target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-primary tracking-tight">
            Nodefy
          </a>
          <span className="text-sm text-gray-400 hidden sm:block">Marketing ROI Calculator</span>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-6 py-10">
        <ProgressBar step={step} />

        {step === 1 && (
          <Step1 data={data} onChange={update} onNext={() => setStep(2)} />
        )}
        {step === 2 && (
          <Step2
            data={data}
            onChange={update}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && <Step3 data={data} onBack={() => setStep(2)} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white mt-16">
        <div className="max-w-3xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-gray-400">
          <a href="https://nodefy.nl" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
            Powered by Nodefy
          </a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Calculator />
    </Suspense>
  );
}
