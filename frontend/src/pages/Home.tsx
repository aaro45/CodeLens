import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import EditorSection from "../components/EditorSection";
import HistoryPanel from "../components/HistoryPanel";

export interface Comparison {
  _id: string;
  language: string;
  originalCode: string;
  modifiedCode: string;
  aiResponse: string;
  createdAt: string;
}

const Home = () => {
  const [selectedComparison, setSelectedComparison] =
    useState<Comparison | null>(null);

  return (
    <main className="codelens-dashboard min-h-screen bg-[#14213d] pb-12">
      <Navbar />
      <Hero />

      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-6 px-4 md:px-6 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <HistoryPanel onSelect={setSelectedComparison} />
        </div>

        <div className="min-w-0 lg:col-span-3">
          <EditorSection selectedComparison={selectedComparison} />
        </div>
      </div>
    </main>
  );
};

export default Home;
