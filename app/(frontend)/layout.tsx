import type { Metadata } from "next";

import "../globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "Fashion School",
  description: "The No.1 fashion school",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="background-light800_dark100">
      <Navigation />
      {children}
      <Footer />
    </main>
  );
}
