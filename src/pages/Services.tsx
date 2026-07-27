import { useApp } from "../context/AppContext";
import ServicesGrid from "../components/ServicesGrid";

export default function Services() {
  const { db } = useApp();

  if (!db) return null;

  return (
    <ServicesGrid services={db.services} />
  );
}