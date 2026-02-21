import type { Metadata } from "next";
import { Playfair_Display, Nunito_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Highland House Coffee | A Taste of the Highlands in Every Cup",
  description:
    "Highland House Coffee is a mobile coffee trailer serving handcrafted espresso drinks, Scottish-inspired specials, and warm Highland hospitality. Find us around town or book us for your next event.",
  keywords: [
    "coffee",
    "coffee truck",
    "mobile coffee",
    "espresso",
    "Highland House Coffee",
    "coffee trailer",
    "catering",
    "events",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${playfair.variable} ${nunitoSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
