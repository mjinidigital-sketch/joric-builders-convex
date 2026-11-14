"use client"

import { Mail, MapPin, Phone } from "lucide-react"

import { fmtDate, fmtMoney } from "../_shared"
import { methodLabels, type Receipt } from "./types"

export interface ReceiptPreviewSettings {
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

export function receiptPdfChrome(
  receipt: Receipt,
  settings?: ReceiptPreviewSettings | null
) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"

  const continuationHeaderHtml = `
    <div style="width:100%;height:53px;background:${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img src="${logoUrl}" alt="" style="height:30px;width:auto;object-fit:contain;background:#ffffff;padding:3px 6px;" />
        <div style="width:5px;height:32px;background:${ORANGE};"></div>
        <div>
          <div style="color:#ffffff;font-size:15px;font-weight:800;letter-spacing:1.5px;line-height:1;">RECEIPT</div>
          <div style="color:${ORANGE};font-size:10px;font-weight:700;letter-spacing:0.5px;margin-top:4px;">${receipt.receiptNumber} — continued</div>
        </div>
      </div>
      <div style="color:rgba(255,255,255,0.8);font-size:11px;font-weight:600;text-align:right;">
        ${receipt.clientName}
        <div style="color:rgba(255,255,255,0.55);font-size:9px;font-weight:500;margin-top:3px;">Amount received</div>
      </div>
    </div>`

  const footerHtmlTemplate = `
    <div style="width:100%;height:45px;background:#ffffff;border-top:3px solid ${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:5px;height:22px;background:${ORANGE};"></div>
        <div style="color:${NAVY};font-size:10px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;">${orgName}</div>
        <div style="color:#9aa5b1;font-size:9px;font-weight:500;">· ${receipt.receiptNumber}</div>
      </div>
      <div style="color:#6b7280;font-size:10px;font-weight:600;">Page {{page}} of {{total}}</div>
    </div>`

  return { continuationHeaderHtml, footerHtmlTemplate }
}

export function ReceiptPreview({
  receipt,
  settings,
}: {
  receipt: Receipt
  settings?: ReceiptPreviewSettings | null
}) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"
  const currency = receipt.currency || "KES"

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
        <div className="absolute inset-0" style={{ backgroundColor: NAVY }} />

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt={orgName || "Company Logo"}
            className="max-h-12 max-w-[72px] shrink-0 object-contain object-left sm:max-h-[68px] sm:max-w-[105px]"
          />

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

        {/* RECEIPT INTRO */}
        <section className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-3 border-b border-gray-200 pb-6 sm:gap-6 sm:pb-8 print:gap-6 print:pb-8">
          {/* LEFT: RECEIVED FROM */}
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
                Received From
              </p>
            </div>

            <h2 className="break-words text-xs font-extrabold leading-snug text-gray-900 text-sm print:text-sm">
              {receipt.clientName}
            </h2>

            {receipt.clientPhone && (
              <p className="mt-2 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">P:</span>{" "}
                {receipt.clientPhone}
              </p>
            )}

            {receipt.clientEmail && (
              <p className="mt-1 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">E:</span>{" "}
                {receipt.clientEmail}
              </p>
            )}

            {receipt.clientAddress && (
              <p className="mt-1 leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">A:</span>{" "}
                {receipt.clientAddress}
              </p>
            )}
          </div>

          {/* CENTER: DOCUMENT TITLE */}
          <div className="flex min-w-0 flex-col items-center pt-3 text-center sm:pt-4 print:pt-4">
            <h1
              className="text-base font-black tracking-tight sm:text-2xl print:text-2xl"
              style={{ color: NAVY }}
            >
              RECEIPT
            </h1>

            <div
              className="mt-2 h-[3px] w-10 rounded-full"
              style={{ backgroundColor: ORANGE }}
            />

            <p className="mt-2 whitespace-nowrap font-mono text-[9px] font-semibold tracking-wide text-gray-500 sm:text-[10.5px] print:text-[10.5px]">
              {receipt.receiptNumber}
            </p>
          </div>

          {/* RIGHT: RECEIPT DETAILS */}
          <div className="min-w-0 justify-self-end">
            <div className="mb-3 flex items-center justify-end gap-2">
              <p
                className="text-[9px] font-extrabold uppercase tracking-[0.15em] sm:text-[10px] print:text-[10px]"
                style={{ color: NAVY }}
              >
                Receipt Details
              </p>
              <div
                className="h-4 w-[3px] shrink-0 rounded-full"
                style={{ backgroundColor: ORANGE }}
              />
            </div>

            <div className="grid grid-cols-[auto_auto] gap-x-2.5 gap-y-1.5 text-[9px] sm:gap-x-3.5 sm:text-[10px] print:gap-x-3.5 print:text-[10px]">
              <span className="font-bold text-gray-700">Date</span>
              <span className="whitespace-nowrap text-right text-gray-600">
                {fmtDate(receipt.receiptDate)}
              </span>

              <span className="font-bold text-gray-700">Method</span>
              <span className="text-right text-gray-600">
                {receipt.method
                  ? (methodLabels[receipt.method] ?? receipt.method)
                  : "—"}
              </span>

              {receipt.reference && (
                <>
                  <span className="font-bold text-gray-700">Reference</span>
                  <span className="text-right font-mono text-gray-600">
                    {receipt.reference}
                  </span>
                </>
              )}

              {receipt.issuedByName && (
                <>
                  <span className="font-bold text-gray-700">Issued by</span>
                  <span className="text-right text-gray-600">
                    {receipt.issuedByName}
                  </span>
                </>
              )}
            </div>
          </div>
        </section>


        {/* DESCRIPTION */}
        {receipt.description && (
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
                Description:
              </p>
              <p className="min-w-0 flex-1 text-sm font-medium text-gray-700">
                {receipt.description}
              </p>
            </div>
          </section>
        )}


        {/* AMOUNT RECEIVED */}
        <section className="mt-6">
          <div className="flex items-stretch overflow-hidden">
            <div
              className="flex flex-[2] items-center justify-center px-4 py-6 text-white"
              style={{ backgroundColor: NAVY }}
            >
              <span className="text-sm font-extrabold uppercase tracking-widest sm:text-base">
                Amount Received
              </span>
            </div>
            <div
              className="flex flex-[3] items-center justify-center px-4 py-6 text-white"
              style={{ backgroundColor: ORANGE }}
            >
              <span className="whitespace-nowrap text-2xl font-black sm:text-3xl">
                {fmtMoney(receipt.amount, currency)}
              </span>
            </div>
          </div>
        </section>

        {/* NOTES */}
        {receipt.notes && (
          <section className="mt-6">
            <h3
              className="mb-2 text-[9px] font-bold uppercase tracking-wider"
              style={{ color: NAVY }}
            >
              Notes
            </h3>
            <p className="whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
              {receipt.notes}
            </p>
          </section>
        )}

        {/* FLEXIBLE SPACING */}
        <div className="flex-1" />

        {/* THANK YOU AND SIGNATURE */}
        <section className="mt-12 grid grid-cols-2 items-end gap-5 pb-8">

          <div>
            <h3
              className="text-xs font-extrabold uppercase leading-tight sm:text-sm"
              style={{ color: NAVY }}
            >
              PAYMENT
              <br />
              RECEIVED — THANK YOU
            </h3>

            <p className="mt-2 max-w-[230px] text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
              This receipt confirms payment has been received in full for the
              amount stated above.
            </p>
          </div>

          <div className="justify-self-end text-center">
            <p className="text-xs font-bold text-gray-800">
              {receipt.issuedByName ?? orgName}
            </p>

            <p className="mt-1 text-[8px] text-gray-400">
              {receipt.issuedByName ? "Issued by" : "Authorised Representative"}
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
