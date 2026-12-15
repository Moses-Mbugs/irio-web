import type { Metadata, Viewport } from "next";
import ServiceWorker from "@/components/ServiceWorker";
import "./styles/style.css";

const SITE = "https://kudimbua.tech";
const TITLE = "Irio — Your Personal Kenyan Chef";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description:
    "Tell Irio what's in your kitchen and it decides what you eat. 300+ Kenyan recipes matched to your pantry, meal plans, drinks and more — works offline. Free Android app.",
  applicationName: "Irio",
  openGraph: {
    title: TITLE,
    description: "From pilau to Dawa cocktails. Tell Irio what you have and it handles the rest.",
    url: SITE,
    type: "website",
    images: ["/images/Irio.png"],
  },
  twitter: { card: "summary_large_image", images: ["/images/Irio.png"] },
  icons: {
    icon: [
      { url: "/images/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/images/favicon_io/favicon.ico",
    apple: { url: "/images/favicon_io/apple-touch-icon.png", sizes: "180x180" },
  },
  appleWebApp: { capable: true, title: "Irio", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3e8cf",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
