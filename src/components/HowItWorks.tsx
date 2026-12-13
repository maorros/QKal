const steps = [
  {
    number: "1",
    title: "מכינים",
    description: "מוסיפים תסריט, קובצי סאונד/וידאו וסצנות.",
  },
  {
    number: "2",
    title: "מסמנים",
    description: "קובעים מראש את נקודות העצירה — הקיואים.",
  },
  {
    number: "3",
    title: "מפעילים",
    description:
      "עוברים למצב מופע, מתקדמים בלחיצות פשוטות, והתסריט עוקב אחרי ההתקדמות.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep text-center mb-10">
        שלושה צעדים — וההצגה יוצאת לדרך
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-brand-turquoise/10 text-brand-turquoise flex items-center justify-center text-xl font-bold">
              {step.number}
            </div>
            <h3 className="text-lg font-semibold text-brand-deep mb-2">
              {step.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
