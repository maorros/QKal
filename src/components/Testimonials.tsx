import config from "../config/site";

export default function Testimonials() {
  if (config.testimonials.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep text-center mb-10">
        מה אומרים המשתמשים
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {config.testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <p className="text-gray-600 leading-relaxed mb-4">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              {t.photo && (
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
              )}
              <div>
                <p className="font-medium text-brand-deep text-sm">{t.name}</p>
                {(t.role || t.production) && (
                  <p className="text-xs text-gray-400">
                    {[t.role, t.production].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
