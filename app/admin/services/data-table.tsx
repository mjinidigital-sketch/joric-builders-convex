"use client"

import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table"
import { Check, Search, SlidersHorizontal } from "lucide-react"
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
  searchPlaceholder = "Search services...",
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
            className="pl-8"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {facetFilters.map(
            ({ columnId, title, options, values, column }) =>
              column && (
                <DropdownMenu key={columnId}>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 border-dashed"
                      />
                    }
                  >
                    <span>{title}</span>
                    {values.length > 0 && (
                      <span className="ml-1 rounded-sm bg-primary px-1.5 py-0.5 text-[10px] text-primary-foreground">
                        {values.length}
                      </span>
                    )}
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuGroup>
                      {options.map((opt) => {
                        const checked = values.includes(opt.value)
                        return (
                          <DropdownMenuItem
                            key={opt.value}
                            onClick={() =>
                              toggleFacetValue(columnId, opt.value)
                            }
                            className="flex items-center justify-between"
                          >
                            <span>{opt.label}</span>
                            {checked && <Check className="size-4" />}
                          </DropdownMenuItem>
                        )
                      })}
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              )
          )}

          {/* Column Visibility */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="sm" className="h-8">
                  <SlidersHorizontal className="mr-2 size-3.5" />
                  View
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuGroup>
                {table
                  .getAllLeafColumns()
                  .filter((col) => col.getCanHide())
                  .map((col) => {
                    const isVisible = col.getIsVisible()
                    return (
                      <DropdownMenuItem
                        key={col.id}
                        onClick={() => col.toggleVisibility()}
                        className="flex items-center justify-between capitalize"
                      >
                        <span>{col.id}</span>
                        {isVisible && <Check className="size-4" />}
                      </DropdownMenuItem>
                    )
                  })}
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
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="whitespace-nowrap">
                    {header.isPlaceholder
                      ? null
                      : header.column.columnDef.header instanceof Function
                        ? header.column.columnDef.header(header.getContext())
                        : header.column.columnDef.header}
                  </TableHead>
                ))}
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
                      {cell.column.columnDef.cell instanceof Function
                        ? cell.column.columnDef.cell(cell.getContext())
                        : (cell.getValue() as React.ReactNode)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-4 py-4 sm:flex-row">
        <div className="text-xs text-muted-foreground">
          {selectedCount > 0 ? (
            <>
              {selectedCount} of {filteredCount} row(s) selected.
            </>
          ) : (
            <>Total {filteredCount} item(s)</>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Rows per page</span>
            <Select
              value={String(pageSize)}
              onValueChange={(val) => table.setPageSize(Number(val))}
            >
              <SelectTrigger className="h-8 w-18">
                <SelectValue />
              </SelectTrigger>
              <SelectContent side="top">
                {[10, 20, 30, 50].map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="text-xs text-muted-foreground">
            Page {pageIndex + 1} of {pageCount}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="h-8"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="h-8"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

