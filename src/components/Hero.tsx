import config from "../config/site";

export default function Hero() {
  const winUrl = config.downloads.windows.url;
  const macUrl = config.downloads.mac.url;

  return (
    <section className="pt-16 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 max-w-5xl mx-auto text-center">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-deep leading-tight mb-4">
        קיואים בלי כאב ראש
      </h1>

      <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
        הפעלת סאונד ווידאו להצגות תיאטרון, בפשטות ובקלות
      </p>

      {/* Download CTAs */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
        {winUrl ? (
          <a
            href={winUrl}
            className="inline-flex items-center justify-center gap-2 bg-brand-turquoise hover:bg-brand-turquoise-light text-white font-medium px-6 py-3 rounded-xl transition-colors no-underline"
          >
            הורדה ל-<span className="ltr-text">Windows</span>
          </a>
        ) : (
          <span className="inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-500 font-medium px-6 py-3 rounded-xl cursor-default">
            הורדה ל-<span className="ltr-text">Windows</span>
            <span className="text-xs">(בקרוב)</span>
          </span>
        )}

        {macUrl ? (
          <a
            href={macUrl}
            className="inline-flex items-center justify-center gap-2 bg-brand-deep hover:bg-brand-blue text-white font-medium px-6 py-3 rounded-xl transition-colors no-underline"
          >
            הורדה ל-<span className="ltr-text">Mac</span>
          </a>
        ) : (
          <span className="inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-500 font-medium px-6 py-3 rounded-xl cursor-default">
            הורדה ל-<span className="ltr-text">Mac</span>
            <span className="text-xs">(בקרוב)</span>
          </span>
        )}
      </div>

      {/* Watch demo link */}
      {config.demoVideoUrl && (
        <a
          href="#demo-video"
          className="text-brand-turquoise hover:text-brand-turquoise-light text-sm no-underline"
        >
          צפו איך זה עובד ↓
        </a>
      )}

      {/* Info line */}
      <p className="text-sm text-gray-400 mt-4">
        בעברית · <span className="ltr-text">Mac</span> ו-
        <span className="ltr-text">Windows</span> · שימוש חופשי
      </p>

    </section>
  );
}
