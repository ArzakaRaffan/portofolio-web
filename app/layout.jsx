import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { profile } from "@/lib/data";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata = {
  metadataBase: new URL(profile.site),
  title: "Arzaka Raffan Mawardi, web and game developer",
  description: "Web and game developer. Computer Science at Universitas Indonesia. Web products from first sketch to production.",
  openGraph: {
    title: "Arzaka Raffan Mawardi",
    description: "Web and game developer, Fasilkom UI",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#12172e" }] };

// Runs before the first paint, so the page never flashes in the wrong mode.
const pickTheme = `document.documentElement.dataset.theme = localStorage.getItem("theme") ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: pickTheme }} />
        {children}
        {/* Umami: page views + clicks on elements with data-umami-event (projects, CV). Counts the live domain only, not localhost. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="f8edb1f2-3556-4813-88ac-cb6232c890bc"
          data-domains={new URL(profile.site).host}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
