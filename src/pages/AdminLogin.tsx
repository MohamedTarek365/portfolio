import { useApp } from "../context/AppContext";
import AdminPanel from "../components/AdminPanel";

export default function Knowledge() {
  const { db } = useApp();

  if (!db) return null;

  return <AdminPanel db={db} />;
  
}