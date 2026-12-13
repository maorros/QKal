export default function UseCaseExample() {
  const steps = ["הקלטה", "עצירה", "שחקן חי", "המשך"];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-4">
        השחקנים קובעים את הקצב. אתם שולטים בסאונד.
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
        כשדמות מוקלטת מדברת עם שחקן חי, ההקלטה יכולה להיעצר בדיוק בנקודות
        שסימנתם. השחקן עונה בקצב שלו, וכשמגיע הרגע — לחיצה אחת ממשיכה את
        הדיאלוג.
      </p>

      {/* Flow visualization — RTL aware (arrows point left) */}
      <div
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        role="img"
        aria-label="תהליך: הקלטה, עצירה, שחקן חי, המשך"
      >
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2 sm:gap-3">
            <span className="bg-brand-deep/5 text-brand-deep font-medium px-4 py-2 rounded-lg text-sm sm:text-base">
              {step}
            </span>
            {i < steps.length - 1 && (
              <span className="text-brand-turquoise text-lg" aria-hidden="true">
                ←
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
