// Static exports include both translations. Select one before the first paint.
export function LanguageInit() {
  return (
    <script dangerouslySetInnerHTML={{ __html: `
      (function () {
        var lang;
        try { lang = localStorage.getItem("gallery-lang"); } catch {}
        if (lang !== "zh" && lang !== "en") {
          lang = /^zh/i.test(navigator.language) ? "zh" : "en";
        }
        document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
      })();
    ` }} />
  );
}

export function toggleLang() {
  const root = document.documentElement;
  const lang = root.lang === "en" ? "zh" : "en";
  root.lang = lang === "zh" ? "zh-CN" : "en";
  try {
    localStorage.setItem("gallery-lang", lang);
  } catch {
    // The current page can still switch languages when storage is disabled.
  }
}

export function T({ zh, en }: { zh: string; en: string }) {
  return (
    <>
      <span data-lang="zh" className="font-display">{zh}</span>
      <span data-lang="en">{en}</span>
    </>
  );
}
