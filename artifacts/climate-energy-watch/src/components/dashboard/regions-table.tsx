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

export function RegionsTable({ loading, data }: { loading: boolean; data?: ClimateEnergyRegion[] }) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns: ColumnDef<ClimateEnergyRegion>[] = [
    { accessorKey: "name", header: "Region" },
    {
      accessorKey: "weatherRisk",
      header: "Weather Risk",
      cell: ({ row }) => {
        const val = row.original.weatherRisk;
        const color = val > 75 ? "text-red-600 font-medium" : val > 50 ? "text-amber-600 font-medium" : "";
        return <span className={color}>{val.toFixed(1)}</span>;
      }
    },
    {
      accessorKey: "gridStress",
      header: "Grid Stress",
      cell: ({ row }) => {
        const val = row.original.gridStress;
        const color = val > 80 ? "text-red-600 font-medium" : val > 60 ? "text-amber-600 font-medium" : "";
        return <span className={color}>{val.toFixed(1)}</span>;
      }
    },
    {
      accessorKey: "reserveMargin",
      header: "Reserve Margin",
      cell: ({ row }) => {
        const val = row.original.reserveMargin;
        return <span>{val.toFixed(1)}%</span>;
      }
    },
    {
      accessorKey: "renewableShare",
      header: "Renewable %",
      cell: ({ row }) => <span>{row.original.renewableShare.toFixed(1)}%</span>
    },
    {
      accessorKey: "aqi",
      header: "AQI",
      cell: ({ row }) => {
        const val = row.original.aqi;
        const color = val > 150 ? "bg-red-100 text-red-800" : val > 100 ? "bg-orange-100 text-orange-800" : val > 50 ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800";
        return <span className={`px-2 py-1 rounded text-xs font-medium ${color}`}>{val}</span>;
      }
    },
    { accessorKey: "primaryDriver", header: "Primary Driver", cell: ({ row }) => <span className="text-xs text-muted-foreground">{row.original.primaryDriver}</span> },
    { accessorKey: "recommendation", header: "Recommendation", cell: ({ row }) => <span className="text-xs font-medium">{row.original.recommendation}</span> },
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
    <Card>
      <CardHeader className="px-4 pt-4 pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base">Regional Profiles</CardTitle>
        <Input
          placeholder="Search regions..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="max-w-[200px] h-8 text-xs"
        />
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id} onClick={header.column.getToggleSortingHandler()} className="cursor-pointer select-none text-xs h-10">
                        <div className="flex items-center gap-1">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{ asc: " ↑", desc: " ↓" }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length > 0 ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="py-2 text-sm">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      No regions found.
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
