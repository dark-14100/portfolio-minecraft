"use client";

import Link from "next/link";
import { useAudio } from "@/hooks/useAudio";

interface MenuButtonProps {
  label: string;
  href: string;
}

export default function MenuButton({ label, href }: MenuButtonProps) {
  const { playClick } = useAudio();

  return (
    <Link href={href} className="mc-button" onClick={playClick}>
      {label}
    </Link>
  );
}
