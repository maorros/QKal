import config from "../config/site";

export default function DemoVideo() {
  if (!config.demoVideoUrl) return null;

  const isYouTube =
    config.demoVideoUrl.includes("youtube.com") ||
    config.demoVideoUrl.includes("youtu.be");

  return (
    <section
      id="demo-video"
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto text-center"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-3">
        פשוט יותר לראות
      </h2>
      <p className="text-gray-600 mb-8">
        צפו בהדגמה קצרה של הכנת קיואים והפעלתם בזמן הצגה.
      </p>

      <div className="aspect-video rounded-2xl overflow-hidden shadow-lg bg-black">
        {isYouTube ? (
          <iframe
            src={config.demoVideoUrl
              .replace("watch?v=", "embed/")
              .replace("youtu.be/", "youtube.com/embed/")}
            title="סרטון הדגמה של QKal"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
            loading="lazy"
          />
        ) : (
          <video
            src={config.demoVideoUrl}
            controls
            preload="metadata"
            className="w-full h-full"
          >
            <track kind="captions" />
            הדפדפן שלך לא תומך בנגן וידאו.
          </video>
        )}
      </div>
    </section>
  );
}
