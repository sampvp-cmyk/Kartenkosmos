// Gemeinsamer Hell/Dunkel-Modus für alle Kartenkosmos-Apps.
// Gespeichert wird "auto", "light" oder "dark"; <html data-theme> bekommt immer "light" oder "dark".
(function () {
  var KEY = "kartenkosmos-theme";
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function get() {
    try { return localStorage.getItem(KEY) || "auto"; } catch (e) { return "auto"; }
  }

  function apply() {
    var mode = get();
    var dark = mode === "dark" || (mode === "auto" && (!media || media.matches));
    var root = document.documentElement;
    root.setAttribute("data-theme", dark ? "dark" : "light");
    root.style.colorScheme = dark ? "dark" : "light";
    // Statusleiste in der Home-Bildschirm-App an die Hintergrundfarbe anpassen
    var meta = document.querySelector('meta[name="theme-color"]');
    var bg = getComputedStyle(root).getPropertyValue("--bg").trim();
    if (meta && bg) meta.setAttribute("content", bg);
  }

  function set(mode) {
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    apply();
  }

  // Zoomen mit zwei Fingern: standardmäßig gesperrt wie bisher, einschaltbar im Startmenü (gilt für alle Spiele)
  var ZKEY = "kartenkosmos-zoom", vp = document.querySelector('meta[name="viewport"]'), vpStart = vp ? vp.getAttribute("content") : "";
  function zoomGet() { try { return localStorage.getItem(ZKEY) === "1"; } catch (e) { return false; } }
  function zoomApply() {
    if (!vp) return;
    vp.setAttribute("content", zoomGet() ? vpStart.replace(/,?\s*(maximum-scale|user-scalable)=[^,]*/g, "") : vpStart);
  }
  function zoomSet(on) {
    try { localStorage.setItem(ZKEY, on ? "1" : "0"); } catch (e) {}
    zoomApply();
  }

  apply(); zoomApply();
  if (media && media.addEventListener) media.addEventListener("change", apply);
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); if (e.key === ZKEY) zoomApply(); });
  // beim Zurückkehren aus dem Startmenü (Seiten-Cache) neu anwenden
  window.addEventListener("pageshow", function () { apply(); zoomApply(); });
  window.kkTheme = { get: get, set: set, zoomGet: zoomGet, zoomSet: zoomSet };
})();
