"use client"

export interface PdfChromeOptions {
  /** HTML rendered at the top of every page after the first. */
  continuationHeaderHtml?: string
  /** HTML rendered at the bottom of every page. Supports {{page}} and {{total}}. */
  footerHtmlTemplate?: string
}

/**
 * Exports a DOM element to a multi-page A4 PDF.
 *
 * The element's HTML is written into a new window where html2canvas + jsPDF
 * (loaded from CDN) render it. Rendering in a fresh window avoids issues with
 * the app's Tailwind v4 / oklch colors, and guarantees the Inter font.
 *
 * Page 1 is full-bleed. Continuation pages reserve a top band for
 * `continuationHeaderHtml` and every page reserves a bottom band for
 * `footerHtmlTemplate`, so long documents keep professional chrome.
 */
export async function exportElementToPdf(
  element: HTMLElement,
  filename: string,
  options?: PdfChromeOptions
): Promise<void> {
  if (typeof window === "undefined" || !element) {
    throw new Error("PDF export requires a browser environment.")
  }

  const innerHtml = element.innerHTML
  const elementClass = (element.className || "")
    .split(/\s+/)
    .filter(Boolean)
    .join(" ")
  const pdfFrame = window.open("", "_blank", "width=900,height=1100")

  if (!pdfFrame) {
    throw new Error("Could not open PDF window. Please allow popups.")
  }

  const cleanFilename = filename.endsWith(".pdf")
    ? filename
    : `${filename}.pdf`

  const optsJson = JSON.stringify({
    continuationHeaderHtml: options?.continuationHeaderHtml ?? null,
    footerHtmlTemplate: options?.footerHtmlTemplate ?? null,
  })

  return new Promise((resolve, reject) => {
    const messageHandler = (event: MessageEvent) => {
      if (event.data?.type === "PDF_SUCCESS") {
        window.removeEventListener("message", messageHandler)
        resolve()
      } else if (event.data?.type === "PDF_ERROR") {
        window.removeEventListener("message", messageHandler)
        reject(new Error(event.data.message || "PDF generation failed"))
      }
    }

    window.addEventListener("message", messageHandler)

    const checkClosed = setInterval(() => {
      if (pdfFrame.closed) {
        clearInterval(checkClosed)
        window.removeEventListener("message", messageHandler)
        reject(new Error("PDF window was closed"))
      }
    }, 500)

    pdfFrame.document.open()
    const baseUrl = window.location.origin
    pdfFrame.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${cleanFilename}</title>
          <meta charset="utf-8" />
          <base href="${baseUrl}/">
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @page { size: A4 portrait; margin: 0; }
            html, body {
              margin: 0;
              padding: 0;
              background-color: #ffffff;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            #pdf-container {
              width: 210mm;
              min-height: 297mm;
              box-sizing: border-box;
              background: #ffffff !important;
              margin: 0 auto;
              font-family: 'Inter', sans-serif;
            }
            #pdf-container, #pdf-container * {
              font-family: 'Inter', sans-serif !important;
            }
            #pdf-container [data-print-area] {
              min-height: 0 !important;
            }
            img { max-width: 100%; height: auto; }
          </style>
        </head>
        <body>
          <div id="pdf-container" class="${elementClass}">
            ${innerHtml}
          </div>
          <script src="https://cdn.jsdelivr.net/npm/html2canvas-pro@2.6.4/dist/html2canvas-pro.esm.js" type="module"></script>
          <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
          <script type="module">
            import html2canvas from 'https://cdn.jsdelivr.net/npm/html2canvas-pro@2.6.4/dist/html2canvas-pro.esm.js';
            var PDF_OPTS = ${optsJson};
            var HEADER_H = 14;
            var FOOTER_H = 12;
            var PAGE_H = 297;

            function sendMsg(type, message) {
              window.opener.postMessage({ type: type, message: message || '' }, '*');
            }

            function renderHtmlToImage(html, widthPx, done) {
              if (!html) { done(null); return; }
              var holder = document.createElement('div');
              holder.style.cssText = 'position:fixed;left:-10000px;top:0;width:' + widthPx + 'px;background:#ffffff;';
              holder.innerHTML = html;
              document.body.appendChild(holder);
              var h = Math.ceil(holder.scrollHeight);
              html2canvas(holder, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
                width: widthPx,
                height: h
              }).then(function(canvas) {
                var url = canvas.toDataURL('image/jpeg', 0.95);
                document.body.removeChild(holder);
                done({ data: url, ratio: canvas.height / canvas.width });
              }).catch(function(err) {
                document.body.removeChild(holder);
                done(null);
              });
            }

            function sliceCanvas(src, sy, sh) {
              var c = document.createElement('canvas');
              c.width = src.width;
              c.height = Math.max(1, Math.ceil(sh));
              c.getContext('2d').drawImage(src, 0, sy, src.width, sh, 0, 0, src.width, c.height);
              return c.toDataURL('image/jpeg', 0.95);
            }

            window.onload = function() {
              var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
              ready.then(function() {
                setTimeout(run, 300);
              });
            };

            function run() {
              var element = document.getElementById('pdf-container');
              var target = element.querySelector('[data-print-area]') || element;

              html2canvas(target, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
                width: 794,
                height: Math.ceil(target.scrollHeight)
              }).then(function(mainCanvas) {
                try {
                  var pxPerMm = mainCanvas.width / 210;
                  var totalPx = mainCanvas.height;
                  var PAGE_H = 297;
                  var capFirst = (PAGE_H - FOOTER_H) * pxPerMm;
                  var capNext = (PAGE_H - FOOTER_H - HEADER_H) * pxPerMm;

                  // Compute page slices: [sourceY, sourceHeight, destY]
                  var slices = [];
                  var offset = 0;
                  var pageCount = 0;
                  while (offset < totalPx) {
                    var cap = pageCount === 0 ? capFirst : capNext;
                    var h = Math.min(cap, totalPx - offset);
                    slices.push({
                      sy: offset,
                      sh: h,
                      dy: pageCount === 0 ? 0 : HEADER_H,
                      dh: h / pxPerMm
                    });
                    offset += h;
                    pageCount++;
                  }
                  if (pageCount === 0) { sendMsg('PDF_ERROR', 'Nothing to export'); window.close(); return; }

                  var footerTpl = PDF_OPTS.footerHtmlTemplate;
                  var headerHtml = PDF_OPTS.continuationHeaderHtml;

                  // Render footer once per page (page numbers baked in)
                  var footerImages = [];
                  var hi = 0;
                  function nextFooter() {
                    if (hi >= pageCount) { renderHeader(); return; }
                    var n = hi + 1;
                    var html = footerTpl
                      ? footerTpl.split('{{page}}').join(String(n)).split('{{total}}').join(String(pageCount))
                      : null;
                    renderHtmlToImage(html, 794, function(img) {
                      footerImages.push(img);
                      hi++;
                      nextFooter();
                    });
                  }
                  function renderHeader() {
                    renderHtmlToImage(headerHtml, 794, function(img) {
                      buildPdf(img);
                    });
                  }

                  function buildPdf(headerImg) {
                    var pdf = new window.jspdf.jsPDF({
                      unit: 'mm',
                      format: 'a4',
                      orientation: 'portrait',
                      compress: true
                    });

                    for (var p = 0; p < pageCount; p++) {
                      if (p > 0) pdf.addPage();
                      var s = slices[p];
                      var sliceUrl = sliceCanvas(mainCanvas, s.sy, s.sh);
                      pdf.addImage(sliceUrl, 'JPEG', 0, s.dy, 210, s.dh, undefined, 'FAST');

                      if (p > 0 && headerImg) {
                        var hh = 210 * headerImg.ratio;
                        pdf.addImage(headerImg.data, 'JPEG', 0, 0, 210, hh, undefined, 'FAST');
                      }
                      var f = footerImages[p];
                      if (f) {
                        var fh = 210 * f.ratio;
                        pdf.addImage(f.data, 'JPEG', 0, PAGE_H - fh, 210, fh, undefined, 'FAST');
                      }
                    }

                    pdf.save('${cleanFilename}');
                    sendMsg('PDF_SUCCESS');
                    window.close();
                  }

                  nextFooter();
                } catch (err) {
                  console.error(err);
                  sendMsg('PDF_ERROR', err && err.message ? err.message : 'PDF generation failed');
                  window.close();
                }
              }).catch(function(err) {
                console.error(err);
                sendMsg('PDF_ERROR', err && err.message ? err.message : 'PDF generation failed');
                window.close();
              });
            }
          </script>
        </body>
      </html>
    `)
    pdfFrame.document.close()
  })
}
