import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DependencyLoader from "@/components/DependencyLoader";

export const metadata: Metadata = {
  title: "Techbolted",
  description: "Techbolted",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <DependencyLoader />
      </body>
    </html>
  );
}
