import { useState, useEffect } from "react";
import { Activity, TrendingUp } from "lucide-react";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { useAppSelector } from "@/store/hooks";
import { API_BASE } from "@/config/api";
import TopThemes from "@/components/TopThemes";

const SENTIMENT_COLORS = {
  Positive: "hsl(var(--positive))",
  Negative: "hsl(var(--negative))",
  Neutral: "hsl(var(--neutral))",
};

const SMLIntroAnalysis2 = () => {
  const counts = useAppSelector((s) => s.sampleCounts || {});
  const [sentimentPieData, setSentimentPieData] = useState({
    Positive: { count: 0, percentage: 0 },
    Negative: { count: 0, percentage: 0 },
    Neutral: { count: 0, percentage: 0 },
  });

  useEffect(() => {
    fetch(`${API_BASE}/api/sentiment-pie-data`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === "object") setSentimentPieData(data);
      });
  }, []);

  const pieChartCount = (counts.asthmaDrugMentions ?? 0).toLocaleString();

  return (
    <div className="space-y-8">
      {/* Sentiment Pie Chart and Top Themes side by side */}
      <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <h3 className="text-lg font-semibold mb-2">
            Sentiment Distribution
          </h3>

          <div className="bg-card border rounded-md p-4">
            <ChartContainer
              config={{
                Positive: { label: "Positive", color: "#22c55e" },
                Negative: { label: "Negative", color: "#ef4444" },
                Neutral: { label: "Neutral", color: "#eab308" },
              }}
            >
              {/* Use relative wrapper so we can overlay center text on the donut */}
              <div className="relative w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={Object.entries(sentimentPieData).map(
                        ([key, val]) => ({
                          name: key,
                          value: val.count,
                          fill: SENTIMENT_COLORS[key],
                        })
                      )}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={120}
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {Object.entries(sentimentPieData).map(([key, val]) => (
                        <Cell
                          key={key}
                          fill={SENTIMENT_COLORS[key]}
                          style={{ cursor: "pointer" }}
                        />
                      ))}
                    </Pie>
                    <ChartTooltipContent />
                  </PieChart>
                </ResponsiveContainer>

                {/* Center text overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  {/* total count */}
                  <div className="text-2xl font-extrabold leading-tight text-foreground">
                    {pieChartCount}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Drug Mentions
                  </div>
                </div>
              </div>
            </ChartContainer>

            {/* Short description and legend under the chart */}
            <div className="mt-4">
              <p className="text-sm text-muted-foreground mb-3">
                Sentiment distribution shows the breakdown of conversation
                sentiment across the dataset. The donut visual highlights the
                relative proportion of Positive, Negative and Neutral
                mentions. Use the legend below for exact counts and
                percentages.
              </p>

              <div className="flex flex-col gap-2">
                {Object.entries(sentimentPieData).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-3">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{
                        background:
                          SENTIMENT_COLORS[
                            key as keyof typeof SENTIMENT_COLORS
                          ],
                      }}
                    />
                    <div className="flex-1 text-sm">
                      <div className="font-medium text-foreground">{key}</div>
                      <div className="text-muted-foreground text-xs">
                        {val.count.toLocaleString()} mentions •{" "}
                        {val.percentage}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-lg mb-2">
            <h3 className="text-lg font-semibold ">
              Top Themes / Reasons / Trending Topics
            </h3>
          </div>

          <TopThemes />
        </div>
      </div>
    </div>
  );
};

export default SMLIntroAnalysis2;
