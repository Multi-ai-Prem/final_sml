import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface Props {
  activeSub?: "analysis1" | "analysis2" | null;
}

const SMLIntroSubNav: React.FC<Props> = ({ activeSub: forcedActive }) => {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const params = new URLSearchParams(search || "");

  const forced =
    forcedActive || (params.get("active") === "/sml-intro" ? null : null);

  const active =
    forced ||
    (pathname.includes("sml-intro-analysis-1")
      ? "analysis1"
      : pathname.includes("sml-intro-analysis-2")
      ? "analysis2"
      : null);

  return (
    <div className="container mx-auto px-4 py-3 flex justify-end gap-3">
      <Button
        variant={active === "analysis1" ? undefined : "ghost"}
        className={active === "analysis1" ? "bg-primary text-white" : undefined}
        onClick={() => navigate("/sml-intro-analysis-1?active=/sml-intro")}
      >
        SML Intro Analysis 1
      </Button>
      <Button
        variant={active === "analysis2" ? undefined : "ghost"}
        className={active === "analysis2" ? "bg-primary text-white" : undefined}
        onClick={() => navigate("/sml-intro-analysis-2?active=/sml-intro")}
      >
        SML Intro Analysis 2
      </Button>
    </div>
  );
};

export default SMLIntroSubNav;
