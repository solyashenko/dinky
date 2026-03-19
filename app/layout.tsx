import type { Metadata } from "next";
import { Geologica } from "next/font/google";
import "./globals.css";

const geologica = Geologica({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Dinky",
  description: "Performance intelligence audits for advertisers"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={geologica.className}>{children}</body>
    </html>
  );
}

