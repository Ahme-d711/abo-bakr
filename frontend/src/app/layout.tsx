import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const latinFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-latin",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${arabicFont.variable} ${latinFont.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-fg-primary antialiased">
        {children}
      </body>
    </html>
  );
}
