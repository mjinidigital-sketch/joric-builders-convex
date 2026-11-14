"use client"

import { Mail, MapPin, Phone } from "lucide-react"

import { fmtMoney } from "../_shared"
import type { Boq } from "./types"

export interface BoqPreviewSettings {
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

export function boqPdfChrome(
  boq: Boq,
  settings?: BoqPreviewSettings | null
) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"

  const continuationHeaderHtml = `
    <div style="width:100%;height:53px;background:${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img src="${logoUrl}" alt="" style="height:30px;width:auto;object-fit:contain;background:#ffffff;padding:3px 6px;" />
        <div style="width:5px;height:32px;background:${ORANGE};"></div>
        <div>
          <div style="color:#ffffff;font-size:15px;font-weight:800;letter-spacing:1.5px;line-height:1;">BILL OF QUANTITIES</div>
          <div style="color:${ORANGE};font-size:10px;font-weight:700;letter-spacing:0.5px;margin-top:4px;">${boq.boqNumber} — continued</div>
        </div>
      </div>
      <div style="color:rgba(255,255,255,0.8);font-size:11px;font-weight:600;text-align:right;">
        ${boq.title}
        <div style="color:rgba(255,255,255,0.55);font-size:9px;font-weight:500;margin-top:3px;">${boq.version ?? ""}</div>
      </div>
    </div>`

  const footerHtmlTemplate = `
    <div style="width:100%;height:45px;background:#ffffff;border-top:3px solid ${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:5px;height:22px;background:${ORANGE};"></div>
        <div style="color:${NAVY};font-size:10px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;">${orgName}</div>
        <div style="color:#9aa5b1;font-size:9px;font-weight:500;">· ${boq.boqNumber}</div>
      </div>
      <div style="color:#6b7280;font-size:10px;font-weight:600;">Page {{page}} of {{total}}</div>
    </div>`

  return { continuationHeaderHtml, footerHtmlTemplate }
}

export function BoqPreview({
  boq,
  settings,
}: {
  boq: Boq
  settings?: BoqPreviewSettings | null
}) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"
  const currency = boq.currency || "KES"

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

        {/* BOQ INTRO */}
        <section className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-3 border-b border-gray-200 pb-6 sm:gap-6 sm:pb-8 print:gap-6 print:pb-8">
          {/* LEFT: PROJECT / CLIENT */}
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
                Prepared For
              </p>
            </div>

            <h2 className="break-words text-xs font-extrabold leading-snug text-gray-900 text-sm print:text-sm">
              {boq.clientName ?? "—"}
            </h2>

            {boq.clientEmail && (
              <p className="mt-2 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">E:</span>{" "}
                {boq.clientEmail}
              </p>
            )}
          </div>

          {/* CENTER: DOCUMENT TITLE */}
          <div className="flex min-w-0 flex-col items-center pt-3 text-center sm:pt-4 print:pt-4">
            <h1
              className="text-base font-black tracking-tight sm:text-2xl print:text-2xl"
              style={{ color: NAVY }}
            >
              BILL OF QUANTITIES
            </h1>

            <div
              className="mt-2 h-[3px] w-10 rounded-full"
              style={{ backgroundColor: ORANGE }}
            />

            <p className="mt-2 whitespace-nowrap font-mono text-[9px] font-semibold tracking-wide text-gray-500 sm:text-[10.5px] print:text-[10.5px]">
              {boq.boqNumber}
              {boq.version ? ` · ${boq.version}` : ""}
            </p>
          </div>

          {/* RIGHT: DETAILS */}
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
                {boq.boqNumber}
              </span>

              {boq.version && (
                <>
                  <span className="font-bold text-gray-700">Version</span>
                  <span className="text-right text-gray-600">
                    {boq.version}
                  </span>
                </>
              )}

              <span className="font-bold text-gray-700">Sections</span>
              <span className="text-right text-gray-600">
                {boq.sections.length}
              </span>
            </div>
          </div>
        </section>


        {/* TITLE + DESCRIPTION */}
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
              Schedule:
            </p>
            <h3
              className="min-w-0 flex-1 text-sm font-bold leading-tight sm:text-base"
              style={{ color: NAVY }}
            >
              {boq.title}
            </h3>
          </div>

          {(boq.description || boq.preamble) && (
            <p className="mt-3 whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
              {boq.preamble ?? boq.description}
            </p>
          )}
        </section>


        {/* SECTIONS */}
        {boq.sections.map((section, si) => (
          <section key={si} className="mt-6">
            <div className="mb-2 flex items-center gap-2">
              <div
                className="h-4 w-[3px] shrink-0 rounded-full"
                style={{ backgroundColor: ORANGE }}
              />
              <h3
                className="text-xs font-extrabold uppercase tracking-wide sm:text-sm"
                style={{ color: NAVY }}
              >
                {section.sectionTitle}
                {section.sectionCode ? ` (${section.sectionCode})` : ""}
              </h3>
            </div>
            {section.description && (
              <p className="mb-2 text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
                {section.description}
              </p>
            )}

            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full table-auto text-[8px] sm:text-[10px]">
                <thead>
                  <tr className="text-white">
                    <th
                      className="px-2 py-2 text-left font-bold sm:px-3"
                      style={{ backgroundColor: NAVY }}
                    >
                      Description
                    </th>
                    <th
                      className="px-1.5 py-2 text-center font-bold sm:px-2"
                      style={{ backgroundColor: ORANGE }}
                    >
                      Qty
                    </th>
                    <th
                      className="px-1.5 py-2 text-center font-bold sm:px-2"
                      style={{ backgroundColor: ORANGE }}
                    >
                      Unit
                    </th>
                    <th
                      className="px-1.5 py-2 text-right font-bold sm:px-2"
                      style={{ backgroundColor: ORANGE }}
                    >
                      Rate
                    </th>
                    <th
                      className="px-2 py-2 text-right font-bold sm:px-3"
                      style={{ backgroundColor: ORANGE }}
                    >
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {section.items.map((item, ii) => (
                    <tr
                      key={ii}
                      className={ii % 2 === 1 ? "bg-[#F0F2F3]" : "bg-white"}
                    >
                      <td className="px-2 py-1.5 sm:px-3 sm:py-2">
                        <span className="font-semibold text-gray-800">
                          {item.itemCode ? `[${item.itemCode}] ` : ""}
                          {item.description}
                        </span>
                        {item.notes && (
                          <p className="mt-0.5 text-[7px] text-gray-400 sm:text-[8px]">
                            {item.notes}
                          </p>
                        )}
                      </td>
                      <td className="px-1.5 py-1.5 text-center sm:px-2 sm:py-2">
                        {item.quantity}
                      </td>
                      <td className="px-1.5 py-1.5 text-center sm:px-2 sm:py-2">
                        {item.unit}
                      </td>
                      <td className="whitespace-nowrap px-1.5 py-1.5 text-right sm:px-2 sm:py-2">
                        {fmtMoney(item.unitRate, currency)}
                      </td>
                      <td className="whitespace-nowrap px-2 py-1.5 text-right font-bold sm:px-3 sm:py-2">
                        {fmtMoney(item.amount, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {/* TOTALS */}
        <section className="mt-6 flex justify-end">
          <div className="w-full max-w-xs space-y-2 text-[9px] sm:text-xs">
            <div className="flex justify-between gap-2">
              <span className="font-bold text-gray-700">Subtotal</span>
              <span className="font-semibold text-gray-800">
                {fmtMoney(boq.subtotal, currency)}
              </span>
            </div>

            {!!boq.contingency && (
              <div className="flex justify-between gap-2">
                <span className="font-bold text-gray-700">Contingency</span>
                <span className="text-gray-700">
                  {fmtMoney(boq.contingency, currency)}
                </span>
              </div>
            )}

            {!!boq.totalTax && (
              <div className="flex justify-between gap-2">
                <span className="font-bold text-gray-700">Tax</span>
                <span className="text-gray-700">
                  {fmtMoney(boq.totalTax, currency)}
                </span>
              </div>
            )}

            <div className="flex items-stretch overflow-hidden pt-1">
              <div
                className="flex flex-1 items-center justify-center px-2 py-3 text-white"
                style={{ backgroundColor: NAVY }}
              >
                <span className="text-[9px] font-extrabold uppercase tracking-wide sm:text-[10px]">
                  Grand Total
                </span>
              </div>

              <div
                className="flex items-center justify-center px-2 py-3 text-white sm:px-4"
                style={{ backgroundColor: ORANGE }}
              >
                <span className="whitespace-nowrap text-[10px] font-extrabold sm:text-sm">
                  {fmtMoney(boq.grandTotal, currency)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* NOTES */}
        {boq.notes && (
          <section className="mt-7">
            <h3
              className="mb-2 text-[9px] font-bold uppercase tracking-wider"
              style={{ color: NAVY }}
            >
              Notes
            </h3>
            <p className="whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
              {boq.notes}
            </p>
          </section>
        )}

        {/* FLEXIBLE SPACING */}
        <div className="flex-1" />

        {/* APPROVAL */}
        <section className="mt-12 grid grid-cols-2 gap-8 pb-8">
          <div>
            <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Prepared by — {orgName}
            </p>
            <div className="border-b border-gray-400" />
            <p className="mt-2 text-center text-[9px] text-gray-400">
              Signature · Name · Date
            </p>
          </div>
          <div>
            <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Approved by{boq.clientName ? ` — ${boq.clientName}` : ""}
            </p>
            <div className="border-b border-gray-400" />
            <p className="mt-2 text-center text-[9px] text-gray-400">
              Signature · Name · Date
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
