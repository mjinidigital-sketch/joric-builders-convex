"use client"

import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table"
import {
  Check,
  Search,
  SlidersHorizontal,
} from "lucide-react"
import { cn } from "cn"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { features, type DataTableFeatures } from "./data-table-features"

export interface TableFacet {
  columnId: string
  title: string
  options: { value: string; label: string }[]
}

interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
  searchPlaceholder?: string
  facets?: TableFacet[]
  meta?: Record<string, unknown>
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  searchPlaceholder = "Search...",
  facets = [],
  meta,
}: DataTableProps<TData>) {
  const table = useTable({
    features,
    data,
    columns,
    meta,
    globalFilterFn: "includesString",
  })

  const facetFilters = facets.map((facet) => ({
    ...facet,
    column: table.getColumn(facet.columnId),
    values:
      (table.getColumn(facet.columnId)?.getFilterValue() as
        | string[]
        | undefined) ?? [],
  }))

  const toggleFacetValue = (columnId: string, value: string) => {
    const column = table.getColumn(columnId)
    if (!column) return
    const current = (column.getFilterValue() as string[] | undefined) ?? []
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    column.setFilterValue(next.length > 0 ? next : undefined)
  }

  const selectedCount = table.getFilteredSelectedRowModel().rows.length
  const filteredCount = table.getFilteredRowModel().rows.length
  const pageCount = Math.max(table.getPageCount(), 1)
  const pageIndex = table.state.pagination?.pageIndex ?? 0
  const pageSize = table.state.pagination?.pageSize ?? 10

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={searchPlaceholder}
            value={(table.state.globalFilter as string) ?? ""}
            onChange={(e) => table.setGlobalFilter(e.target.value)}
            className="h-9 pl-8"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {facetFilters.map((facet) =>
            facet.column ? (
              <DropdownMenu key={facet.columnId}>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="sm" className="h-9 gap-2" />
                  }
                >
                  {facet.title}
                  {facet.values.length > 0 && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground">
                      {facet.values.length}
                    </span>
                  )}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuGroup>
                    {facet.options.map((option) => (
                      <DropdownMenuItem
                        key={option.value}
                        onClick={() =>
                          toggleFacetValue(facet.columnId, option.value)
                        }
                        className="cursor-pointer"
                      >
                        <Check
                          className={cn(
                            "mr-2 size-4",
                            facet.values.includes(option.value)
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        {option.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                  {facet.values.length > 0 && (
                    <DropdownMenuItem
                      onClick={() => facet.column?.setFilterValue(undefined)}
                      className="cursor-pointer"
                    >
                      Clear filter
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : null
          )}

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="sm" className="h-9 gap-2" />
              }
            >
              <SlidersHorizontal className="size-4" />
              Columns
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuGroup>
                {table
                  .getAllLeafColumns()
                  .filter((column) => column.getCanHide())
                  .map((column) => (
                    <DropdownMenuItem
                      key={column.id}
                      onClick={() =>
                        column.toggleVisibility(!column.getIsVisible())
                      }
                      className="cursor-pointer capitalize"
                    >
                      <Check
                        className={cn(
                          "mr-2 size-4",
                          column.getIsVisible() ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {column.id}
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {selectedCount > 0 ? (
              <>
                <span>
                  {selectedCount} of {filteredCount} row(s) selected
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2"
                  onClick={() => table.resetRowSelection()}
                >
                  Clear
                </Button>
              </>
            ) : (
              <span>{filteredCount} record(s)</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Rows per page</span>
              <Select
                value={String(pageSize)}
                onValueChange={(value) => {
                  if (typeof value === "string") {
                    table.setPageSize(Number(value))
                  }
                }}
              >
                <SelectTrigger size="sm" className="h-8 w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[10, 20, 50, 100].map((size) => (
                    <SelectItem key={size} value={String(size)}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <span className="text-sm text-muted-foreground">
              Page {pageIndex + 1} of {pageCount}
            </span>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
