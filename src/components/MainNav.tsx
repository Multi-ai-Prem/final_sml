import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import React from "react";

// Simple main navigation used in headers. Highlights the active route.
const MainNav: React.FC = () => {
  const { pathname, search } = useLocation();

  // Allow pages to force which nav item appears active by passing
  // an `active` query parameter (e.g. `?active=/patient-journey`).
  // This helps when a page shows another internal view but wants the
  // main nav to remain highlighting a specific section.
  const params = new URLSearchParams(search || "");
  const forcedActive = params.get("active");
  const activePath = forcedActive || pathname;

  const isActive = (p: string) => {
    if (p === '/sml-intro') {
      return activePath.startsWith('/sml-intro');
    }
    if (p === '/sml-sectional-analysis') {
      return activePath.startsWith('/drug-mentions') || 
             activePath.startsWith('/biologics') || 
             activePath.startsWith('/patient-journey') ||
             activePath.startsWith('/sml-sectional-analysis');
    }
    return activePath.startsWith(p);
  };

  const activeClass = "bg-primary text-white";

  return (
    <div
      className="flex items-center gap-3"
      role="navigation"
      aria-label="Main navigation"
    >
      <Link to="/sml-intro">
        <Button
          variant={isActive("/sml-intro") ? undefined : "ghost"}
          className={isActive("/sml-intro") ? activeClass : undefined}
          aria-current={isActive("/sml-intro") ? "page" : undefined}
        >
          SML Intro
        </Button>
      </Link>

      <Link to="/sml-sectional-analysis">
        <Button
          variant={isActive("/sml-sectional-analysis") ? undefined : "ghost"}
          className={isActive("/sml-sectional-analysis") ? activeClass : undefined}
          aria-current={isActive("/sml-sectional-analysis") ? "page" : undefined}
        >
          SML Sectional Analysis
        </Button>
      </Link>
    </div>
  );
};

export default MainNav;
