import { tr, type Lang } from "@/lib/i18n";

/**
 * Websites and systems we have built, shown on /projects and /projects/[id].
 * Only confirmed facts — no invented clients, numbers or prices.
 * To add a project: append an entry. Images live under /public/images/ (16:10 works best for `cover`).
 */
export type ProjectKind = "website" | "system";

export interface ProjectImage {
  src: string;
  alt: string;
  /** Phone screenshots are tall: shown narrower in the gallery. */
  portrait?: boolean;
}

export interface Project {
  id: string;
  kind: ProjectKind;
  title: string;
  /** One or two sentences for the card. */
  description: string;
  /** Paragraphs for the detail page. */
  body: string[];
  features: string[];
  year: string;
  /** Technologies used, shown as small tags. */
  stack: string[];
  /** Main live link: a full URL, or a site path such as "/products/smart-parking". */
  url?: string;
  /** Extra links shown as buttons, e.g. app store pages. */
  links?: { label: string; url: string }[];
  cover?: string;
  images: ProjectImage[];
  /** Short status shown as a highlighted badge, e.g. "Android удахгүй". */
  badge?: string;
  /** Flagship project: shown as a large card above the others. */
  featured?: boolean;
}

export function projectsContent(lang: Lang): Project[] {
  const t = tr(lang);

  return [
    {
      id: "erp-system",
      kind: "system",
      featured: true,
      title: t("Байгууллагын ERP систем", "Enterprise ERP system"),
      description: t(
        "Байгууллагын дотоод ажлыг нэг дор нэгтгэсэн ERP систем: дотоод чат, хуанли болон өдөр тутмын ажлын урсгал.",
        "An ERP system that brings an organisation's internal work into one place: team chat, calendar and day-to-day workflows.",
      ),
      body: [
        t(
          "Бидний хөгжүүлсэн хамгийн том систем. Байгууллагын ажилтнууд өдөр тутмын ажлаа нэг системээс хийнэ: хоорондоо чатлах, уулзалт, үйл явдлаа хуанлид товлох гэх мэт.",
          "The largest system we have built. Staff run their day-to-day work from one place: chatting with each other, scheduling meetings and events in a shared calendar, and more.",
        ),
        t(
          "Олон тусдаа программ ашиглахын оронд мэдээлэл, харилцаа, төлөвлөгөө бүгд нэг системд хадгалагдана.",
          "Instead of juggling separate apps, information, communication and plans all live in one system.",
        ),
      ],
      features: [
        t("Байгууллагын дотоод чат", "Internal team chat"),
        t("Хуанли, уулзалт товлох", "Shared calendar and meeting scheduling"),
        t("Байгууллагын дотоод нэгдсэн систем", "One unified internal system"),
      ],
      year: "2026",
      stack: ["ERP", "Web app", "Chat", "Calendar"],
      cover: "/images/projects/erp-reports.webp",
      images: [
        { src: "/images/projects/erp-reports.webp", alt: t("Тайлан шинжилгээ", "Reports and analytics") },
        { src: "/images/projects/erp-tasks.webp", alt: t("Таскийн самбар", "Task board") },
        { src: "/images/projects/erp-calendar.webp", alt: t("Эвентийн хуанли", "Events calendar") },
        { src: "/images/projects/erp-events.webp", alt: t("Тоглолт, эвентийн жагсаалт", "Events list") },
        { src: "/images/projects/erp-hr.webp", alt: t("Хүний нөөц", "Human resources") },
      ],
    },
    {
      id: "shieldnirun-website",
      kind: "website",
      title: t("Shield Nirun корпорацийн вэб сайт", "Shield Nirun corporate website"),
      description: t(
        "Хоёр хэлтэй (MN/EN) компанийн вэб сайт: бүтээгдэхүүн, мэдээ, ажлын байр, захиалгын маягтууд болон админ самбартай.",
        "Bilingual (MN/EN) company website with products, news, careers, order forms and an admin panel.",
      ),
      body: [
        t(
          "Shield Nirun ХХК-ийн албан ёсны вэб сайт. Монгол, англи хэлтэй, гар утас болон компьютер дээр зөв харагдах, цайвар/бараан горимтой.",
          "The official website of Shield Nirun LLC. Mongolian and English, responsive on phones and desktops, with light and dark modes.",
        ),
        t(
          "Сайтаас ирсэн бүх хүсэлт, захиалга, ажлын анкет нэг админ самбарт цуглардаг. Мэдээ, санал асуулгыг админаас өөрсдөө удирдана.",
          "Every request, order and job application from the site lands in one admin panel, where the team also manages news and surveys.",
        ),
      ],
      features: [
        t("Хоёр хэл (MN/EN), SEO, sitemap", "Two languages (MN/EN), SEO and sitemap"),
        t("Захиалга, холбоо барих, анкетын маягтууд", "Order, contact and job application forms"),
        t("Хүсэлт удирдах админ самбар, Excel экспорт", "Admin panel for requests, with spreadsheet export"),
        t("Мэдээ, санал асуулгын удирдлага", "News and survey management"),
        t("Цайвар / бараан горим", "Light / dark mode"),
      ],
      year: "2026",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
      url: "https://shieldnirun.mn",
      cover: "/images/projects/shieldnirun-home.webp",
      images: [
        { src: "/images/projects/shieldnirun-home.webp", alt: t("Нүүр хуудас", "Home page") },
        { src: "/images/projects/shieldnirun-products.webp", alt: t("Бүтээгдэхүүн хуудас", "Products page") },
        { src: "/images/projects/shieldnirun-mobile.webp", alt: t("Гар утасны харагдац", "Mobile view"), portrait: true },
      ],
    },
    {
      id: "smart-parking-system",
      kind: "system",
      title: t("Ухаалаг зогсоолын систем", "Smart parking system"),
      description: t(
        "Дугаар таних камер, автомат хаалт, QR төлбөр болон удирдлагын самбарыг нэгтгэсэн зогсоолын систем.",
        "Parking system combining plate-recognition cameras, automatic barriers, QR payment and a management dashboard.",
      ),
      body: [
        t(
          "Машины дугаарыг камераар таньж, хаалтыг автоматаар нээж хаадаг зогсоолын систем. Жолооч QR уншуулаад төлбөрөө төлнө.",
          "A parking system that reads number plates by camera and opens the barrier automatically. Drivers pay by scanning a QR code.",
        ),
        t(
          "Бүх орох, гарах бүртгэл, гүйлгээ, тайлан вэб самбар дээр харагдана.",
          "Every entry and exit, transaction and report is visible on the web dashboard.",
        ),
      ],
      features: [
        t("Дугаар таних (ANPR) камер", "Plate recognition (ANPR) cameras"),
        t("Автомат хаалт", "Automatic barriers"),
        t("QR / QPay төлбөр", "QR / QPay payment"),
        t("Машины бүртгэл, гүйлгээний түүх", "Vehicle registry and transaction history"),
        t("Удирдлагын вэб самбар", "Web management dashboard"),
      ],
      year: "2026",
      stack: ["ANPR", "Web dashboard", "QPay"],
      url: "/products/smart-parking",
      cover: "/images/systems/parking-dashboard.webp",
      images: [
        { src: "/images/systems/parking-dashboard.webp", alt: t("Удирдлагын самбар", "Dashboard") },
        { src: "/images/systems/parking-registry.webp", alt: t("Машины бүртгэл", "Vehicle registry") },
        { src: "/images/systems/parking-transactions.webp", alt: t("Гүйлгээний түүх", "Transactions") },
      ],
    },
    {
      id: "smart-hoa-system",
      kind: "system",
      title: t("СӨХ-ийн нэгдсэн систем", "Unified HOA system"),
      description: t(
        "Оршин суугчийн мобайл апп болон СӨХ-ийн вэб удирдлагын самбар. Апп нь App Store-д гарсан, Android удахгүй.",
        "Resident mobile app plus a web management dashboard for the HOA. Live on the App Store; Android coming soon.",
      ),
      body: [
        t(
          "Оршин суугчид мобайл аппаар төлбөрөө төлж, мэдэгдэл, хүсэлтээ илгээнэ. СӨХ-ийн удирдлага вэб самбараас тоот, төлбөр, хүсэлтийг удирдана.",
          "Residents pay fees, get notices and send requests from the mobile app. HOA managers run units, payments and requests from the web dashboard.",
        ),
        t(
          "Апп App Store-д нийтлэгдсэн. Android хувилбар Google Play-д байршихаар хүлээгдэж байна.",
          "The app is published on the App Store. The Android version is awaiting Google Play release.",
        ),
      ],
      features: [
        t("Оршин суугчийн iOS / Android апп", "Resident app for iOS / Android"),
        t("Аппаар төлбөр төлөх", "In-app payments"),
        t("Тоот, оршин суугчийн бүртгэл", "Unit and resident registry"),
        t("СӨХ-ийн вэб удирдлагын самбар", "HOA web management dashboard"),
      ],
      year: "2026",
      stack: ["iOS", "Android", "Web dashboard"],
      links: [{ label: "App Store", url: "https://apps.apple.com/mn/app/shield-nirun/id6825838389" }],
      cover: "/images/systems/hoa-admin-dashboard.webp",
      images: [
        { src: "/images/systems/hoa-admin-dashboard.webp", alt: t("Удирдлагын самбар", "Dashboard") },
        { src: "/images/systems/hoa-admin-units.webp", alt: t("Тоотын бүртгэл", "Units") },
        { src: "/images/systems/hoa-app-home.webp", alt: t("Апп — нүүр", "App — home"), portrait: true },
        { src: "/images/systems/hoa-app-pay.webp", alt: t("Апп — төлбөр", "App — payment"), portrait: true },
      ],
      badge: t("Android удахгүй", "Android coming soon"),
    },
  ];
}

export const projectIds = () => projectsContent("mn").map((p) => p.id);
export const getProject = (id: string, lang: Lang) => projectsContent(lang).find((p) => p.id === id);
