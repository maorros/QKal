import { useState } from "react";

const mainFeatures = [
  {
    title: "התסריט תמיד איתכם",
    description: "התסריט מסמן את הקטע הנוכחי ועוקב אחרי ההתקדמות.",
  },
  {
    title: "כל קיו ברגע הנכון",
    description: "ההשמעה נעצרת בנקודות שקבעתם מראש.",
  },
  {
    title: "שני ערוצים, מופע אחד",
    description: "מפעילים שני קובצי סאונד, או סאונד ווידאו, במקביל.",
  },
  {
    title: "מסצנה לסצנה",
    description: "שומרים סדר גם בהצגה עם הרבה קטעים.",
  },
  {
    title: "וידאו גם על המסך הגדול",
    description: "מציגים וידאו במסך חיצוני או במקרן.",
  },
];

const extraFeatures = [
  "תצוגת waveform לכל ערוץ",
  "שליטה נפרדת בווליום לכל ערוץ",
  "Fade out מובנה",
  "שמות מותאמים לקבצים",
  "תמיכה בקבצי MP3, WAV, OGG ו-M4A",
  "קיצורי מקלדת להפעלה, עצירה, קיו קודם ומעבר סצנות",
  "שמירה ופתיחה של פרויקטים בפורמט .pbk",
  "סרטון הדרכה מובנה דרך כפתור ?",
];

export default function Features() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="features"
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep text-center mb-10">
        כל מה שצריך בשביל שההצגה תזרום
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
        {mainFeatures.map((f) => (
          <div
            key={f.title}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
          >
            <h3 className="font-semibold text-brand-deep mb-1">{f.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {f.description}
            </p>
          </div>
        ))}
      </div>

      {/* Expandable extra features */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="text-sm text-brand-turquoise hover:text-brand-turquoise-light transition-colors cursor-pointer"
        >
          {expanded ? "הסתר יכולות נוספות ↑" : "לכל היכולות ↓"}
        </button>

        {expanded && (
          <ul className="mt-4 max-w-xl mx-auto text-sm text-gray-600 space-y-2 text-start">
            {extraFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-brand-turquoise mt-0.5">•</span>
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
