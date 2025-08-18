import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "../provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PayFast Merchant",
  description: "Start accepting payments with PayFast Merchant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <Providers>
        <body className={`${inter.className} min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-100`}>
          {children}
        </body>
      </Providers>
    </html>
  );
}
