"use client"

import { Mail, MapPin, Phone } from "lucide-react"

import { fmtDate, fmtMoney } from "../_shared"
import type { Invoice } from "./types"

export interface InvoicePreviewSettings {
  siteName?: string
  logoUrl?: string | null
  email?: string | null
  phone?: string | null
  address?: string | null
  taxId?: string | null
  businessRegistration?: string | null
}

const NAVY = "#10344B"
const ORANGE = "#F47B20"

/**
 * Chrome rendered into the downloaded PDF: a continuation header on pages
 * 2+ and a footer on every page.
 */
export function invoicePdfChrome(
  invoice: Invoice,
  settings?: InvoicePreviewSettings | null
) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"

  const continuationHeaderHtml = `
    <div style="width:100%;height:53px;background:${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img src="${logoUrl}" alt="" style="height:30px;width:auto;object-fit:contain;background:#ffffff;padding:3px 6px;" />
        <div style="width:5px;height:32px;background:${ORANGE};"></div>
        <div>
          <div style="color:#ffffff;font-size:15px;font-weight:800;letter-spacing:1.5px;line-height:1;">INVOICE</div>
          <div style="color:${ORANGE};font-size:10px;font-weight:700;letter-spacing:0.5px;margin-top:4px;">${invoice.invoiceNumber} — continued</div>
        </div>
      </div>
      <div style="color:rgba(255,255,255,0.8);font-size:11px;font-weight:600;text-align:right;">
        ${invoice.clientName}
        <div style="color:rgba(255,255,255,0.55);font-size:9px;font-weight:500;margin-top:3px;">${invoice.subject}</div>
      </div>
    </div>`

  const footerHtmlTemplate = `
    <div style="width:100%;height:45px;background:#ffffff;border-top:3px solid ${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:5px;height:22px;background:${ORANGE};"></div>
        <div style="color:${NAVY};font-size:10px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;">${orgName}</div>
        <div style="color:#9aa5b1;font-size:9px;font-weight:500;">· ${invoice.invoiceNumber}</div>
      </div>
      <div style="color:#6b7280;font-size:10px;font-weight:600;">Page {{page}} of {{total}}</div>
    </div>`

  return { continuationHeaderHtml, footerHtmlTemplate }
}

export function InvoicePreview({
  invoice,
  settings,
}: {
  invoice: Invoice
  settings?: InvoicePreviewSettings | null
}) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"
  const currency = invoice.currency || "KES"
  const paid = invoice.amountPaid ?? 0
  const balanceDue = invoice.amountDue ?? invoice.total - paid

  return (
    <div
      data-print-area
      className="relative mx-auto flex min-h-[297mm] w-full max-w-[210mm] flex-col overflow-hidden bg-white font-sans text-gray-800 shadow-xl print:min-h-0 print:max-w-none print:shadow-none"
    >
      {/* TOP HEADER */}
      <header
        className="relative isolate flex min-h-[112px] w-full items-stretch overflow-hidden print:[-webkit-print-color-adjust:exact] sm:min-h-[130px]"
        style={{
          backgroundColor: NAVY,
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        }}
      >
        {/* Navy background */}
        <div className="absolute inset-0" style={{ backgroundColor: NAVY }} />

        {/* Orange diagonal separator */}
        <div
          className="absolute inset-y-0 left-[39%] z-[1] w-[11%]"
          style={{
            backgroundColor: ORANGE,
            clipPath: "polygon(0 0, 76% 0, 100% 100%, 24% 100%)",
          }}
        />

        {/* LEFT: COMPANY BRANDING */}
        <div
          className="relative z-10 flex w-[47%] shrink-0 items-center gap-2.5 bg-white pl-4 pr-10 sm:gap-4 sm:pl-7 sm:pr-16"
          style={{
            clipPath: "polygon(0 0, 82% 0, 100% 100%, 0 100%)",
          }}
        >
          {/* Company Logo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt={orgName || "Company Logo"}
            className="max-h-12 max-w-[72px] shrink-0 object-contain object-left sm:max-h-[68px] sm:max-w-[105px]"
          />

          {/* Company Name */}
          <div className="min-w-0">
            <h1
              className="truncate font-extrabold uppercase leading-tight tracking-tight text-lg"
              style={{ color: NAVY }}
            >
              {orgName || "Joric Builders"}
            </h1>

            <div
              className="mt-2 h-[2px] w-8"
              style={{ backgroundColor: ORANGE }}
            />

            <p
              className="mt-1.5 text-[7px] font-bold uppercase leading-relaxed tracking-[0.12em] sm:text-[9px]"
              style={{ color: NAVY }}
            >
              Construction &amp; Civil Works
            </p>
          </div>
        </div>

        {/* RIGHT: CONTACT INFORMATION */}
        <div className="relative z-10 flex min-w-0 flex-1 items-center justify-end px-3 py-4 pl-5 sm:px-7 sm:pl-8">
          <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-6 sm:gap-y-4">

            {settings?.phone && (
              <div className="flex min-w-0 items-center gap-2">
                <div
                  className="flex size-6 shrink-0 items-center justify-center rounded-sm sm:size-7"
                  style={{ backgroundColor: ORANGE }}
                >
                  <Phone className="size-3 text-white sm:size-3.5" />
                </div>

                <p className="break-words text-[10px] font-semibold leading-relaxed text-white sm:text-[10px]">
                  {settings.phone}
                </p>
              </div>
            )}

            {settings?.email && (
              <div className="flex min-w-0 items-center gap-2">
                <div
                  className="flex size-6 shrink-0 items-center justify-center rounded-sm sm:size-7"
                  style={{ backgroundColor: ORANGE }}
                >
                  <Mail className="size-3 text-white sm:size-3.5" />
                </div>

                <p className="break-all text-[10px] leading-relaxed text-white sm:text-[10px]">
                  {settings.email}
                </p>
              </div>
            )}

            {settings?.address && (
              <div className="col-span-2 flex min-w-0 items-center gap-2">
                <div
                  className="flex size-6 shrink-0 items-center justify-center rounded-sm sm:size-7"
                  style={{ backgroundColor: ORANGE }}
                >
                  <MapPin className="size-3 text-white sm:size-3.5" />
                </div>

                <p className="text-[10px] leading-relaxed text-white sm:text-[10px]">
                  {settings.address}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom-left geometric accent */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-[20%] w-[5%]"
          style={{
            backgroundColor: ORANGE,
            clipPath: "polygon(0 0, 100% 100%, 0 100%)",
          }}
        />
      </header>


      {/* DOCUMENT BODY */}
      <main className="flex flex-1 flex-col px-5 py-8 sm:px-10 sm:py-10">

        {/* INVOICE INTRO */}
        <section className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-3 border-b border-gray-200 pb-6 sm:gap-6 sm:pb-8 print:gap-6 print:pb-8">
          {/* LEFT: CLIENT INFORMATION */}
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-2">
              <div
                className="h-4 w-[3px] shrink-0 rounded-full"
                style={{ backgroundColor: ORANGE }}
              />
              <p
                className="text-[9px] font-extrabold uppercase tracking-[0.15em] sm:text-[10px] print:text-[10px]"
                style={{ color: NAVY }}
              >
                Invoice To
              </p>
            </div>

            <h2 className="break-words text-xs font-extrabold leading-snug text-gray-900 text-sm print:text-sm">
              {invoice.clientName}
            </h2>

            {invoice.clientPhone && (
              <p className="mt-2 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">P:</span>{" "}
                {invoice.clientPhone}
              </p>
            )}

            {invoice.clientEmail && (
              <p className="mt-1 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">E:</span>{" "}
                {invoice.clientEmail}
              </p>
            )}

            {invoice.clientAddress && (
              <p className="mt-1 leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">A:</span>{" "}
                {invoice.clientAddress}
              </p>
            )}
          </div>

          {/* CENTER: DOCUMENT TITLE */}
          <div className="flex min-w-0 flex-col items-center pt-3 text-center sm:pt-4 print:pt-4">
            <h1
              className="text-base font-black tracking-tight sm:text-2xl print:text-2xl"
              style={{ color: NAVY }}
            >
              INVOICE
            </h1>

            <div
              className="mt-2 h-[3px] w-10 rounded-full"
              style={{ backgroundColor: ORANGE }}
            />

            <p className="mt-2 whitespace-nowrap font-mono text-[9px] font-semibold tracking-wide text-gray-500 sm:text-[10.5px] print:text-[10.5px]">
              {invoice.invoiceNumber}
            </p>
          </div>

          {/* RIGHT: INVOICE DETAILS */}
          <div className="min-w-0 justify-self-end">
            <div className="mb-3 flex items-center justify-end gap-2">
              <p
                className="text-[9px] font-extrabold uppercase tracking-[0.15em] sm:text-[10px] print:text-[10px]"
                style={{ color: NAVY }}
              >
                Document Details
              </p>
              <div
                className="h-4 w-[3px] shrink-0 rounded-full"
                style={{ backgroundColor: ORANGE }}
              />
            </div>

            <div className="grid grid-cols-[auto_auto] gap-x-2.5 gap-y-1.5 text-[9px] sm:gap-x-3.5 sm:text-[10px] print:gap-x-3.5 print:text-[10px]">
              <span className="font-bold text-gray-700">Reference</span>
              <span className="text-right font-medium text-gray-600">
                {invoice.invoiceNumber}
              </span>

              <span className="font-bold text-gray-700">Date</span>
              <span className="whitespace-nowrap text-right text-gray-600">
                {fmtDate(invoice.invoiceDate)}
              </span>

              <span className="font-bold text-gray-700">Due Date</span>
              <span className="whitespace-nowrap text-right text-gray-600">
                {invoice.dueDate ? fmtDate(invoice.dueDate) : "—"}
              </span>
            </div>
          </div>
        </section>


        {/* INVOICE SUBJECT */}
        <section className="mt-4">
          <div className="flex w-full min-w-0 items-center gap-2 border-b border-gray-200 pb-3">

            <div
              className="h-4 w-[3px] shrink-0 rounded-full"
              style={{ backgroundColor: ORANGE }}
            />

            <p
              className="shrink-0 font-extrabold uppercase tracking-[0.15em] text-sm"
              style={{ color: NAVY }}
            >
              Invoice Subject:
            </p>

            <h3
              className="min-w-0 flex-1 truncate text-sm font-bold leading-tight sm:text-base items-center"
              style={{ color: NAVY }}
              title={invoice.subject}
            >
              {invoice.subject}
            </h3>
          </div>
        </section>


        {/* PRICING TABLE */}
        <section className="mt-6">
          <div className="overflow-hidden">
            <table className="w-full table-auto text-[9px] sm:text-xs">

              {/* HEADER */}
              <thead>
                <tr className="text-white">
                  <th
                    className="w-[48%] px-3 py-3 text-left font-bold uppercase tracking-wide sm:px-5"
                    style={{ backgroundColor: NAVY }}
                  >
                    Product Description
                  </th>

                  <th
                    className="px-1.5 py-3 text-right font-bold uppercase tracking-wide sm:px-3"
                    style={{ backgroundColor: ORANGE }}
                  >
                    Price
                  </th>

                  <th
                    className="px-1.5 py-3 text-center font-bold uppercase tracking-wide sm:px-3"
                    style={{ backgroundColor: ORANGE }}
                  >
                    Qty
                  </th>

                  <th
                    className="px-2 py-3 text-right font-bold uppercase tracking-wide sm:px-4"
                    style={{ backgroundColor: ORANGE }}
                  >
                    Total
                  </th>
                </tr>
              </thead>

              {/* ROWS */}
              <tbody>
                {invoice.lineItems.map((item, i) => (
                  <tr
                    key={i}
                    className={i % 2 === 1 ? "bg-[#F0F2F3]" : "bg-white"}
                  >
                    <td className="px-3 py-3 sm:px-5 sm:py-4">
                      <p className="font-bold leading-snug text-gray-800">
                        {item.description}
                      </p>

                      {item.notes && (
                        <p className="mt-1 whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500">
                          {item.notes}
                        </p>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-1.5 py-3 text-right font-semibold text-gray-800 sm:px-3 sm:py-4">
                      {fmtMoney(item.unitPrice, currency)}
                    </td>

                    <td className="px-1.5 py-3 text-center font-semibold text-gray-700 sm:px-3 sm:py-4">
                      {item.quantity}
                    </td>

                    <td className="whitespace-nowrap px-2 py-3 text-right font-bold text-gray-900 sm:px-4 sm:py-4">
                      {fmtMoney(item.amount, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* TOTALS AND NOTES */}
        <section className="mt-6 grid grid-cols-2 items-end gap-4">

          {/* NOTES */}
          <div className="min-w-0">
            {invoice.notes && (
              <>
                <h3 className="mb-2 text-[10px] font-bold text-gray-800 underline">
                  Notes
                </h3>

                <p className="whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
                  {invoice.notes}
                </p>
              </>
            )}
          </div>

          {/* TOTALS */}
          <div className="min-w-0 space-y-2 text-[9px] sm:text-xs">
            <div className="flex justify-between gap-2">
              <span className="font-bold text-gray-700">Subtotal</span>
              <span className="font-semibold text-gray-800">
                {fmtMoney(invoice.subtotal, currency)}
              </span>
            </div>

            {!!invoice.totalTax && (
              <div className="flex justify-between gap-2">
                <span className="font-bold text-gray-700">Tax</span>
                <span className="text-gray-700">
                  {fmtMoney(invoice.totalTax, currency)}
                </span>
              </div>
            )}

            {!!invoice.totalDiscount && (
              <div className="flex justify-between gap-2">
                <span className="font-bold text-gray-700">Discount</span>
                <span className="text-gray-700">
                  -{fmtMoney(invoice.totalDiscount, currency)}
                </span>
              </div>
            )}

            <div className="flex justify-between gap-2">
              <span className="font-bold text-gray-700">Total</span>
              <span className="font-semibold text-gray-800">
                {fmtMoney(invoice.total, currency)}
              </span>
            </div>

            <div className="flex justify-between gap-2">
              <span className="font-bold text-gray-700">Paid</span>
              <span className="text-gray-700">
                {fmtMoney(paid, currency)}
              </span>
            </div>

            {/* BALANCE DUE */}
            <div className="flex items-stretch overflow-hidden pt-1">
              <div
                className="flex flex-1 items-center justify-center px-2 py-3 text-white"
                style={{ backgroundColor: NAVY }}
              >
                <span className="text-[9px] font-extrabold uppercase tracking-wide sm:text-[10px]">
                  Balance Due
                </span>
              </div>

              <div
                className="flex items-center justify-center px-2 py-3 text-white sm:px-4"
                style={{ backgroundColor: ORANGE }}
              >
                <span className="whitespace-nowrap text-[10px] font-extrabold sm:text-sm">
                  {fmtMoney(balanceDue, currency)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PAYMENT TERMS */}
        <section className="mt-7">
          <h3
            className="mb-2 text-[9px] font-bold uppercase tracking-wider"
            style={{ color: NAVY }}
          >
            Payment Terms
          </h3>

          {invoice.paymentTerms ? (
            <p className="whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
              {invoice.paymentTerms}
            </p>
          ) : invoice.termsAndConditions ? (
            <p className="whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
              {invoice.termsAndConditions}
            </p>
          ) : (
            <ul className="list-disc space-y-1 pl-4 text-[8px] text-gray-500 sm:text-[9px]">
              <li>Payment is due by the due date indicated above.</li>
              <li>Late payments may attract interest as per agreement.</li>
              <li>Bank details available upon request.</li>
            </ul>
          )}
        </section>

        {/* FLEXIBLE SPACING */}
        <div className="flex-1" />

        {/* THANK YOU AND SIGNATURE */}
        <section className="mt-12 grid grid-cols-2 items-end gap-5 pb-8">

          <div>
            <h3
              className="text-xs font-extrabold uppercase leading-tight sm:text-sm"
              style={{ color: NAVY }}
            >
              THANK YOU
              <br />
              FOR YOUR BUSINESS
            </h3>

            <p className="mt-2 max-w-[230px] text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
              We appreciate the opportunity to serve you. We look forward
              to working with you and delivering excellent results.
            </p>
          </div>

          <div className="justify-self-end text-center">
            <p className="text-xs font-bold text-gray-800">
              {orgName}
            </p>

            <p className="mt-1 text-[8px] text-gray-400">
              Authorised Representative
            </p>

            <div className="mt-5 w-36 border-b border-gray-400" />

            <p className="mt-1 text-[8px] text-gray-400">
              Signature & Date
            </p>
          </div>
        </section>
      </main>

      {/* BOTTOM GEOMETRIC FOOTER */}
      <footer className="relative flex h-[48px] shrink-0 overflow-hidden sm:h-[60px]">

        <div
          className="h-full w-[52%]"
          style={{
            backgroundColor: NAVY,
            clipPath: "polygon(0 0, 96% 0, 100% 50%, 96% 100%, 0 100%)",
          }}
        />

        <div
          className="absolute inset-y-0 right-0 w-[49%]"
          style={{
            backgroundColor: ORANGE,
            clipPath: "polygon(4% 0, 100% 0, 100% 100%, 4% 100%, 0 50%)",
          }}
        />
      </footer>
    </div>
  )
}
