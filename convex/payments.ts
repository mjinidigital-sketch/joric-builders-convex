// convex/payments.ts
import { query } from "./_generated/server";
import { requireAdmin } from "./users";

// Admin-only list of payment records, joined with client + invoice info.
export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);

    const payments = await ctx.db.query("payments").order("desc").take(1000);

    return await Promise.all(
      payments.map(async (payment) => {
        const [client, invoice] = await Promise.all([
          ctx.db.get("clients", payment.clientId),
          ctx.db.get("invoices", payment.invoiceId),
        ]);
        return {
          ...payment,
          clientName:
            client?.companyName ?? client?.name ?? "Unknown client",
          clientEmail: client?.email ?? null,
          invoiceNumber: invoice?.invoiceNumber ?? null,
        };
      })
    );
  },
});
