import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAKHANA - Premium Indian Restaurant in Melbourne",
  description: "Experience authentic Indian cuisine at MAKHANA, Melbourne's premier Indian dining destination. Chef Nishant Bassi brings royal culinary traditions to Australia.",
  keywords: "Indian restaurant, Melbourne, fine dining, Indian cuisine, Chef Nishant Bassi, authentic Indian food, premium dining Australia",
  openGraph: {
    title: "MAKHANA - Premium Indian Restaurant",
    description: "Chook Na Jana Makhana Ka Khana - Don't miss MAKHANA's food",
    type: "website",
    locale: "en_AU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
