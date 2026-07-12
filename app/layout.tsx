import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import CommandBar from "@/components/commandbar/CommandBar";
import ContactModal from "@/components/ContactModal";
import WorldLoadingScreen from "@/components/WorldLoadingScreen";

const minecraftRegular = localFont({
  src: "./fonts/Minecraft-Regular.otf",
  variable: "--font-minecraft-regular",
  display: "swap",
});

const minecraftTen = localFont({
  src: "./fonts/Minecraft-Ten.ttf",
  variable: "--font-minecraft-ten",
  display: "swap",
});

const monocraft = localFont({
  src: "../public/fonts/Monocraft.ttf",
  variable: "--font-monocraft",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Seethamraju",
  description: "Portfolio of dark_1410",
  // app/icon.png and app/apple-icon.png are auto-detected by Next.js,
  // which generates the <link rel="icon"> / apple-touch-icon tags.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${minecraftRegular.variable} ${minecraftTen.variable} ${monocraft.variable} antialiased`}
      >
        {children}
        {/* Initial-load "Creating World" screen. Mounted here (not in a page)
            so the App Router keeps it alive across route changes and it plays
            once per fresh load, never on internal navigation. */}
        <WorldLoadingScreen />
        <CommandBar />
        {/* Mounted at the root (like CommandBar) so `/mail` can open it from
            any route, not just the home page. */}
        <ContactModal />
      </body>
    </html>
  );
}
