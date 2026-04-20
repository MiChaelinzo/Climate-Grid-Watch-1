import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUp, ArrowDown, Activity, AlertTriangle, Wind, Zap } from "lucide-react";
import type { ClimateEnergyOverview } from "@workspace/api-client-react";

export const CHART_COLORS = {
  blue: "hsl(var(--chart-1))",
  purple: "hsl(var(--chart-2))",
  green: "hsl(var(--chart-3))",
  red: "hsl(var(--chart-4))",
  pink: "hsl(var(--chart-5))",
};

function getIconForMetric(label: string) {
  const l = label.toLowerCase();
  if (l.includes("demand") || l.includes("grid")) return Zap;
  if (l.includes("weather") || l.includes("temperature")) return AlertTriangle;
  if (l.includes("air") || l.includes("aqi")) return Wind;
  return Activity;
}

export function OverviewCards({ loading, data }: { loading: boolean; data?: ClimateEnergyOverview }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="shadow-sm border-border">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
              <Skeleton className="h-9 w-32 mb-3" />
              <Skeleton className="h-3 w-48" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!data?.metrics) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
      {data.metrics.map((metric) => {
        const isPositive = metric.trend === "up";
        const isNegative = metric.trend === "down";
        
        let valueColor = CHART_COLORS.blue;
        if (metric.status === "severe") valueColor = CHART_COLORS.red;
        if (metric.status === "improving") valueColor = CHART_COLORS.green;
        if (metric.status === "elevated") valueColor = "hsl(var(--chart-2))";
        
        const Icon = getIconForMetric(metric.label);
        const showUnit = !metric.displayValue.includes(metric.unit) && !(metric.unit === "%" && metric.displayValue.includes("%"));

        return (
          <Card key={metric.id} className="shadow-sm border-border relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 pointer-events-none" />
            <CardContent className="p-5 relative z-10">
              <div className="flex justify-between items-start mb-1">
                <p className="text-[13px] font-semibold text-muted-foreground uppercase tracking-wider">{metric.label}</p>
                <div className="p-2 rounded-md bg-muted/40 text-muted-foreground shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              
              <div className="flex items-end gap-1.5 mt-2 min-w-0">
                <p className="text-[30px] font-bold tracking-tight leading-none whitespace-nowrap" style={{ color: valueColor }}>
                  {metric.displayValue}
                </p>
                {showUnit && <span className="text-sm font-medium text-muted-foreground mb-1">{metric.unit}</span>}
              </div>
              
              <div className="flex items-start gap-1.5 mt-4 pt-4 border-t border-border/40">
                <div className={`flex items-center gap-0.5 font-semibold text-[13px] px-1.5 py-0.5 rounded ${isPositive ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : isNegative ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-muted text-muted-foreground"}`}>
                  {isPositive && <ArrowUp className="w-3 h-3" />}
                  {isNegative && <ArrowDown className="w-3 h-3" />}
                  <span>{metric.change > 0 ? "+" : ""}{metric.change}</span>
                </div>
                <span className="text-[12px] text-muted-foreground font-medium leading-snug">{metric.detail}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
