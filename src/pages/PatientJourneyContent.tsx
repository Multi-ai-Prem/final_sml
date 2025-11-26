import { useState, useEffect } from "react";
import { Activity, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import MetricCard from "@/components/MetricCard";
import DataTable from "@/components/DataTable";
import ChartView from "@/components/ChartView";
import ViewToggle from "@/components/ViewToggle";
import InsightsSidebar from "@/components/InsightsSidebar";
import { API_BASE } from "@/config/api";
import { useAppSelector } from "@/store/hooks";
import { useLocation } from "react-router-dom";
import PatientSubNav from "@/components/PatientSubNav";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PatientJourneyContent = () => {
  const [view, setView] = useState<"table" | "chart">("table");
  const [filteredJourney, setFilteredJourney] = useState<any[]>([]);
  const [rawJourney, setRawJourney] = useState<any[]>([]);
  const sampleCounts = useAppSelector((s) => s.sampleCounts);
  const location = useLocation();

  const sampleAsthmaMentions =
    sampleCounts?.asthmaDrugMentions ||
    sampleCounts?.totalAsthmaConversations ||
    0;

  const activeSub = location.pathname.includes("drugstakeholder")
    ? "drug"
    : location.pathname.includes("asthematype")
    ? "asthma"
    : null;

  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [patientRemarks, setPatientRemarks] = useState<Record<
    string,
    any
  > | null>(null);
  const [remarksLoading, setRemarksLoading] = useState(false);

  const [backendResults, setBackendResults] = useState<any[] | null>(null);
  const [backendLoading, setBackendLoading] = useState(false);
  const [backendError, setBackendError] = useState<string | null>(null);
  const [backendHeading, setBackendHeading] = useState<string | null>(null);

  const [selectedCountry, setSelectedCountry] = useState<string>("All");
  const [selectedStakeholder, setSelectedStakeholder] = useState<string>("All");

  const handlePromptSubmit = async (prompt: string) => {
    toast.success("Analyzing patient journey...", {
      description: `"${prompt}"`,
    });
    setBackendError(null);
    setBackendLoading(true);
    setBackendResults(null);

    try {
      const res = await fetch(`${API_BASE}/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        const msg = err.error || err.message || `HTTP ${res.status}`;
        setBackendError(msg);
        toast.error("Backend error: " + msg);
        setBackendLoading(false);
        return;
      }

      const body = await res.json();
      const results = body.results || [];
      const heading = body.heading || "Backend Results";
      setBackendResults(results);
      setBackendHeading(heading);
      if (results.length === 0) {
        toast.info("No matching data returned from backend.");
      } else {
        toast.success("Backend returned results.");
      }
    } catch (e: any) {
      setBackendError(e?.message || String(e));
      toast.error("Request failed: " + (e?.message || String(e)));
    } finally {
      setBackendLoading(false);
    }
  };

  useEffect(() => {
    const fetchJourney = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/patient-journey`);
        if (!res.ok) {
          setRawJourney([]);
          setFilteredJourney([]);
          return;
        }
        const body = await res.json();
        const journeyData = Array.isArray(body) ? body : [];
        setRawJourney(journeyData);
        setFilteredJourney(journeyData);
      } catch {
        setRawJourney([]);
        setFilteredJourney([]);
      }
    };
    fetchJourney();

    const fetchRemarks = async () => {
      setRemarksLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/patient-journey-remarks`);
        if (!res.ok) {
          setPatientRemarks(null);
          setRemarksLoading(false);
          return;
        }
        const body = await res.json();
        setPatientRemarks(body || {});
      } catch (e) {
        setPatientRemarks(null);
      } finally {
        setRemarksLoading(false);
      }
    };
    fetchRemarks();
  }, []);

  useEffect(() => {
    let filtered = [...rawJourney];
    if (selectedCountry !== "All") {
      filtered = filtered.filter((row) => row.country === selectedCountry);
    }
    if (selectedStakeholder !== "All") {
      filtered = filtered.filter((row) => row.stakeholder === selectedStakeholder);
    }
    setFilteredJourney(filtered);
  }, [selectedCountry, selectedStakeholder, rawJourney.length]);

  return (
    <>
      {/* Patient Journey sub-navigation */}
      <PatientSubNav activeSub={activeSub as any} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
        <div className="max-w-md">
          <MetricCard
            title="Total Asthma Drug Mentions"
            value={sampleAsthmaMentions}
            icon={Activity}
            description="Patient journey analysis"
          />
        </div>

        <div className="bg-card p-6 rounded-2xl border-2">
          <div className="container mx-auto px-2 flex justify-start mb-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm text-muted-foreground">
                  Country
                </label>
                <Select
                  value={selectedCountry}
                  onValueChange={(val) => setSelectedCountry(val)}
                >
                  <SelectTrigger className="w-56">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    {["All", "Country1", "Country2", "Country3"].map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-muted-foreground">
                  Stakeholder
                </label>
                <Select
                  value={selectedStakeholder}
                  onValueChange={(val) => setSelectedStakeholder(val)}
                >
                  <SelectTrigger className="w-56">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    {["All", "Stakeholder1", "Stakeholder2", "Stakeholder3"].map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">
              Patient Journey Stages
            </h3>
            <ViewToggle view={view} onViewChange={setView} />
          </div>

          {view === "table" ? (
            backendLoading ? (
              <div className="p-6">Loading results from backend...</div>
            ) : backendResults ? (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold text-foreground">
                    {backendHeading}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setBackendResults(null);
                        setBackendHeading(null);
                      }}
                    >
                      Clear
                    </Button>
                  </div>
                </div>
                <DataTable
                  data={backendResults}
                  columns={["drug_name", "mentions", "sentiment"]}
                  sentimentColumns
                />
              </div>
            ) : selectedStage ? (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold text-foreground">
                    {selectedStage}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedStage(null)}
                    className="flex items-center gap-1"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </Button>
                </div>

                <DataTable
                  data={(() => {
                    const remarks = patientRemarks
                      ? patientRemarks[selectedStage as string]
                      : null;
                    if (!remarks) return [];
                    const rows: any[] = [];
                    for (let i = 0; i < 5; i++) {
                      rows.push({
                        sentiment: {
                          Positive: remarks.Positive?.[i] || "",
                          Negative: remarks.Negative?.[i] || "",
                          Neutral: remarks.Neutral?.[i] || "",
                        },
                      });
                    }
                    return rows;
                  })()}
                  columns={["sentiment"]}
                  sentimentColumns
                />
              </div>
            ) : (
              <DataTable
                data={filteredJourney.map((item) => ({
                  ...item,
                  sentiment: {
                    Positive: item.Positive,
                    Negative: item.Negative,
                    Neutral: item.Neutral,
                  },
                }))}
                columns={["stage", "sentiment"]}
                sentimentColumns
                onRowClick={(row) => setSelectedStage(row.stage)}
              />
            )
          ) : (
            <ChartView data={filteredJourney} type="bar" />
          )}
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="sticky top-24">
          <h3 className="text-xl font-semibold mb-4 text-foreground">
            Key Insights
          </h3>
          <InsightsSidebar />
        </div>
      </div>
    </div>
    </>
  );
};

export default PatientJourneyContent;
