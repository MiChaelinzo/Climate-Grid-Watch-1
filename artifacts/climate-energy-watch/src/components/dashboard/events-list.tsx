import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import type { ClimateEnergyEvent } from "@workspace/api-client-react";
import { ScrollArea } from "@/components/ui/scroll-area";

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
    <Card className="h-full flex flex-col">
      <CardHeader className="px-4 pt-4 pb-2">
        <CardTitle className="text-base">Notable Stress Events</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        {loading ? (
          <div className="p-4 space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : data && data.length > 0 ? (
          <ScrollArea className="h-[300px] px-4">
            <div className="space-y-4 pb-4">
              {data.map((event) => {
                const isCritical = event.severity === "critical";
                const isWarning = event.severity === "warning";
                
                let badgeClass = "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
                if (isCritical) badgeClass = "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
                if (isWarning) badgeClass = "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";

                return (
                  <div key={event.id} className="border-b border-border pb-3 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="font-semibold text-sm">{event.title}</span>
                      <Badge variant="outline" className={`text-[10px] uppercase font-bold border-0 ${badgeClass}`}>
                        {event.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{event.description}</p>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="font-medium text-foreground">{event.region}</span>
                      <span>{formatDate(event.date)}</span>
                      {event.attributedLoadGw > 0 && <span>{event.attributedLoadGw} GW load</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        ) : (
          <div className="p-4 text-center text-muted-foreground text-sm">
            No events reported.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
