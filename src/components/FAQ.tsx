import { useState } from "react";
import config from "../config/site";

const faqs = [
  {
    q: "האם צריך ידע טכני כדי להשתמש ב-QKal?",
    a: "לא. QKal תוכננה להיות פשוטה ככל האפשר. אפשר ללמוד את הבסיס בכמה דקות, ויש סרטון הדרכה מובנה בתוך התוכנה.",
  },
  {
    q: "האם התוכנה בחינם?",
    a: "QKal זמינה לשימוש חופשי. יש אפשרות לתמוך בפיתוח מרצון, אבל זה לא תנאי לשימוש.",
  },
  {
    q: "האם יש גרסה ל-Windows ול-Mac?",
    a: "כן. QKal זמינה ל-Windows (קובץ EXE נייד, ללא התקנה) ול-Mac (קובץ DMG).",
  },
  {
    q: "האם אפשר להפעיל שני ערוצי אודיו או אודיו ווידאו יחד?",
    a: "כן. QKal תומכת בשני ערוצים עצמאיים: שני ערוצי אודיו, או ערוץ אודיו וערוץ וידאו במקביל. ערוץ הווידאו יכול להציג למסך חיצוני או מקרן.",
  },
  {
    q: "איך עובדים הקיואים בתוך התסריט?",
    a: "בזמן ההכנה מסמנים נקודות עצירה (קיואים) על ציר הזמן של כל קובץ. במצב מופע, ההשמעה נעצרת אוטומטית בנקודות שסימנתם, והתסריט מסמן את המיקום הנוכחי וגולל בהתאם.",
  },
  {
    q: "איך מדווחים על תקלה או מציעים שיפור?",
    a: config.email
      ? `אפשר לשלוח מייל ל-${config.email} עם תיאור הבעיה או ההצעה.`
      : "בקרוב תתווסף אפשרות ליצירת קשר ולדיווח על תקלות.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-4 text-start cursor-pointer bg-transparent border-0"
      >
        <span className="font-medium text-brand-deep text-sm sm:text-base">
          {q}
        </span>
        <span
          className="text-brand-turquoise shrink-0 mr-4 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>
      {open && (
        <p className="pb-4 text-sm text-gray-600 leading-relaxed pr-0">{a}</p>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep text-center mb-8">
        שאלות נפוצות
      </h2>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-5 sm:px-6">
        {faqs.map((faq) => (
          <FAQItem key={faq.q} q={faq.q} a={faq.a} />
        ))}
      </div>
    </section>
  );
}
