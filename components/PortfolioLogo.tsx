import Image from "next/image";

export default function PortfolioLogo() {
  return (
    <Image
      src="/logo.png"
      alt="Portfolio — Aditya Seethamraju"
      width={806}
      height={158}
      priority
      className="h-auto w-[85vw] max-w-[720px]"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
