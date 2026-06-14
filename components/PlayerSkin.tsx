import Image from "next/image";

interface PlayerSkinProps {
  username: string;
  className?: string;
}

export default function PlayerSkin({ username, className = "" }: PlayerSkinProps) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <Image
        src="/skin.png"
        alt={`${username} character skin`}
        width={600}
        height={800}
        className="h-[220px] w-auto xl:h-[340px]"
        style={{ imageRendering: "pixelated" }}
      />
      <span
        className="text-lg text-white"
        style={{ fontFamily: "var(--font-monocraft)", textShadow: "2px 2px 0 #3f3f3f" }}
      >
        {username}
      </span>
    </div>
  );
}
