import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import AppHeader from "@/components/AppHeader";
import CookieConsent from "@/components/CookieConsent";



const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeepTone",
  description: "Read what is not being said.",
  metadataBase: new URL("https://deeptone.online"),

  icons: {
    icon: "/logo,deeptone.png",
    apple: "/logo,deeptone.png",
  },

  openGraph: {
    title: "DeepTone",
    description: "Lees wat niet wordt gezegd.",
    images: ["/logo,deeptone.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <link rel="manifest" href="/manifest.json" />
          <meta name="theme-color" content="#020617" />
          
        </head>
        <body className={`${inter.variable} antialiased bg-slate-950`}>
          <CookieConsent />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
