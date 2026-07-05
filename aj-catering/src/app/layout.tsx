import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "3K Caterings | Chinese Cuisine Catering",
    template: "%s | 3K Caterings",
  },
  description:
    "Chinese cuisine catering for weddings, corporate events, house parties, and bulk orders. Authentic flavors, fiery wok-tossed dishes, and premium service.",
  applicationName: "3K Caterings",
  keywords: [
    "Chinese catering",
    "Chinese cuisine catering",
    "catering services",
    "event catering",
    "wedding catering",
    "corporate catering",
    "bulk food order",
    "live counter catering",
    "work station",
    "noodles catering",
    "fried rice catering",
    "dimsum catering",
    "Schezwan catering",
    "Indo-Chinese catering",
    "Chinese menu for parties",
    "catering near me",
    "catering services near me",
    "catering services in tamilnadu",
    "catering services in kerala",
    "catering services in coimbatore",
    "catering services in chennai",
    "catering services in sivagangai",
    "catering services in sivaganga",
    "catering services in bangalore",
    "catering services in Banglore",
    "catering services in Mysore",
    "catering services in karnataka",
    "Best Chinese catering",
    "Best Chinese cuisine catering",
    "Best catering services",
    "Best event catering",
    "Best wedding catering",
    "Best corporate catering",
    "Best bulk food order",
    "Best live counter catering",
    "Best work station",
    "Best noodles catering",
    "Best fried rice catering",
    "Best dimsum catering",
    "Best Schezwan catering",
    "Best Indo-Chinese catering",
    "Best Chinese menu for parties",
    "Best catering near me",
    "Best catering services near me",
    "Best catering services in tamilnadu",
    "Best catering services in kerala",
    "Best catering services in coimbatore",
    "Best catering services in chennai",
    "Best catering services in sivagangai",
    "Best catering services in sivaganga",
    "Best catering services in bangalore",
    "Best catering services in Banglore",
    "Best catering services in Mysore",
    "Best catering services in karnataka",
    "Best catering services in india",
    "catering services in india",
    "Best catering services in India",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "3K Caterings | Chinese Cuisine Catering",
    description:
      "Fire-forward Chinese cuisine catering with a curated menu, premium service, and fast price enquiries via WhatsApp or phone call.",
    url: "/",
    siteName: "3K Caterings",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100">
        {children}
      </body>
    </html>
  );
}
