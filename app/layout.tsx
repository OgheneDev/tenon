import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Background from "./components/layout/Background";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: "200",
});

export const metadata: Metadata = {
  title: "Tenon | Precision Billing Engine",
  description: "The infrastructure for modern usage-based billing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black">
      <body className={`${poppins.className} font-sans antialiased`}>
        {/* Global Background UI */}
        <Background />

        {/* Main Content */}
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
