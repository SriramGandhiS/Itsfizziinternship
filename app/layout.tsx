import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Itzfizz Digital | Creative Web Agency",
  description:
    "Itzfizz Digital — We craft premium digital experiences that drive real results. Explore our world-class web design, development, and digital marketing solutions.",
  keywords: "web development, digital agency, UI/UX design, Itzfizz, creative agency",
  openGraph: {
    title: "Itzfizz Digital | Creative Web Agency",
    description: "Premium digital experiences that drive real results.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
