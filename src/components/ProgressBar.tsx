"use client";

export default function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-10">
      {[1, 2, 3].map((s) => (
        <div key={s} className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
              s <= step
                ? "bg-primary text-white shadow-lg shadow-primary/30"
                : "bg-gray-200 text-gray-400"
            }`}
          >
            {s}
          </div>
          {s < 3 && (
            <div
              className={`w-16 h-1 rounded-full transition-all duration-300 ${
                s < step ? "bg-primary" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
