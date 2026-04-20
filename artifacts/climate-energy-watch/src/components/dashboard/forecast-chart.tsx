import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CSVLink } from "react-csv";
import { Download } from "lucide-react";
import { format } from "date-fns";
import type { ClimateEnergyForecastPoint } from "@workspace/api-client-react";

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
        {formatDate(label, "EEEE, MMM d")}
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

export function ForecastChart({ loading, data, isDark }: { loading: boolean; data?: ClimateEnergyForecastPoint[]; isDark: boolean }) {
  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "#e5e5e5";
  const tickColor = isDark ? "#98999C" : "#71717a";

  return (
    <Card className="shadow-sm border-border">
      <CardHeader className="px-5 pt-5 pb-3 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base font-semibold tracking-tight">7-Day Risk & Demand Forecast</CardTitle>
        {!loading && data && data.length > 0 && (
          <CSVLink
            data={data}
            filename="7-day-forecast.csv"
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
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="date" tickFormatter={(d) => formatDate(d, "MMM d")} tick={{ fontSize: 11, fill: tickColor, fontWeight: 500 }} stroke={tickColor} tickLine={false} axisLine={false} tickMargin={12} minTickGap={14} interval="preserveStartEnd" />
              <YAxis yAxisId="left" domain={[400, 560]} ticks={[400, 450, 500, 550]} tickFormatter={(v) => `${v} GW`} tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} tickLine={false} axisLine={false} width={58} allowDecimals={false} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} tickLine={false} axisLine={false} width={42} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} isAnimationActive={false} cursor={{ fill: 'rgba(0,0,0,0.05)', stroke: 'none' }} />
              <Legend content={<CustomLegend />} />
              <Bar yAxisId="left" dataKey="demandGw" name="Demand (GW)" fill={CHART_COLORS.blue} fillOpacity={0.85} activeBar={{ fillOpacity: 1 }} isAnimationActive={false} radius={[4, 4, 0, 0]} maxBarSize={50} />
              <Line yAxisId="right" type="monotone" dataKey="riskScore" name="Risk Score" stroke={CHART_COLORS.red} strokeWidth={3} dot={{ r: 4, fill: CHART_COLORS.red, strokeWidth: 2, stroke: isDark ? '#111' : '#fff' }} activeDot={{ r: 6, fill: CHART_COLORS.red, stroke: '#ffffff', strokeWidth: 2 }} isAnimationActive={false} />
              <Line yAxisId="right" type="monotone" dataKey="renewableShare" name="Renewable %" stroke={CHART_COLORS.green} strokeWidth={2} dot={false} strokeDasharray="5 5" activeDot={{ r: 5, fill: CHART_COLORS.green, stroke: '#ffffff', strokeWidth: 2 }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-[300px] flex items-center justify-center text-muted-foreground bg-muted/20 rounded-md">
            No forecast data available
          </div>
        )}
      </CardContent>
    </Card>
  );
}
