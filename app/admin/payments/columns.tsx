"use client"

import { createColumnHelper, type Column } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, MoreHorizontal } from "lucide-react"
import { cn } from "cn"

import { type DataTableFeatures } from "./data-table-features"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

export type PaymentStatus = "pending" | "confirmed" | "failed" | "reversed"

export type PaymentMethod =
  | "bank_transfer"
  | "cash"
  | "cheque"
  | "card"
  | "mobile_money"
  | "online"
  | "other"

// Row shape returned by api.payments.list
export type Payment = {
  _id: string
  _creationTime: number
  invoiceId: string
  clientId: string
  paymentDate: number
  amount: number
  currency?: string
  method: PaymentMethod
  reference?: string
  transactionId?: string
  notes?: string
  status: PaymentStatus
  clientName: string
  clientEmail: string | null
  invoiceNumber: string | null
}

const statusStyles: Record<PaymentStatus, string> = {
  pending: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  confirmed: "bg-green-500/10 text-green-600 dark:text-green-400",
  failed: "bg-red-500/10 text-red-600 dark:text-red-400",
  reversed: "bg-muted text-muted-foreground",
}

const methodLabels: Record<PaymentMethod, string> = {
  bank_transfer: "Bank transfer",
  cash: "Cash",
  cheque: "Cheque",
  card: "Card",
  mobile_money: "Mobile money",
  online: "Online",
  other: "Other",
}

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, Payment, TValue>
  children: React.ReactNode
  className?: string
}) {
  const sorted = column.getIsSorted()
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn("-ml-3 h-8", className)}
      onClick={() => column.toggleSorting()}
    >
      {children}
      {sorted === "asc" ? (
        <ArrowUp className="ml-2 size-4" />
      ) : sorted === "desc" ? (
        <ArrowDown className="ml-2 size-4" />
      ) : (
        <ArrowUpDown className="ml-2 size-4 opacity-50" />
      )}
    </Button>
  )
}

const columnHelper = createColumnHelper<DataTableFeatures, Payment>()

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() &&
          !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(checked) =>
          table.toggleAllPageRowsSelected(checked === true)
        }
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(checked) => row.toggleSelected(checked === true)}
      />
    ),
    enableHiding: false,
  }),
  columnHelper.accessor("_id", {
    id: "paymentId",
    header: () => <div className="pl-3">Payment</div>,
    cell: ({ row }) => (
      <span className="pl-3 font-mono text-xs text-muted-foreground">
        {row.original._id.slice(-8)}
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("paymentDate", {
    header: ({ column }) => (
      <SortableHeader column={column}>Date</SortableHeader>
    ),
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {new Date(row.getValue("paymentDate")).toLocaleDateString("en-KE", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </span>
    ),
    sortFn: "basic",
  }),
  columnHelper.accessor("clientName", {
    header: ({ column }) => (
      <SortableHeader column={column}>Customer</SortableHeader>
    ),
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.getValue("clientName")}</div>
        {row.original.clientEmail && (
          <div className="text-xs text-muted-foreground">
            {row.original.clientEmail}
          </div>
        )}
      </div>
    ),
  }),
  columnHelper.accessor("invoiceNumber", {
    header: "Invoice",
    cell: ({ row }) => (
      <span className="font-mono text-xs">
        {row.getValue("invoiceNumber") ?? "—"}
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("amount", {
    header: ({ column }) => (
      <SortableHeader column={column} className="ml-auto">
        Amount
      </SortableHeader>
    ),
    cell: ({ row }) => {
      const amount = row.getValue("amount") as number
      const currency = row.original.currency ?? "KES"
      const formatted = new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency,
      }).format(amount)

      return <div className="text-right font-medium">{formatted}</div>
    },
    sortFn: "basic",
  }),
  columnHelper.accessor("method", {
    header: "Method",
    cell: ({ row }) => (
      <span className="text-sm capitalize">
        {methodLabels[row.getValue("method") as PaymentMethod]}
      </span>
    ),
    filterFn: (row, columnId, filterValue) =>
      Array.isArray(filterValue) &&
      (filterValue as string[]).includes(row.getValue(columnId) as string),
  }),
  columnHelper.accessor("status", {
    header: ({ column }) => (
      <SortableHeader column={column}>Status</SortableHeader>
    ),
    cell: ({ row }) => {
      const status = row.getValue("status") as PaymentStatus
      return (
        <Badge
          variant="secondary"
          className={`capitalize ${statusStyles[status]}`}
        >
          {status}
        </Badge>
      )
    },
    filterFn: (row, columnId, filterValue) =>
      Array.isArray(filterValue) &&
      (filterValue as string[]).includes(row.getValue(columnId) as string),
  }),
  columnHelper.accessor("reference", {
    header: "Reference",
    cell: ({ row }) => (
      <span className="font-mono text-xs text-muted-foreground">
        {row.getValue("reference") ?? "—"}
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row }) => {
      const payment = row.original

      return (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="icon" className="size-8" />
              }
            >
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem
                  onClick={() => navigator.clipboard.writeText(payment._id)}
                >
                  Copy payment ID
                </DropdownMenuItem>
                {payment.reference && (
                  <DropdownMenuItem
                    onClick={() =>
                      navigator.clipboard.writeText(payment.reference!)
                    }
                  >
                    Copy reference
                  </DropdownMenuItem>
                )}
                {payment.clientEmail && (
                  <DropdownMenuItem
                    onClick={() =>
                      navigator.clipboard.writeText(payment.clientEmail!)
                    }
                  >
                    Copy customer email
                  </DropdownMenuItem>
                )}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>View payment details</DropdownMenuItem>
                {payment.invoiceNumber && (
                  <DropdownMenuItem>View invoice</DropdownMenuItem>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  }),
])
