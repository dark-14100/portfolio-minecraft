"use client";

import MenuButton from "@/components/MenuButton";
import OptionsButton from "@/components/OptionsButton";
import ContactButton from "@/components/ContactButton";
import PortfolioLogo from "@/components/PortfolioLogo";
import PlayerSkin from "@/components/PlayerSkin";
import SplashText from "@/components/SplashText";
import { useOverlay } from "@/components/OverlayProvider";
import { useUIStore } from "@/store/uiStore";

/**
 * The title-screen foreground: logo, menu buttons, player card and
 * footer. Hidden whenever an overlay is open so only the darkened panorama
 * shows behind it, Minecraft-style. The contact modal (uiStore) is included
 * here alongside the Options/disclaimer overlays (OverlayProvider) so its
 * backdrop hides the button stack identically — otherwise the buttons stay
 * faintly visible behind its scrim.
 */
export default function TitleScreen() {
  const { isOverlayOpen } = useOverlay();
  const contactOpen = useUIStore((s) => s.contactOpen);

  if (isOverlayOpen || contactOpen) return null;

  return (
    <>
      <div className="relative z-10 flex h-full flex-col items-center px-4">
        <div className="flex-[0.6]" />

        <div className="relative w-fit">
          <PortfolioLogo />
          <SplashText />
        </div>

        <nav className="mt-12 flex w-full max-w-[600px] flex-col items-center gap-2 sm:mt-16">
          <MenuButton label="About me" href="/about" />
          <MenuButton label="Skills" href="/skills" />
          <MenuButton label="Projects" href="/projects" />

          {/* Options + Experience share the main-menu width (each a half),
              with the envelope icon hanging just outside the row's left edge
              (see .mc-button-row-icon) so it sits beside Options without
              shrinking either button — like the vanilla language button next
              to Options. Extra top margin marks this as a distinct group. */}
          <div className="mt-6 mc-button-row">
            <span className="mc-button-row-icon">
              <ContactButton />
            </span>
            <OptionsButton />
            <MenuButton label="Experience" href="/experience" />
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
