import type { Metadata } from "next";
import SkillsPage from "@/components/skills/SkillsPage";

export const metadata: Metadata = {
  title: "Skills — Aditya Seethamraju",
  description: "The skills of dark_1410 — creative inventory search tab",
};

export default function Skills() {
  return <SkillsPage />;
}
