import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

// Kept in the repo so a build never depends on Google Fonts. All four are under the SIL Open Font License.
const spaceGrotesk = localFont({ src: "./fonts/space-grotesk.woff2", weight: "400 700", variable: "--font-space-grotesk" });
const inter = localFont({ src: "./fonts/inter.woff2", weight: "400 600", variable: "--font-inter" });
const jetbrainsMono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "400 500", variable: "--font-jetbrains-mono" });
const cairo = localFont({
  src: "./fonts/cairo-arabic.woff2",
  weight: "400 700",
  variable: "--font-arabic",
  adjustFontFallback: false,
  // the file carries a few stray Latin letters; keep it to Arabic
  declarations: [{ prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+FB50-FDFF, U+FE70-FEFC" }],
});

export const viewport: Viewport = { themeColor: "#0d100c" };

export const metadata: Metadata = {
  metadataBase: new URL("https://abdullahhesham.vercel.app"),
  title: { default: "Abdullah Hesham, backend and QA engineer", template: "%s, Abdullah Hesham" },
  description:
    "Backend and QA engineer from Cairo. I build the backend, then I go looking for what's wrong with it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${cairo.variable}`}
    >
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
