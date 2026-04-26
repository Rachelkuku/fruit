import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fruit Office",
  description: "A fast, ephemeral, pastel 2D social playground with tiny fruit avatars and speech bubble chat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} antialiased bg-[#FDFBF7] text-[#4A4A4A]`}>
        {children}
      </body>
    </html>
  );
}
