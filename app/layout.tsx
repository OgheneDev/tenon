import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Background from "./components/layout/Background";
import ClientLayout from "./components/layout/ClientLayout";
import { ToastContainer } from "./components/ui/ToastContainer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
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
    <html lang="en" className="dark">
      <body className={`${poppins.className} font-sans antialiased bg-black`}>
        <ClientLayout>
          <Background />
          <div className="relative z-10">
            {children}
            <ToastContainer />
          </div>
        </ClientLayout>
      </body>
    </html>
  );
}
