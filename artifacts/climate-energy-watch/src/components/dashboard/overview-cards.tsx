import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUp, ArrowDown } from "lucide-react";
import type { ClimateEnergyOverview } from "@workspace/api-client-react";

export const CHART_COLORS = {
  blue: "#0079F2",
  purple: "#795EFF",
  green: "#009118",
  red: "#A60808",
  pink: "#ec4899",
};

export function OverviewCards({ loading, data }: { loading: boolean; data?: ClimateEnergyOverview }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-8 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!data?.metrics) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
      {data.metrics.map((metric) => {
        const isPositive = metric.trend === "up";
        const isNegative = metric.trend === "down";
        
        let valueColor = CHART_COLORS.blue;
        if (metric.status === "severe") valueColor = CHART_COLORS.red;
        if (metric.status === "improving") valueColor = CHART_COLORS.green;
        
        return (
          <Card key={metric.id}>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <div className="flex items-end justify-between mt-1">
                <p className="text-2xl font-bold" style={{ color: valueColor }}>
                  {metric.displayValue}
                </p>
                <span className="text-sm font-medium text-muted-foreground mb-1">{metric.unit}</span>
              </div>
              <div className="flex items-center justify-between gap-1 mt-2">
                <div className="flex items-center gap-1" style={{ fontSize: "12px" }}>
                  {isPositive && <ArrowUp className="w-3 h-3 text-red-600" />}
                  {isNegative && <ArrowDown className="w-3 h-3 text-green-600" />}
                  <span className={isPositive ? "text-red-600" : isNegative ? "text-green-600" : "text-muted-foreground"}>
                    {metric.change > 0 ? "+" : ""}{metric.change}
                  </span>
                  <span className="text-muted-foreground ml-1">{metric.detail}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
