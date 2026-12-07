// =========================================================
// Portfolio David Cernusca – Funktionen
// 1. Projekte anzeigen   2. Design wechseln (hell/dunkel)
// 3. Handy-Menü          4. Aktiven Menüpunkt markieren
// =========================================================

// ---------- 2. Design wechseln ----------
const designKnopf = document.getElementById("designKnopf");

function aktuellesDesign() {
  const gewaehlt = document.documentElement.getAttribute("data-theme");
  if (gewaehlt) return gewaehlt;
  // nichts gewählt: Einstellung des Geräts verwenden
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

designKnopf.addEventListener("click", function () {
  const neu = aktuellesDesign() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", neu);
  try {
    localStorage.setItem("design", neu);   // Auswahl für den nächsten Besuch merken
  } catch (fehler) {
    // Speichern nicht möglich (z. B. privates Fenster) – die Seite funktioniert trotzdem
  }
});

// ---------- 3. Handy-Menü ----------
const menueKnopf = document.getElementById("menueKnopf");
const navigation = document.getElementById("navigation");

menueKnopf.addEventListener("click", function () {
  const offen = navigation.classList.toggle("offen");
  menueKnopf.setAttribute("aria-expanded", offen);
});

// Menü schließen, sobald ein Link angeklickt wurde
navigation.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("offen");
    menueKnopf.setAttribute("aria-expanded", "false");
  });
});

// Jahr in der Fußzeile automatisch aktuell halten
document.getElementById("jahr").textContent = new Date().getFullYear();