import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppStateProvider } from "@/context/AppState";
import { TopNav } from "@/components/layout/TopNav";
import { SideNav } from "@/components/layout/SideNav";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "TheLastEcho | Living Archive",
  description:
    "Immersive climate and biodiversity explorer with interactive world map.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=swap"
        />
      </head>
      <body
        className={`${manrope.variable} ${spaceGrotesk.variable} min-h-screen bg-background font-body text-on-background antialiased selection:bg-primary/30`}
      >
        <AppStateProvider>
          <TopNav />
          <SideNav />
          {children}
        </AppStateProvider>
      </body>
    </html>
  );
}
