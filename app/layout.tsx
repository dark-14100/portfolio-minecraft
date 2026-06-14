import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
  title: "Aditya Seethamraju — Portfolio",
  description: "Minecraft-themed portfolio of Aditya Seethamraju",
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
      </body>
    </html>
  );
}
