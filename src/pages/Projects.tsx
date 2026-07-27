import { useApp } from "../context/AppContext";
import ProjectShowcase from "../components/ProjectShowcase";

export default function Projects() {
  const { db } = useApp();

  if (!db) return null;

  return (
    <ProjectShowcase projects={db.projects} />
  );
}