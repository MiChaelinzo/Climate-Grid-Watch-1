import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import type { ClimateEnergyAction } from "@workspace/api-client-react";
import { AlertCircle, Clock, Eye } from "lucide-react";

export function ActionsList({ loading, data }: { loading: boolean; data?: ClimateEnergyAction[] }) {
  return (
    <Card className="h-full flex flex-col shadow-sm border-border">
      <CardHeader className="px-5 pt-5 pb-3">
        <CardTitle className="text-base font-semibold tracking-tight">Recommended Actions</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        {loading ? (
          <div className="p-5 space-y-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            ))}
          </div>
        ) : data && data.length > 0 ? (
          <div className="px-5 max-h-none xl:max-h-[420px] xl:overflow-y-auto">
            <div className="space-y-4 pb-5">
              {data.map((action) => {
                const isImmediate = action.priority === "immediate";
                const isNext24 = action.priority === "next-24h";
                
                let badgeClass = "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300";
                let Icon = Eye;
                
                if (isImmediate) {
                  badgeClass = "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800";
                  Icon = AlertCircle;
                } else if (isNext24) {
                  badgeClass = "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800";
                  Icon = Clock;
                }

                return (
                  <div key={action.id} className="p-3.5 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-2">
                      <div className="flex min-w-0 flex-col">
                        <span className="font-semibold text-sm leading-tight text-foreground">{action.action}</span>
                        <span className="text-[11px] font-medium text-muted-foreground mt-0.5">{action.region} &bull; {action.owner}</span>
                      </div>
                      <Badge variant="outline" className={`w-fit text-[10px] uppercase font-bold px-2 py-0.5 flex items-center gap-1 shrink-0 whitespace-nowrap ${badgeClass}`}>
                        <Icon className="w-3 h-3" />
                        {action.priority.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div className="space-y-1.5 mt-2">
                      <p className="text-[12px] text-muted-foreground leading-relaxed"><span className="font-medium text-foreground/80">Rationale:</span> {action.rationale}</p>
                      <p className="text-[12px] text-muted-foreground leading-relaxed"><span className="font-medium text-foreground/80">Impact:</span> {action.expectedImpact}</p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between gap-3 text-[11px]">
                      <span className="text-muted-foreground">Confidence</span>
                      <div className="flex items-center gap-1.5">
                        <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full" 
                            style={{ width: `${action.confidence}%`, backgroundColor: action.confidence > 80 ? 'hsl(var(--chart-3))' : 'hsl(var(--chart-1))' }}
                          />
                        </div>
                        <span className="font-medium">{action.confidence}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="p-5 text-center text-muted-foreground text-sm bg-muted/20 mx-5 rounded-md">
            No recommended actions at this time.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
