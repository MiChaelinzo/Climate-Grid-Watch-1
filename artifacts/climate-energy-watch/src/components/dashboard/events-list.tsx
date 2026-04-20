import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import type { ClimateEnergyEvent } from "@workspace/api-client-react";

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

export function EventsList({ loading, data }: { loading: boolean; data?: ClimateEnergyEvent[] }) {
  return (
    <Card className="h-full flex flex-col shadow-sm border-border">
      <CardHeader className="px-5 pt-5 pb-3">
        <CardTitle className="text-base font-semibold tracking-tight">Notable Stress Events</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        {loading ? (
          <div className="p-5 space-y-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : data && data.length > 0 ? (
          <div className="px-5 max-h-none xl:max-h-[420px] xl:overflow-y-auto">
            <div className="space-y-4 pb-5">
              {data.map((event) => {
                const isCritical = event.severity === "critical";
                const isWarning = event.severity === "warning";
                
                let badgeClass = "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-800";
                if (isCritical) badgeClass = "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800";
                if (isWarning) badgeClass = "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800";

                return (
                  <div key={event.id} className="pb-4 border-b border-border/50 last:border-0 last:pb-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-1.5">
                      <span className="font-semibold text-sm leading-tight">{event.title}</span>
                      <Badge variant="outline" className={`w-fit text-[10px] uppercase font-bold px-2 py-0.5 shrink-0 whitespace-nowrap ${badgeClass}`}>
                        {event.severity}
                      </Badge>
                    </div>
                    <p className="text-[12.5px] text-muted-foreground leading-snug mb-2">{event.description}</p>
                    <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground bg-muted/30 px-2 py-1 rounded inline-flex">
                      <span className="text-foreground/80">{event.region}</span>
                      <span className="opacity-50">&bull;</span>
                      <span>{formatDate(event.date)}</span>
                      {event.attributedLoadGw > 0 && (
                        <>
                          <span className="opacity-50">&bull;</span>
                          <span className="text-destructive">{event.attributedLoadGw} GW load</span>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="p-5 text-center text-muted-foreground text-sm bg-muted/20 mx-5 rounded-md">
            No events reported.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
