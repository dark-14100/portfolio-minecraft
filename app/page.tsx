import PanoramaBackground from "@/components/PanoramaBackground";
import OverlayProvider from "@/components/OverlayProvider";
import TitleScreen from "@/components/TitleScreen";

export default function Home() {
  return (
    <OverlayProvider>
      <main className="relative h-screen w-screen overflow-hidden">
        <PanoramaBackground />

        {/* Scrim for readability over the panorama */}
        <div className="absolute inset-0 bg-black/30" />

        <TitleScreen />
      </main>
    </OverlayProvider>
  );
}
