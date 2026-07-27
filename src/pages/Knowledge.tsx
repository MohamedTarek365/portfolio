import { useApp } from "../context/AppContext";
import KnowledgeHub from "../components/KnowledgeHub";

export default function Knowledge() {
  const { db } = useApp();

  if (!db) return null;

  return (
    <KnowledgeHub articles={db.knowledge} />
  );
}