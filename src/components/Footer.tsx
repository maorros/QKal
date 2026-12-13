import config from "../config/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-white py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <div className="flex items-center gap-2">
          {config.icon && (
            <img src={config.icon} alt="" className="w-5 h-5 rounded" />
          )}
          <span className="ltr-text font-medium text-brand-deep">
            {config.productName}
          </span>
          <span>© {year}</span>
        </div>

        <div className="flex gap-4">
          <a
            href="#download"
            className="hover:text-brand-turquoise transition-colors no-underline text-gray-400"
          >
            הורדה
          </a>
          {config.email && (
            <a
              href={`mailto:${config.email}`}
              className="hover:text-brand-turquoise transition-colors no-underline text-gray-400"
            >
              יצירת קשר
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
