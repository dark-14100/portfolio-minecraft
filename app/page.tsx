import PanoramaBackground from "@/components/PanoramaBackground";
import MenuButton from "@/components/MenuButton";
import PortfolioLogo from "@/components/PortfolioLogo";
import PlayerSkin from "@/components/PlayerSkin";
import SplashText from "@/components/SplashText";

export default function Home() {
  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <PanoramaBackground />

      {/* Scrim for readability over the panorama */}
      <div className="absolute inset-0 bg-black/30" />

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
    </main>
  );
}
