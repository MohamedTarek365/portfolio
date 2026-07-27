import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AskMohamed from "../components/AskMohamed";
import { Outlet } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function MainLayout() {
  const { db, loading, darkMode, setDarkMode } = useApp();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!db) {
    return <div>Failed to load data.</div>;
  }

  return (
    <>
      <Navbar
        availableForWork={db.hero.availableForWork}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer socialLinks={db.settings.socialLinks} />

      <AskMohamed />
    </>
  );
}