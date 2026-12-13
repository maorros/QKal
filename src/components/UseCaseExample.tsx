export default function UseCaseExample() {
  const steps = ["הקלטה", "עצירה", "שחקן חי", "המשך"];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto text-center">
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
