import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khandoli Nitin's Canteen — 70 Years. One Taste.",
  description:
    "Official website of Khandoli Nitin's Canteen. Famous authentic Kolhapuri egg preparations, signature dishes, menu, and locations.",
  keywords: ["Khandoli", "Nitin's Canteen", "Kolhapur", "Egg Dishes", "Food"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="flex flex-col min-h-screen bg-white text-black font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
};
