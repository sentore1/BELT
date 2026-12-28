import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BEL Trust Biodiversity and Environment Leadership Trust | www.beltrust.org",
  description: "Biodiversity and Environment Leadership Trust (www.beltrust.org) Charity dedicated to biodiversity conservation, fundraising, capacity building, environmental education, academic support, and technical fieldwork.",
  icons: {
    icon: "/BELT Logo - Copy.png",
    shortcut: "/BELT Logo - Copy.png",
    apple: "/BELT Logo - Copy.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
