import type { Metadata } from "next";
import { ThemeProvider } from "./components/theme/ThemeProvider";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Smart Goals",
  description: "Smart Goals for month of march",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
