import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pindafoods.com"),
  title: "Pinda Foods | Premium Jamaican peanuts and cashews",
  description:
    "Premium Jamaican peanuts and cashews, graded by hand and sealed fresh. Raw peanuts and cashews launching soon. Pre-order and stockist enquiries open now.",
  openGraph: {
    title: "Pinda Foods | Something good is coming",
    description:
      "Premium Jamaican peanuts and cashews, graded by hand and sealed fresh. Pre-orders open now.",
    url: "https://pindafoods.com",
    siteName: "Pinda Foods",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Pinda Foods raw peanuts and raw cashews" }],
    locale: "en_JM",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#0A222B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/caveat.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
