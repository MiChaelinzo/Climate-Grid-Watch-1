import { useState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetClimateEnergyOverview,
  useGetClimateEnergyTrends,
  useGetClimateEnergyRegions,
  useGetClimateEnergyEvents,
  useGetClimateEnergyForecast,
  useGetClimateEnergyActions,
  getGetClimateEnergyOverviewQueryKey,
  getGetClimateEnergyTrendsQueryKey,
  getGetClimateEnergyRegionsQueryKey,
  getGetClimateEnergyEventsQueryKey,
  getGetClimateEnergyForecastQueryKey,
  getGetClimateEnergyActionsQueryKey
} from "@workspace/api-client-react";
import { Sun, Moon, Printer, RefreshCw, ChevronDown, Check } from "lucide-react";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { TrendsChart } from "@/components/dashboard/trends-chart";
import { RegionsTable } from "@/components/dashboard/regions-table";
import { EventsList } from "@/components/dashboard/events-list";
import { ForecastChart } from "@/components/dashboard/forecast-chart";
import { ActionsList } from "@/components/dashboard/actions-list";

const INTERVAL_OPTIONS = [
  { label: "Every 5 min", ms: 5 * 60 * 1000 },
  { label: "Every 15 min", ms: 15 * 60 * 1000 },
  { label: "Every 1 hour", ms: 60 * 60 * 1000 },
  { label: "Every 24 hours", ms: 24 * 60 * 60 * 1000 },
];

const DATA_SOURCES = ["App DB", "NOAA", "EIA", "EPA"];

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [isDark, setIsDark] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [selectedIntervalMs, setSelectedIntervalMs] = useState(INTERVAL_OPTIONS[0].ms);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const overviewQuery = useGetClimateEnergyOverview();
  const trendsQuery = useGetClimateEnergyTrends();
  const regionsQuery = useGetClimateEnergyRegions();
  const eventsQuery = useGetClimateEnergyEvents();
  const forecastQuery = useGetClimateEnergyForecast();
  const actionsQuery = useGetClimateEnergyActions();

  const loading =
    overviewQuery.isLoading ||
    overviewQuery.isFetching ||
    trendsQuery.isLoading ||
    trendsQuery.isFetching ||
    regionsQuery.isLoading ||
    regionsQuery.isFetching ||
    eventsQuery.isLoading ||
    eventsQuery.isFetching ||
    forecastQuery.isLoading ||
    forecastQuery.isFetching ||
    actionsQuery.isLoading ||
    actionsQuery.isFetching;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (autoRefresh) {
      interval = setInterval(() => {
        handleRefresh();
      }, selectedIntervalMs);
    }
    return () => clearInterval(interval);
  }, [autoRefresh, selectedIntervalMs]);

  useEffect(() => {
    if (loading) {
      setIsSpinning(true);
    } else {
      const t = setTimeout(() => setIsSpinning(false), 600);
      return () => clearTimeout(t);
    }
  }, [loading]);

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: getGetClimateEnergyOverviewQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetClimateEnergyTrendsQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetClimateEnergyRegionsQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetClimateEnergyEventsQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetClimateEnergyForecastQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetClimateEnergyActionsQueryKey() });
  };

  const lastRefreshed = overviewQuery.dataUpdatedAt
    ? (() => {
        const d = new Date(overviewQuery.dataUpdatedAt);
        const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase();
        const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        return `${time} on ${date}`;
      })()
    : null;

  return (
    <div className="min-h-screen bg-background px-3 py-4 sm:px-5 lg:px-6 lg:pt-8 lg:pb-8">
      <div className="max-w-[1400px] mx-auto space-y-5 sm:space-y-6">
        
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="pt-2">
            <h1 className="font-bold text-[28px] sm:text-[32px] tracking-tight leading-tight">Climate & Energy Watch</h1>
            <p className="text-muted-foreground mt-1.5 text-[14px]">National climate-energy risk and grid operations console</p>
            
            {DATA_SOURCES.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[12px] text-muted-foreground shrink-0">Data Sources:</span>
                {DATA_SOURCES.map((source) => (
                  <span
                    key={source}
                    className="text-[12px] font-bold rounded px-2 py-0.5 truncate print:!bg-[rgb(229,231,235)] print:!text-[rgb(75,85,99)]"
                    title={source}
                    style={{
                      maxWidth: "20ch",
                      backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgb(229, 231, 235)",
                      color: isDark ? "#c8c9cc" : "rgb(75, 85, 99)",
                    }}
                  >
                    {source}
                  </span>
                ))}
              </div>
            )}
            
            {lastRefreshed && <p className="text-[12px] text-muted-foreground mt-3">Last refresh: {lastRefreshed}</p>}
          </div>
          <div className="flex items-center gap-2 sm:gap-3 pt-2 print:hidden">
            <div className="relative" ref={dropdownRef}>
              <div
                className="flex items-center rounded-[6px] overflow-hidden h-[26px] text-[12px]"
                style={{
                  backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "#F0F1F2",
                  color: isDark ? "#c8c9cc" : "#4b5563",
                }}
              >
                <button
                  onClick={handleRefresh}
                  disabled={loading}
                  className="flex items-center gap-1 px-2 h-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSpinning ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <div className="w-px h-4 shrink-0" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)" }} />
                <button
                  onClick={() => setDropdownOpen((o) => !o)}
                  className="flex items-center justify-center px-1.5 h-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded shadow-lg z-50 py-1">
                  <div className="px-3 py-2 flex items-center gap-2 border-b border-border">
                    <input
                      type="checkbox"
                      id="auto-refresh"
                      checked={autoRefresh}
                      onChange={(e) => setAutoRefresh(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="auto-refresh" className="text-sm font-medium">Auto-refresh</label>
                  </div>
                  <div className="py-1">
                    {INTERVAL_OPTIONS.map((opt) => (
                      <button
                        key={opt.ms}
                        className="w-full text-left px-3 py-1.5 text-sm hover:bg-muted flex items-center justify-between"
                        onClick={() => {
                          setSelectedIntervalMs(opt.ms);
                          setAutoRefresh(true);
                          setDropdownOpen(false);
                        }}
                      >
                        {opt.label}
                        {selectedIntervalMs === opt.ms && <Check className="w-4 h-4 text-primary" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => window.print()}
              disabled={loading}
              className="flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors disabled:opacity-50"
              style={{
                backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "#F0F1F2",
                color: isDark ? "#c8c9cc" : "#4b5563",
              }}
              aria-label="Export as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsDark((d) => !d)}
              className="flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors"
              style={{
                backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "#F0F1F2",
                color: isDark ? "#c8c9cc" : "#4b5563",
              }}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Narrative */}
        {overviewQuery.data && (
          <div className="p-4 rounded-lg border-l-4 border-l-primary bg-card shadow-sm">
            <p className="text-[15px] font-medium leading-relaxed">{overviewQuery.data.riskNarrative}</p>
          </div>
        )}

        {/* KPIs */}
        <OverviewCards loading={loading} data={overviewQuery.data} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 items-start">
          <div className="xl:col-span-2 space-y-4 min-w-0">
            <ForecastChart loading={loading} data={forecastQuery.data} isDark={isDark} />
            <TrendsChart loading={loading} data={trendsQuery.data} isDark={isDark} />
          </div>
          <div className="xl:col-span-1 space-y-4 min-w-0">
            <ActionsList loading={loading} data={actionsQuery.data} />
            <EventsList loading={loading} data={eventsQuery.data} />
          </div>
        </div>

        <RegionsTable loading={loading} data={regionsQuery.data} />

      </div>
    </div>
  );
}
