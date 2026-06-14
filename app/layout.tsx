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
      </body>
    </html>
  );
}
