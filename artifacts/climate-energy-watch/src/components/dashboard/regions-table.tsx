import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { ClimateEnergyRegion } from "@workspace/api-client-react";
import { Search } from "lucide-react";

export function RegionsTable({ loading, data }: { loading: boolean; data?: ClimateEnergyRegion[] }) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns: ColumnDef<ClimateEnergyRegion>[] = [
    { 
      accessorKey: "name", 
      header: "Region",
      cell: ({ row }) => <span className="font-semibold text-foreground/90">{row.original.name}</span>
    },
    {
      accessorKey: "weatherRisk",
      header: "Weather Risk",
      cell: ({ row }) => {
        const val = row.original.weatherRisk;
        const isHigh = val > 75;
        const isMed = val > 50;
        return (
          <div className="flex items-center gap-2">
            <span className={`font-medium ${isHigh ? "text-red-600 dark:text-red-400" : isMed ? "text-amber-600 dark:text-amber-400" : ""}`}>{val.toFixed(1)}</span>
            <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden hidden sm:block">
              <div className={`h-full rounded-full ${isHigh ? "bg-red-500" : isMed ? "bg-amber-500" : "bg-primary/50"}`} style={{ width: `${Math.min(100, val)}%` }} />
            </div>
          </div>
        );
      }
    },
    {
      accessorKey: "gridStress",
      header: "Grid Stress",
      cell: ({ row }) => {
        const val = row.original.gridStress;
        const isHigh = val > 80;
        const isMed = val > 60;
        return (
          <div className="flex items-center gap-2">
            <span className={`font-medium ${isHigh ? "text-red-600 dark:text-red-400" : isMed ? "text-amber-600 dark:text-amber-400" : ""}`}>{val.toFixed(1)}</span>
            <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden hidden sm:block">
              <div className={`h-full rounded-full ${isHigh ? "bg-red-500" : isMed ? "bg-amber-500" : "bg-primary/50"}`} style={{ width: `${Math.min(100, val)}%` }} />
            </div>
          </div>
        );
      }
    },
    {
      accessorKey: "reserveMargin",
      header: "Reserve Margin",
      cell: ({ row }) => {
        const val = row.original.reserveMargin;
        const isLow = val < 10;
        return <span className={isLow ? "text-red-600 dark:text-red-400 font-medium" : ""}>{val.toFixed(1)}%</span>;
      }
    },
    {
      accessorKey: "renewableShare",
      header: "Renewable %",
      cell: ({ row }) => <span className="text-muted-foreground">{row.original.renewableShare.toFixed(1)}%</span>
    },
    {
      accessorKey: "aqi",
      header: "AQI",
      cell: ({ row }) => {
        const val = row.original.aqi;
        const color = val > 150 ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800" : 
                      val > 100 ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-200 dark:border-orange-800" : 
                      val > 50 ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800" : 
                      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200 dark:border-green-800";
        return <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${color}`}>{val}</span>;
      }
    },
    { accessorKey: "primaryDriver", header: "Primary Driver", cell: ({ row }) => <span className="text-[13px] text-muted-foreground bg-muted/30 px-2 py-0.5 rounded">{row.original.primaryDriver}</span> },
    { accessorKey: "recommendation", header: "Recommendation", cell: ({ row }) => <span className="text-[13px] font-medium text-foreground/80">{row.original.recommendation}</span> },
  ];

  const table = useReactTable({
    data: data || [],
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <Card className="shadow-sm border-border">
      <CardHeader className="px-5 pt-5 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border/40">
        <CardTitle className="text-base font-semibold tracking-tight">Regional Profiles</CardTitle>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search regions..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="pl-9 w-full sm:w-[250px] h-9 text-sm bg-muted/20 border-border/60 focus-visible:ring-primary/20"
          />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {loading ? (
          <div className="p-5 space-y-3">
            <Skeleton className="h-10 w-full rounded" />
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-14 w-full rounded" />)}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table className="min-w-[1120px]">
              <TableHeader className="bg-muted/10">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id} className="border-border/40 hover:bg-transparent">
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id} onClick={header.column.getToggleSortingHandler()} className="cursor-pointer select-none text-[12px] font-semibold text-muted-foreground uppercase tracking-wider h-11 px-5">
                        <div className="flex items-center gap-1.5">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          <span className="text-[10px] opacity-50">
                            {{ asc: " ▲", desc: " ▼" }[header.column.getIsSorted() as string] ?? null}
                          </span>
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length > 0 ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id} className="border-border/40 hover:bg-muted/20 transition-colors">
                      {row.getVisibleCells().map((cell) => (
                         <TableCell key={cell.id} className="py-3.5 px-5 text-[14px]">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-32 text-center text-muted-foreground bg-muted/10">
                      No regions found matching your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
