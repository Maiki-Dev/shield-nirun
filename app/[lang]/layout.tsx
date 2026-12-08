import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Manrope } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import { LangProvider } from "@/components/lang-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { NEW_YEAR } from "@/lib/content/site";
import { LOCALES, SITE_URL, alternates, isLang, tr, type Lang } from "@/lib/i18n";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = tr(params.lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("Shield Nirun — Ухаалаг хамгаалалт ба цогц шийдэл", "Shield Nirun — Smart Security & best solutions"),
      template: "%s | Shield Nirun",
    },
    description: t(
      "Shield Nirun — хиймэл оюун ухаан, дрон, ухаалаг камер, нэвтрэх хяналтын систем зэрэг технологид суурилсан холбогдсон, автоматжуулсан, найдвартай хамгаалалтын шийдэл санал болгодог.",
      "Shield Nirun delivers connected, automated and reliable security solutions built on artificial intelligence, drones, smart cameras and access control systems.",
    ),
    alternates: alternates(params.lang, "/"),
    openGraph: { locale: t("mn_MN", "en_US"), siteName: "Shield Nirun" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F9FF" },
    { media: "(prefers-color-scheme: dark)", color: "#070F19" },
  ],
};

export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  return (
    <html lang={lang} suppressHydrationWarning className={manrope.variable}>
      <body>
        {/* Lets CSS hide reveal-on-scroll elements before first paint only when JS is running. */}
        {/* Seasonal flag is set before first paint from the visitor's clock, so static pages switch on/off by themselves. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(d,n){d.setAttribute('data-sn-js','');n=Date.now();if(n>=${Date.parse(NEW_YEAR.from)}&&n<${Date.parse(NEW_YEAR.to)})d.setAttribute('data-sn-season','ny')})(document.documentElement)`,
          }}
        />
        <Script id="google-tag-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag() { window.dataLayer.push(arguments); }
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WX2NP9WC"
          strategy="beforeInteractive"
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <LangProvider lang={lang}>
            <SmoothScroll />
            <Navbar />
            <main className="min-h-screen pt-20">{children}</main>
            <Footer lang={lang} />
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
