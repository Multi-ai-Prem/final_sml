import { Outlet, useLocation } from "react-router-dom";
import { Activity } from "lucide-react";
import MainNav from "@/components/MainNav";
import SMLIntroSubNav from "@/components/SMLIntroSubNav";

const SMLAnalysis = () => {
  const location = useLocation();

  const activeSub = location.pathname.includes("sml-intro-analysis-1")
    ? "analysis1"
    : location.pathname.includes("sml-intro-analysis-2")
    ? "analysis2"
    : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                SML Intro
              </h1>
              <p className="text-sm text-muted-foreground">
                Source, Media & Language Analysis
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MainNav />
          </div>
        </div>
      </header>

      {/* SML Intro sub-navigation (appears under main header) */}
      <SMLIntroSubNav activeSub={activeSub as any} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default SMLAnalysis;
