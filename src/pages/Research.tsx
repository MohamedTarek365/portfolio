import { useApp } from "../context/AppContext";
import ResearchSection from "../components/ResearchSection";

export default function Research() {
    const { db } = useApp();

    if (!db) return null;

    return (
        <div className="pt-32 pb-20">
            <ResearchSection
                research={db.research}
            />
        </div>
    );
}