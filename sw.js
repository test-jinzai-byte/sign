// 一度開けば通信がなくても使えるようにする。通信できるときは常に最新版を取り直す。
const CACHE = "denshi-sign";
const FILES = ["./", "index.html", "icon.png", "pdfjs/pdf.min.js", "pdfjs/pdf.worker.min.js", "pdfjs/cmaps/78-EUC-H.bcmap", "pdfjs/cmaps/78-EUC-V.bcmap", "pdfjs/cmaps/78-H.bcmap", "pdfjs/cmaps/78-RKSJ-H.bcmap", "pdfjs/cmaps/78-RKSJ-V.bcmap", "pdfjs/cmaps/78-V.bcmap", "pdfjs/cmaps/78ms-RKSJ-H.bcmap", "pdfjs/cmaps/78ms-RKSJ-V.bcmap", "pdfjs/cmaps/83pv-RKSJ-H.bcmap", "pdfjs/cmaps/90ms-RKSJ-H.bcmap", "pdfjs/cmaps/90ms-RKSJ-V.bcmap", "pdfjs/cmaps/90msp-RKSJ-H.bcmap", "pdfjs/cmaps/90msp-RKSJ-V.bcmap", "pdfjs/cmaps/90pv-RKSJ-H.bcmap", "pdfjs/cmaps/90pv-RKSJ-V.bcmap", "pdfjs/cmaps/Add-H.bcmap", "pdfjs/cmaps/Add-RKSJ-H.bcmap", "pdfjs/cmaps/Add-RKSJ-V.bcmap", "pdfjs/cmaps/Add-V.bcmap", "pdfjs/cmaps/Adobe-Japan1-0.bcmap", "pdfjs/cmaps/Adobe-Japan1-1.bcmap", "pdfjs/cmaps/Adobe-Japan1-2.bcmap", "pdfjs/cmaps/Adobe-Japan1-3.bcmap", "pdfjs/cmaps/Adobe-Japan1-4.bcmap", "pdfjs/cmaps/Adobe-Japan1-5.bcmap", "pdfjs/cmaps/Adobe-Japan1-6.bcmap", "pdfjs/cmaps/Adobe-Japan1-UCS2.bcmap", "pdfjs/cmaps/CNS-EUC-H.bcmap", "pdfjs/cmaps/CNS-EUC-V.bcmap", "pdfjs/cmaps/EUC-H.bcmap", "pdfjs/cmaps/EUC-V.bcmap", "pdfjs/cmaps/Ext-H.bcmap", "pdfjs/cmaps/Ext-RKSJ-H.bcmap", "pdfjs/cmaps/Ext-RKSJ-V.bcmap", "pdfjs/cmaps/Ext-V.bcmap", "pdfjs/cmaps/GB-EUC-H.bcmap", "pdfjs/cmaps/GB-EUC-V.bcmap", "pdfjs/cmaps/GBK-EUC-H.bcmap", "pdfjs/cmaps/GBK-EUC-V.bcmap", "pdfjs/cmaps/GBKp-EUC-H.bcmap", "pdfjs/cmaps/GBKp-EUC-V.bcmap", "pdfjs/cmaps/GBT-EUC-H.bcmap", "pdfjs/cmaps/GBT-EUC-V.bcmap", "pdfjs/cmaps/GBTpc-EUC-H.bcmap", "pdfjs/cmaps/GBTpc-EUC-V.bcmap", "pdfjs/cmaps/GBpc-EUC-H.bcmap", "pdfjs/cmaps/GBpc-EUC-V.bcmap", "pdfjs/cmaps/H.bcmap", "pdfjs/cmaps/Hankaku.bcmap", "pdfjs/cmaps/Hiragana.bcmap", "pdfjs/cmaps/KSC-EUC-H.bcmap", "pdfjs/cmaps/KSC-EUC-V.bcmap", "pdfjs/cmaps/KSCpc-EUC-H.bcmap", "pdfjs/cmaps/KSCpc-EUC-V.bcmap", "pdfjs/cmaps/Katakana.bcmap", "pdfjs/cmaps/NWP-H.bcmap", "pdfjs/cmaps/NWP-V.bcmap", "pdfjs/cmaps/RKSJ-H.bcmap", "pdfjs/cmaps/RKSJ-V.bcmap", "pdfjs/cmaps/Roman.bcmap", "pdfjs/cmaps/UniJIS-UCS2-H.bcmap", "pdfjs/cmaps/UniJIS-UCS2-HW-H.bcmap", "pdfjs/cmaps/UniJIS-UCS2-HW-V.bcmap", "pdfjs/cmaps/UniJIS-UCS2-V.bcmap", "pdfjs/cmaps/UniJIS-UTF16-H.bcmap", "pdfjs/cmaps/UniJIS-UTF16-V.bcmap", "pdfjs/cmaps/UniJIS-UTF32-H.bcmap", "pdfjs/cmaps/UniJIS-UTF32-V.bcmap", "pdfjs/cmaps/UniJIS-UTF8-H.bcmap", "pdfjs/cmaps/UniJIS-UTF8-V.bcmap", "pdfjs/cmaps/UniJIS2004-UTF16-H.bcmap", "pdfjs/cmaps/UniJIS2004-UTF16-V.bcmap", "pdfjs/cmaps/UniJIS2004-UTF32-H.bcmap", "pdfjs/cmaps/UniJIS2004-UTF32-V.bcmap", "pdfjs/cmaps/UniJIS2004-UTF8-H.bcmap", "pdfjs/cmaps/UniJIS2004-UTF8-V.bcmap", "pdfjs/cmaps/UniJISPro-UCS2-HW-V.bcmap", "pdfjs/cmaps/UniJISPro-UCS2-V.bcmap", "pdfjs/cmaps/UniJISPro-UTF8-V.bcmap", "pdfjs/cmaps/UniJISX0213-UTF32-H.bcmap", "pdfjs/cmaps/UniJISX0213-UTF32-V.bcmap", "pdfjs/cmaps/UniJISX02132004-UTF32-H.bcmap", "pdfjs/cmaps/UniJISX02132004-UTF32-V.bcmap", "pdfjs/cmaps/V.bcmap", "pdfjs/cmaps/WP-Symbol.bcmap"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
