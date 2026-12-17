import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { LocaleDocumentController } from "@/components/LocaleDocumentController";
import { siteCopy } from "@/lib/site-content";

export const metadata: Metadata = {
  title: siteCopy.pt.metadata.title,
  description: siteCopy.pt.metadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <LocaleDocumentController />
        <Header />
        {children}
      </body>
    </html>
  );
}
