import type { Metadata } from "next";
import "aos/dist/aos.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MainCssLoader from "@/components/MainCssLoader";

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
  console.log('thiss')
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <ToastContainer />
        <MainCssLoader />
      </body>
    </html>
  );
}
