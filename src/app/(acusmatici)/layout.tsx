import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../_components/Navbar";
import ClickSpark from "../_components/ClickSpark";
import Footer from "../_components/Footer";
import { CustomLinkType } from "../_types/CustomLinkType";
import { CalendarClockIcon, HomeIcon, PersonStandingIcon, TheaterIcon } from "lucide-react";

const interFont = Inter({
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Pitagorici APS",
  description: "Our website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const appLinks: CustomLinkType[] = [
    { href: '/', label: 'Home', icon: <HomeIcon /> },
    { href: '/chi-siamo', label: 'Chi siamo', icon: <PersonStandingIcon /> },
    { href: '/rassegne', label: 'Rassegne', icon: <TheaterIcon /> },
    { href: '/eventi-futuri', label: 'Eventi futuri', icon: <CalendarClockIcon /> },
    // { href: '/blog', label: 'Blog', icon: <BookOpenIcon /> },
  ]
  return (
    <html
      lang="it"
      className={`${interFont.variable} h-full antialiased`}
      
    >
      <head>
        <link rel="icon" type="image/x-icon" href="/imgs/tetraktys_nowriting.png"/>
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden relative">
        <ClickSpark sparkColor="#ffffff"
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={1000}
          easing="ease-out"
          extraScale={2}>
          <Navbar links={appLinks} />
          <main className="grow -z-1">
            {children}
          </main>
          <Footer links={appLinks} />
        </ClickSpark>
      </body>
    </html>
  );
}
