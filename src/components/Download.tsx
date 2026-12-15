import config from "../config/site";

interface CardProps {
  os: string;
  info: typeof config.downloads.windows;
  description: string;
  primary?: boolean;
}

function DownloadCard({ os, info, description, primary }: CardProps) {
  const available = !!info.url;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex-1 min-w-[260px] text-center">
      <h3 className="text-lg font-semibold text-brand-deep mb-1">
        <span className="ltr-text">{os}</span>
      </h3>
      <p className="text-sm text-gray-500 mb-4">{description}</p>

      {info.version && (
        <p className="text-xs text-gray-400 mb-2">
          גרסה <span className="ltr-text">{info.version}</span>
          {info.size && <> · {info.size}</>}
          {info.date && <> · {info.date}</>}
        </p>
      )}

      {available ? (
        <a
          href={info.url}
          onClick={() => window.gtag?.("event", "download_click", { os })}
          className={`inline-block font-medium px-6 py-2.5 rounded-xl transition-colors no-underline ${
            primary
              ? "bg-brand-turquoise hover:bg-brand-turquoise-light text-white"
              : "bg-brand-deep hover:bg-brand-blue text-white"
          }`}
        >
          הורדה
        </a>
      ) : (
        <span className="inline-block bg-gray-100 text-gray-400 font-medium px-6 py-2.5 rounded-xl cursor-default">
          ההורדה עדיין אינה זמינה
        </span>
      )}
    </div>
  );
}

export default function Download() {
  return (
    <section
      id="download"
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto text-center"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-8">
        מוכנים להצגה הבאה?
      </h2>

      <div className="flex flex-col sm:flex-row gap-5 justify-center">
        <DownloadCard
          os="Windows"
          info={config.downloads.windows}
          description="קובץ EXE להתקנה."
          primary
        />
        <DownloadCard
          os="Mac"
          info={config.downloads.mac}
          description="קובץ DMG."
        />
      </div>
    </section>
  );
}
