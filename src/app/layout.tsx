import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Urban Flow | AI-Powered Smart Traffic Management",
  description: "Computer Vision & Smart Signals prototype for modern urban traffic congestion and priority routing.",
  keywords: ["Smart Traffic", "AI traffic controller", "Computer Vision", "Traffic optimization", "Urban Flow"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased dark">
      <body className="min-h-full flex flex-col bg-bg-dark text-foreground selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
