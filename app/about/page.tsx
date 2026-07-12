import type { Metadata } from "next";
import JournalExperience from "@/components/about/JournalExperience";

export const metadata: Metadata = {
  title: "Journal — Aditya Seethamraju",
  description: "The journal of dark_1410",
};

export default function AboutPage() {
  return <JournalExperience />;
}
