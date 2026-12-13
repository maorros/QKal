import config from "../config/site";

export default function Story() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep text-center mb-6">
        איך <span className="ltr-text">{config.productName}</span> נולדה?
      </h2>

      <blockquote className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 text-gray-600 leading-relaxed text-base sm:text-lg">
        <p>{config.story}</p>
        {config.authorName && (
          <p className="text-sm text-gray-400 mt-4">
            — {config.authorName}
          </p>
        )}
      </blockquote>
    </section>
  );
}
