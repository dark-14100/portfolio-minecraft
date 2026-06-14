"use client";

import MenuButton from "@/components/MenuButton";
import OptionsButton from "@/components/OptionsButton";
import InfoButton from "@/components/InfoButton";
import PortfolioLogo from "@/components/PortfolioLogo";
import PlayerSkin from "@/components/PlayerSkin";
import SplashText from "@/components/SplashText";
import { useOverlay } from "@/components/OverlayProvider";

/**
 * The title-screen foreground: logo, menu buttons, player card and
 * footer. Hidden whenever an overlay (Options / disclaimer) is open so
 * only the darkened panorama shows behind it, Minecraft-style.
 */
export default function TitleScreen() {
  const { isOverlayOpen } = useOverlay();

  if (isOverlayOpen) return null;

  return (
    <>
      <div className="relative z-10 flex h-full flex-col items-center px-4">
        <div className="flex-[0.6]" />

        <div className="relative w-fit">
          <PortfolioLogo />
          <SplashText />
        </div>

        <nav className="mt-12 flex w-full max-w-[600px] flex-col items-center gap-2 sm:mt-16">
          <MenuButton label="Projects" href="/projects" />
          <MenuButton label="Skills" href="/skills" />
          <MenuButton label="About me" href="/about" />

          {/* Spacer between the main buttons and the Options row */}
          <div className="mt-4 flex items-center gap-2">
            <OptionsButton />
            <InfoButton />
          </div>
        </nav>

        <div className="flex-[2]" />
      </div>

      <PlayerSkin
        username="dark_1410"
        className="absolute bottom-24 right-4 z-10 hidden lg:flex xl:right-12"
      />

      <p
        className="absolute bottom-2 left-2 z-10 text-sm text-white"
        style={{ textShadow: "2px 2px 0 #3f3f3f" }}
      >
        portfolio 1.0
      </p>

      <p
        className="absolute bottom-2 right-2 z-10 text-sm text-white"
        style={{ textShadow: "2px 2px 0 #3f3f3f" }}
      >
        © 2026 Aditya Seethamraju
      </p>
    </>
  );
}
