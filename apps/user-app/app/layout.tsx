import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "../provider";
import { AppbarClient } from "../components/AppbarClient";
import { APP_NAME } from "./lib/constants";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: APP_NAME,
  description: `${APP_NAME} - Fast, secure digital wallet`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <Providers>
        <body className={inter.className}>
          <div className="min-w-screen min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
            <AppbarClient />
            <div className="pt-20">
              {children}
            </div>
          </div>
        </body>
      </Providers>
    </html>
  );
}
