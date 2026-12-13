import { useState } from "react";
import config from "../config/site";
import type { FirstRunStep } from "../config/site";

function StepCard({ step, index }: { step: FirstRunStep; index: number }) {
  const [lightbox, setLightbox] = useState(false);

  return (
    <div className="flex gap-4 items-start">
      <div className="w-8 h-8 shrink-0 rounded-full bg-brand-turquoise/10 text-brand-turquoise flex items-center justify-center text-sm font-bold">
        {index + 1}
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-brand-deep mb-1">{step.title}</h4>
        <p className="text-sm text-gray-600 leading-relaxed mb-2">
          {step.description}
        </p>

        {step.screenshot && (
          <>
            <button
              type="button"
              onClick={() => setLightbox(true)}
              className="cursor-pointer border-0 bg-transparent p-0"
            >
              <img
                src={step.screenshot}
                alt={step.title}
                className="rounded-lg border border-gray-200 max-w-full sm:max-w-xs hover:shadow-md transition-shadow"
                loading="lazy"
              />
            </button>

            {/* Lightbox */}
            {lightbox && (
              <div
                className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
                onClick={() => setLightbox(false)}
                onKeyDown={(e) => e.key === "Escape" && setLightbox(false)}
                role="dialog"
                aria-label={step.title}
                tabIndex={-1}
              >
                <img
                  src={step.screenshot}
                  alt={step.title}
                  className="max-w-full max-h-[90vh] rounded-xl shadow-2xl"
                />
              </div>
            )}
          </>
        )}

        {step.officialGuideUrl && (
          <a
            href={step.officialGuideUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-brand-turquoise hover:text-brand-turquoise-light no-underline"
          >
            מידע נוסף באתר הרשמי ←
          </a>
        )}
      </div>
    </div>
  );
}

export default function FirstRunGuide() {
  const [activeTab, setActiveTab] = useState<"windows" | "mac">("windows");
  const steps = config.firstRun[activeTab];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep text-center mb-2">
        הורדה והפעלה ראשונה
      </h2>
      <p className="text-gray-500 text-center text-sm mb-8">
        בכמה צעדים פשוטים תהיו מוכנים להתחיל.
      </p>

      {/* Tabs */}
      <div
        className="flex justify-center gap-2 mb-8"
        role="tablist"
        aria-label="מערכת הפעלה"
      >
        {(["windows", "mac"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeTab === tab
                ? "bg-brand-turquoise text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <span className="ltr-text">
              {tab === "windows" ? "Windows" : "Mac"}
            </span>
          </button>
        ))}
      </div>

      {/* Steps */}
      <div
        role="tabpanel"
        aria-label={activeTab === "windows" ? "Windows" : "Mac"}
        className="space-y-6"
      >
        {steps.map((step, i) => (
          <StepCard key={step.title} step={step} index={i} />
        ))}
      </div>

      {/* Help link */}
      {config.email && (
        <p className="text-center text-sm text-gray-400 mt-8">
          נתקלתם בבעיה?{" "}
          <a
            href={`mailto:${config.email}?subject=${encodeURIComponent("עזרה בהפעלה ראשונה של QKal")}`}
            className="text-brand-turquoise hover:text-brand-turquoise-light no-underline"
          >
            כתבו לנו
          </a>
        </p>
      )}
    </section>
  );
}
