import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";

export const runtime = "nodejs";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DeepTone",
  description: "Lees wat niet wordt gezegd.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className="bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
