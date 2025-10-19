import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./tailwind.css";
import "./globals.css";
import NavBar from "./components/navbar/NavBar";
import ClientOnly from "./components/ClientOnly";
import RegisterModal from "./components/modals/RegisterModal";


const font = Nunito({
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Airbnb Clone",
  description: "A simple Airbnb clone built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased`}
      >
        <ClientOnly>
          <RegisterModal />
          <NavBar />
        </ClientOnly>
        {children}
      </body>
    </html>
  );
}
