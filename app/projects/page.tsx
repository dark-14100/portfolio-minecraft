import type { Metadata } from "next";
import ProjectsScreen from "@/components/projects/ProjectsScreen";

export const metadata: Metadata = {
  title: "Projects — Aditya Seethamraju",
  description: "Select a World — the projects of dark_1410",
};

export default function ProjectsPage() {
  return <ProjectsScreen />;
}
