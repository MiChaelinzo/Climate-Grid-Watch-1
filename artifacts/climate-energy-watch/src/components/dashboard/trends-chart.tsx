import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, ComposedChart } from "recharts";
import { CSVLink } from "react-csv";
import { Download } from "lucide-react";
import { format } from "date-fns";
import type { ClimateEnergyTrendPoint } from "@workspace/api-client-react";

const CHART_COLORS = {
  blue: "hsl(var(--chart-1))",
  purple: "hsl(var(--chart-2))",
  green: "hsl(var(--chart-3))",
  red: "hsl(var(--chart-4))",
  pink: "hsl(var(--chart-5))",
};

function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatDate(dateStr: string, fmt = "MMM d"): string {
  try {
    return format(parseLocalDate(dateStr), fmt);
  } catch (e) {
    return dateStr;
  }
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "6px",
        padding: "10px 14px",
        border: "1px solid #e0e0e0",
        color: "#1a1a1a",
        fontSize: "13px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
      }}
    >
      <div style={{ marginBottom: "6px", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px" }}>
        {formatDate(label, "MMM d, yyyy")}
      </div>
      {payload.map((entry: any, index: number) => (
        <div key={index} style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "3px" }}>
          {entry.color && entry.color !== "#ffffff" && (
            <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "2px", backgroundColor: entry.color, flexShrink: 0 }} />
          )}
          <span style={{ color: "#555" }}>{entry.name}</span>
          <span style={{ marginLeft: "auto", fontWeight: 600, color: "#111" }}>
            {typeof entry.value === "number" ? entry.value.toLocaleString() : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function CustomLegend({ payload }: any) {
  if (!payload || payload.length === 0) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 16px", fontSize: "13px", marginTop: "12px" }}>
      {payload.map((entry: any, index: number) => (
        <div key={index} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "2px", backgroundColor: entry.color, flexShrink: 0 }} />
          <span className="font-medium text-muted-foreground">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export function TrendsChart({ loading, data, isDark }: { loading: boolean; data?: ClimateEnergyTrendPoint[]; isDark: boolean }) {
  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "#e5e5e5";
  const tickColor = isDark ? "#98999C" : "#71717a";

  return (
    <Card className="shadow-sm border-border">
      <CardHeader className="px-5 pt-5 pb-3 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base font-semibold tracking-tight">System Stress & Demand Trends</CardTitle>
        {!loading && data && data.length > 0 && (
          <CSVLink
            data={data}
            filename="system-trends.csv"
            className="print:hidden flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors hover:opacity-80"
            style={{ backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "#F0F1F2", color: isDark ? "#c8c9cc" : "#4b5563" }}
            aria-label="Export chart data as CSV"
          >
            <Download className="w-3.5 h-3.5" />
          </CSVLink>
        )}
      </CardHeader>
      <CardContent className="px-5 pb-5">
        {loading ? (
          <Skeleton className="w-full h-[300px]" />
        ) : data && data.length > 0 ? (
          <ResponsiveContainer width="100%" height={320} debounce={0}>
            <ComposedChart data={data} margin={{ top: 10, right: 18, left: 12, bottom: 8 }}>
              <defs>
                <linearGradient id="gradientDemand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.blue} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={CHART_COLORS.blue} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="date" tickFormatter={(d) => formatDate(d)} tick={{ fontSize: 11, fill: tickColor, fontWeight: 500 }} stroke={tickColor} tickLine={false} axisLine={false} tickMargin={12} minTickGap={18} interval="preserveStartEnd" />
              <YAxis yAxisId="left" domain={[0, 600]} ticks={[0, 150, 300, 450, 600]} tickFormatter={(v) => `${v} GW`} tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} tickLine={false} axisLine={false} width={58} allowDecimals={false} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 120]} ticks={[0, 30, 60, 90, 120]} tickFormatter={(v) => `${v}`} tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} tickLine={false} axisLine={false} width={34} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} isAnimationActive={false} cursor={{ stroke: tickColor, strokeDasharray: '3 3' }} />
              <Legend content={<CustomLegend />} />
              <Area yAxisId="left" type="monotone" dataKey="demandGw" name="Demand (GW)" fill="url(#gradientDemand)" stroke={CHART_COLORS.blue} strokeWidth={2} isAnimationActive={false} />
              <Line yAxisId="right" type="monotone" dataKey="heatIndex" name="Heat Index" stroke={CHART_COLORS.red} strokeWidth={2} dot={false} activeDot={{ r: 5, fill: CHART_COLORS.red, stroke: '#ffffff', strokeWidth: 2 }} isAnimationActive={false} />
              <Line yAxisId="right" type="monotone" dataKey="aqi" name="AQI" stroke={CHART_COLORS.purple} strokeWidth={2} dot={false} strokeDasharray="4 4" activeDot={{ r: 5, fill: CHART_COLORS.purple, stroke: '#ffffff', strokeWidth: 2 }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-[300px] flex items-center justify-center text-muted-foreground bg-muted/20 rounded-md">
            No data available
          </div>
        )}
      </CardContent>
    </Card>
  );
}
