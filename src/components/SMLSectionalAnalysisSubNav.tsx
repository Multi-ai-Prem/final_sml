import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface Props {
  activeSub?: "drug-mentions" | "biologics" | "patient-journey" | null;
}

const SMLSectionalAnalysisSubNav: React.FC<Props> = ({ activeSub: forcedActive }) => {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const params = new URLSearchParams(search || "");

  const forced =
    forcedActive || (params.get("active") === "/sml-sectional-analysis" ? null : null);

  const active =
    forced ||
    (pathname.includes("/drug-mentions")
      ? "drug-mentions"
      : pathname.includes("/biologics")
      ? "biologics"
      : pathname.includes("/patient-journey")
      ? "patient-journey"
      : null);

  return (
    <div className="container mx-auto px-4 py-3 flex justify-end gap-3">
      <Button
        variant={active === "drug-mentions" ? undefined : "ghost"}
        className={active === "drug-mentions" ? "bg-primary text-white" : undefined}
        onClick={() => navigate("/sml-sectional-analysis/drug-mentions")}
      >
        Drug Mentions
      </Button>
      <Button
        variant={active === "biologics" ? undefined : "ghost"}
        className={active === "biologics" ? "bg-primary text-white" : undefined}
        onClick={() => navigate("/sml-sectional-analysis/biologics")}
      >
        Biologics
      </Button>
      <Button
        variant={active === "patient-journey" ? undefined : "ghost"}
        className={active === "patient-journey" ? "bg-primary text-white" : undefined}
        onClick={() => navigate("/sml-sectional-analysis/patient-journey")}
      >
        Patient Journey
      </Button>
    </div>
  );
};

export default SMLSectionalAnalysisSubNav;
