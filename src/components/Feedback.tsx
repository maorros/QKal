import config from "../config/site";

export default function Feedback() {
  if (!config.email) return null;

  return (
    <section className="py-10 px-4 sm:px-6 max-w-3xl mx-auto text-center">
      <p className="text-gray-600 mb-4">
        משתמשים ב-<span className="ltr-text">{config.productName}</span>? אשמח
        לשמוע איך היה
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={`mailto:${config.email}?subject=${encodeURIComponent("משוב על QKal")}`}
          className="text-sm text-brand-turquoise hover:text-brand-turquoise-light no-underline"
        >
          שלחו משוב
        </a>
        <span className="hidden sm:inline text-gray-300">|</span>
        <a
          href={`mailto:${config.email}?subject=${encodeURIComponent("דיווח על תקלה ב-QKal")}`}
          className="text-sm text-brand-turquoise hover:text-brand-turquoise-light no-underline"
        >
          דיווח על תקלה
        </a>
      </div>
    </section>
  );
}
