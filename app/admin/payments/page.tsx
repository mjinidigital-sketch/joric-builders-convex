"use client"

import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { LoaderCircle, Wallet } from "lucide-react"

import { columns, type Payment } from "./columns"
import { DataTable } from "./data-table"

export default function PaymentsPage() {
  const payments = useQuery(api.payments.list)

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-2">
        <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
        <p className="text-sm text-muted-foreground">
          Review recorded payments, invoices and transaction status.
        </p>
      </div>

      {payments === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : payments.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <Wallet className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No payments recorded</p>
            <p className="text-sm text-muted-foreground">
              Payments will appear here once recorded against invoices.
            </p>
          </div>
        </div>
      ) : (
        <DataTable columns={columns} data={payments as Payment[]} />
      )}
    </div>
  )
}
