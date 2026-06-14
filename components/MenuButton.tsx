import Link from "next/link";

interface MenuButtonProps {
  label: string;
  href: string;
}

export default function MenuButton({ label, href }: MenuButtonProps) {
  return (
    <Link href={href} className="mc-button">
      {label}
    </Link>
  );
}
