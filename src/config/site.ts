// ============================================================
// QKal Landing Page — Central Configuration
// ============================================================
// Edit this file to update content, links, assets, and metadata.
// Components read from this config so you never need to touch JSX.
// ============================================================

export interface DownloadInfo {
  url: string; // empty string = not yet available
  version?: string;
  size?: string;
  date?: string;
}

export interface FirstRunStep {
  title: string;
  description: string;
  screenshot?: string; // path in /public/assets/
  officialGuideUrl?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  production?: string;
  photo?: string;
}

export interface SiteConfig {
  productName: string;
  seo: {
    title: string;
    description: string;
    ogImage?: string;
  };
  logo?: string; // path to logo image
  icon?: string; // path to app icon (favicon, header)
  screenshot?: string; // main product screenshot
  demoVideoUrl?: string; // demo video URL or local path
  downloads: {
    windows: DownloadInfo;
    mac: DownloadInfo;
  };
  firstRun: {
    windows: FirstRunStep[];
    mac: FirstRunStep[];
  };
  email?: string; // contact/feedback email
  bitPaymentLink?: string;
  qrImage?: string; // path to QR code image
  testimonials: Testimonial[];
  story: string; // personal story paragraph
  authorName?: string; // optional — added later
}

const siteConfig: SiteConfig = {
  productName: "QKal",

  seo: {
    title: "QKal — תוכנה להפעלת סאונד ווידאו בהצגות תיאטרון",
    description:
      "QKal היא תוכנה פשוטה להפעלת סאונד ווידאו בהצגות תיאטרון. מכינים את הקיואים מראש, ובזמן ההצגה מתקדמים בקלות.",
    ogImage: "",
  },

  // Assets — add your files to public/assets/ and update paths here
  logo: `${import.meta.env.BASE_URL}assets/name.png`, // the QKal wordmark/name image
  icon: `${import.meta.env.BASE_URL}assets/logo.png`, // the Q play-button app icon
  screenshot: "", // e.g. "/assets/screenshot.png"
  demoVideoUrl: "https://youtu.be/dbWW3AQndSw",

  downloads: {
    windows: {
      url: "https://drive.google.com/uc?export=download&id=1igBBpwLazDi6UplVWEQjRjVuGaN2x-Lg",
      version: "1.2.1",
      size: "130 MB",
      date: "",
    },
    mac: {
      url: "https://drive.google.com/uc?export=download&id=1R8Mo4yMaS6WHD3UaLLCqRtb_AYgo7zIH",
      version: "1.2.1",
      size: "146 MB",
      date: "",
    },
  },

  firstRun: {
    windows: [
      {
        title: "הורידו את הקובץ",
        description: 'לחצו על כפתור ההורדה. מכיוון שהקובץ גדול, Google Drive יציג הודעה שלא ניתן לבדוק אותו לווירוסים — לחצו על "Download anyway". תקבלו קובץ בשם QKal Setup 1.2.1.exe.',
      },
      {
        title: "הפעילו את התוכנה",
        description:
          'לחצו פעמיים על הקובץ. ייתכן שתופיע הודעת אבטחה של Windows SmartScreen — זה קורה כי התוכנה עדיין לא חתומה דיגיטלית, וזה מצב רגיל עבור תוכנות עצמאיות חדשות. לחצו על "מידע נוסף" ואז על "הפעל בכל זאת".',
        screenshot: "", // e.g. "/assets/win-security.png"
        officialGuideUrl:
          "https://support.microsoft.com/he-il/windows/open-a-file-blocked-by-windows-smartscreen-filter",
      },
      {
        title: "מוכנים להתחיל",
        description:
          "עקבו אחרי שלבי ההתקנה. בסיום, פתחו את QKal. אפשר ללחוץ על כפתור ה-? בתוך התוכנה לסרטון הדרכה.",
        screenshot: "",
      },
    ],
    mac: [
      {
        title: "הורידו את הקובץ",
        description: 'לחצו על כפתור ההורדה. מכיוון שהקובץ גדול, Google Drive יציג הודעה שלא ניתן לבדוק אותו לווירוסים — לחצו על "Download anyway". תקבלו קובץ DMG.',
      },
      {
        title: "התקינו את התוכנה",
        description:
          "פתחו את קובץ ה-DMG וגררו את QKal לתיקיית היישומים. בהפעלה הראשונה ייתכן שתופיע הודעת אבטחה של macOS — גם זה מצב רגיל עבור תוכנות עצמאיות.",
        screenshot: "", // e.g. "/assets/mac-security.png"
        officialGuideUrl:
          "https://support.apple.com/he-il/guide/mac-help/mh40616/mac",
      },
      {
        title: "מוכנים להתחיל",
        description:
          "פתחו את QKal מתיקיית היישומים. אפשר ללחוץ על כפתור ה-? בתוך התוכנה לסרטון הדרכה.",
        screenshot: "",
      },
    ],
  },

  email: "", // e.g. "feedback@qkal.app"
  bitPaymentLink: "", // e.g. "https://bit.ly/qkal-support"
  qrImage: "", // e.g. "/assets/qr.png"

  testimonials: [
    // Add real testimonials here. When this array is empty, the section is hidden.
    // Example:
    // {
    //   quote: "QKal שינתה לנו את ההפקה",
    //   name: "ישראל ישראלי",
    //   role: "במאי",
    //   production: "הצגה כלשהי",
    //   photo: "/assets/testimonial-1.jpg",
    // },
  ],

  story:
    "פיתחתי את QKal בעקבות הצגה שבה השתתפתי כנגן, ובמקביל הייתי אחראי גם להפעלת הפלייבקים. רציתי כלי פשוט שיאפשר לי להפעיל את הקיואים בזמן ולהישאר מרוכז בנגינה ובמה שקורה על הבמה — בלי להסתבך עם תוכנה מורכבת. כשהבנתי שהכלי הזה יכול להקל גם על יוצרי תיאטרון אחרים, החלטתי לשתף אותו.",

  authorName: "מאור רוזנברג",
};

export default siteConfig;
