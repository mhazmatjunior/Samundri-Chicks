import type { Metadata } from "next";
import { Sumana, Teachers } from "next/font/google";
import "./globals.css";

const sumana = Sumana({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sumana",
});

const teachers = Teachers({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-teachers",
});

export const metadata: Metadata = {
  title: "Samundri Chicks - 40+ Years of Poultry Excellence",
  description: "Samundri Chicks delivers high-performance day-old chicks and premium eggs through fully integrated, biosecure systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" 
        />
      </head>
      <body className={`${sumana.variable} ${teachers.variable}`}>
        {children}
      </body>
    </html>
  );
}
