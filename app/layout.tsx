import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
});


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shop Best Ankara Dresses & Kitenge Fashion in Kenya | Zion Ankara",
    template: "%s | Zionankara",
  },
  description:
    "Shop the best Ankara and Kitenge fashion in Kenya. Discover African Ankara dresses, two-piece sets and unique African-inspired outfits. Worldwide shipping available.",
  verification: {
    google: "y5OWSE-j93uRYtNrk8OewOAkREnnWmhB1jydQUBgXCM",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
