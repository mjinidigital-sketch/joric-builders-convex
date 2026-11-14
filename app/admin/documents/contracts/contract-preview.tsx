"use client"

import { Mail, MapPin, Phone } from "lucide-react"

import { fmtDate, fmtMoney } from "../_shared"
import { typeLabels, type Contract } from "./types"

export interface ContractPreviewSettings {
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

export function contractPdfChrome(
  contract: Contract,
  settings?: ContractPreviewSettings | null
) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"

  const continuationHeaderHtml = `
    <div style="width:100%;height:53px;background:${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img src="${logoUrl}" alt="" style="height:30px;width:auto;object-fit:contain;background:#ffffff;padding:3px 6px;" />
        <div style="width:5px;height:32px;background:${ORANGE};"></div>
        <div>
          <div style="color:#ffffff;font-size:15px;font-weight:800;letter-spacing:1.5px;line-height:1;">CONTRACT</div>
          <div style="color:${ORANGE};font-size:10px;font-weight:700;letter-spacing:0.5px;margin-top:4px;">${contract.contractNumber} — continued</div>
        </div>
      </div>
      <div style="color:rgba(255,255,255,0.8);font-size:11px;font-weight:600;text-align:right;">
        ${contract.clientName}
        <div style="color:rgba(255,255,255,0.55);font-size:9px;font-weight:500;margin-top:3px;">${contract.title}</div>
      </div>
    </div>`

  const footerHtmlTemplate = `
    <div style="width:100%;height:45px;background:#ffffff;border-top:3px solid ${NAVY};display:flex;align-items:center;justify-content:space-between;padding:0 28px;box-sizing:border-box;font-family:Inter,sans-serif;">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:5px;height:22px;background:${ORANGE};"></div>
        <div style="color:${NAVY};font-size:10px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;">${orgName}</div>
        <div style="color:#9aa5b1;font-size:9px;font-weight:500;">· ${contract.contractNumber}</div>
      </div>
      <div style="color:#6b7280;font-size:10px;font-weight:600;">Page {{page}} of {{total}}</div>
    </div>`

  return { continuationHeaderHtml, footerHtmlTemplate }
}

function Clause({
  label,
  value,
}: {
  label: string
  value?: string | null
}) {
  if (!value) return null
  return (
    <div>
      <h3
        className="mb-2 text-[9px] font-bold uppercase tracking-wider"
        style={{ color: NAVY }}
      >
        {label}
      </h3>
      <p className="whitespace-pre-wrap text-[8px] leading-relaxed text-gray-500 sm:text-[9px]">
        {value}
      </p>
    </div>
  )
}

export function ContractPreview({
  contract,
  settings,
}: {
  contract: Contract
  settings?: ContractPreviewSettings | null
}) {
  const orgName = settings?.siteName || "Joric Builders"
  const logoUrl = settings?.logoUrl || "/logo.png"
  const currency = contract.currency || "KES"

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

        {/* CONTRACT INTRO */}
        <section className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-3 border-b border-gray-200 pb-6 sm:gap-6 sm:pb-8 print:gap-6 print:pb-8">
          {/* LEFT: CONTRACTOR */}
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
                Contractor
              </p>
            </div>

            <h2 className="break-words text-xs font-extrabold leading-snug text-gray-900 text-sm print:text-sm">
              {orgName}
            </h2>

            {settings?.address && (
              <p className="mt-2 leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                {settings.address}
              </p>
            )}
            {settings?.email && (
              <p className="mt-1 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">E:</span>{" "}
                {settings.email}
              </p>
            )}
            {settings?.phone && (
              <p className="mt-1 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">P:</span>{" "}
                {settings.phone}
              </p>
            )}
          </div>

          {/* CENTER: DOCUMENT TITLE */}
          <div className="flex min-w-0 flex-col items-center pt-3 text-center sm:pt-4 print:pt-4">
            <h1
              className="text-base font-black tracking-tight sm:text-2xl print:text-2xl"
              style={{ color: NAVY }}
            >
              CONTRACT
            </h1>

            <div
              className="mt-2 h-[3px] w-10 rounded-full"
              style={{ backgroundColor: ORANGE }}
            />

            <p className="mt-2 whitespace-nowrap font-mono text-[9px] font-semibold tracking-wide text-gray-500 sm:text-[10.5px] print:text-[10.5px]">
              {contract.contractNumber}
            </p>
          </div>

          {/* RIGHT: CLIENT + DETAILS */}
          <div className="min-w-0 justify-self-end">
            <div className="mb-3 flex items-center justify-end gap-2">
              <p
                className="text-[9px] font-extrabold uppercase tracking-[0.15em] sm:text-[10px] print:text-[10px]"
                style={{ color: NAVY }}
              >
                Client
              </p>
              <div
                className="h-4 w-[3px] shrink-0 rounded-full"
                style={{ backgroundColor: ORANGE }}
              />
            </div>

            <h2 className="break-words text-right text-xs font-extrabold leading-snug text-gray-900 text-sm print:text-sm">
              {contract.clientName}
            </h2>

            {contract.clientPhone && (
              <p className="mt-2 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">P:</span>{" "}
                {contract.clientPhone}
              </p>
            )}
            {contract.clientEmail && (
              <p className="mt-1 break-all leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">E:</span>{" "}
                {contract.clientEmail}
              </p>
            )}
            {contract.clientAddress && (
              <p className="mt-1 leading-relaxed text-gray-600 text-[10px] print:text-[10px]">
                <span className="font-bold text-gray-800">A:</span>{" "}
                {contract.clientAddress}
              </p>
            )}

            <div className="mt-3 grid grid-cols-[auto_auto] gap-x-2.5 gap-y-1.5 text-[9px] sm:gap-x-3.5 sm:text-[10px] print:gap-x-3.5 print:text-[10px]">
              <span className="font-bold text-gray-700">Type</span>
              <span className="text-right text-gray-600">
                {typeLabels[contract.type] ?? contract.type}
              </span>

              <span className="font-bold text-gray-700">Date</span>
              <span className="whitespace-nowrap text-right text-gray-600">
                {fmtDate(contract.contractDate)}
              </span>

              <span className="font-bold text-gray-700">Start</span>
              <span className="whitespace-nowrap text-right text-gray-600">
                {contract.startDate ? fmtDate(contract.startDate) : "—"}
              </span>

              <span className="font-bold text-gray-700">End</span>
              <span className="whitespace-nowrap text-right text-gray-600">
                {contract.endDate ? fmtDate(contract.endDate) : "—"}
              </span>

              {contract.contractValue != null && (
                <>
                  <span className="font-bold text-gray-700">Value</span>
                  <span className="text-right font-semibold text-gray-800">
                    {fmtMoney(contract.contractValue, currency)}
                  </span>
                </>
              )}
            </div>
          </div>
        </section>


        {/* TITLE */}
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
              Agreement:
            </p>
            <h3
              className="min-w-0 flex-1 text-sm font-bold leading-tight sm:text-base"
              style={{ color: NAVY }}
            >
              {contract.title}
            </h3>
          </div>
        </section>

        {/* CLAUSES */}
        <section className="mt-6 space-y-5">
          <Clause label="Scope of works" value={contract.scope} />
          <Clause label="Payment schedule" value={contract.paymentSchedule} />
          <Clause
            label="Warranty period"
            value={contract.warrantyPeriod}
          />
          <Clause
            label="Terms & conditions"
            value={contract.termsAndConditions}
          />
          <Clause label="Special clauses" value={contract.specialClauses} />
          <Clause label="Notes" value={contract.notes} />
        </section>

        {/* FLEXIBLE SPACING */}
        <div className="flex-1" />

        {/* SIGNATURES */}
        <section className="mt-12 grid grid-cols-2 gap-8 pb-8">
          <div>
            <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-wider text-gray-500">
              For {orgName}
            </p>
            <div className="border-b border-gray-400" />
            <p className="mt-2 text-center text-[9px] text-gray-400">
              Signature · Name · Date
            </p>
          </div>
          <div>
            <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-wider text-gray-500">
              For {contract.clientName}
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
