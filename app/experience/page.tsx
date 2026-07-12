import type { Metadata } from "next";
import ExperienceScreen from "@/components/experience/ExperienceScreen";

export const metadata: Metadata = {
  title: "Experience — Aditya Seethamraju",
  description: "The experience of dark_1410",
};

export default function ExperiencePage() {
  return <ExperienceScreen />;
}
