import config from "../config/site";

export default function Support() {
  return (
    <section
      id="support"
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto text-center"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-4">
        אהבתם? עזרו ל-<span className="ltr-text">{config.productName}</span>{" "}
        להמשיך להתפתח
      </h2>

      <p className="text-gray-600 leading-relaxed mb-3 max-w-xl mx-auto">
        <span className="ltr-text">{config.productName}</span> פותחה מתוך צורך
        אמיתי בהפעלת סאונד בהצגה. היא זמינה לשימוש חופשי, כדי שגם הפקות קטנות
        יוכלו להיעזר בה. אם היא עזרה לכם, אשמח שתתמכו בהמשך הפיתוח.
      </p>

      <p className="text-sm text-gray-500 mb-8">
        40 ₪ לכל הופעה בפני קהל. התשלום מרצון, וכל סכום יתקבל בהערכה.
      </p>

      {/* QR and payment link */}
      {(config.qrImage || config.bitPaymentLink) && (
        <div className="flex flex-col items-center gap-4">
          {config.qrImage && (
            <img
              src={config.qrImage}
              alt="קוד QR לתמיכה בפיתוח"
              className="w-40 h-40 rounded-xl"
              loading="lazy"
            />
          )}
          {config.bitPaymentLink && (
            <a
              href={config.bitPaymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-purple hover:bg-brand-purple-light text-white font-medium px-6 py-2.5 rounded-xl transition-colors no-underline"
            >
              תמיכה בפיתוח
            </a>
          )}
        </div>
      )}

      {!config.qrImage && !config.bitPaymentLink && (
        <p className="text-sm text-gray-400">
          אמצעי התשלום יתווסף בקרוב.
        </p>
      )}
    </section>
  );
}
