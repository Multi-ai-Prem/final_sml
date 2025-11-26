import { useAppSelector } from "@/store/hooks";
import { useEffect } from "react";
import { API_BASE } from "@/config/api";
import { toast } from "sonner";
import MetricCard from "@/components/MetricCard";

const SMLIntroAnalysis1 = () => {
  const counts = useAppSelector((s) => s.sampleCounts || {});

  const metricCardsConfig = [
    {
      title: "Countries in Scope",
      value: counts.countriesInScope ? counts.countriesInScope.length : 0,
      description: counts.countriesInScope
        ? counts.countriesInScope.join(", ")
        : "",
    },
    {
      title: "Asthma Sources",
      value: counts.asthmaSources ?? 0,
      description: "Across all channels",
    },
    {
      title: "Total Asthma Conversations",
      value: counts.totalAsthmaConversations ?? 0,
      description: "Mentions across all platforms",
    },
    {
      title: "Asthma Drug Mentions",
      value: counts.asthmaDrugMentions ?? 0,
      description: "Across all drugs",
    },
    {
      title: "Biologics Drug Mentions",
      value: counts.biologicsDrugMentions ?? 0,
      description: "Mentions for biologic treatments",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">SML Intro Analysis 1 - Key Metrics</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
          {metricCardsConfig.map((card, index) => (
            <MetricCard
              key={index}
              title={card.title}
              value={card.value}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SMLIntroAnalysis1;
