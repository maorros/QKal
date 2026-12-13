import config from "../config/site";

export default function Feedback() {
  if (!config.email) return null;

  return (
    <section className="py-10 px-4 sm:px-6 max-w-3xl mx-auto text-center">
      <p className="text-gray-600 mb-2">
        נתקלתם בתקלה או רוצים להציע שיפור? כתבו אליי:
      </p>
      <p className="text-brand-turquoise font-medium ltr-text select-all">
        {config.email}
      </p>
    </section>
  );
}
