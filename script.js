// =========================================================
// Portfolio David Cernusca – Funktionen
// 1. Projekte anzeigen   2. Design wechseln (hell/dunkel)
// 3. Handy-Menü          4. Aktiven Menüpunkt markieren
// =========================================================

// ---------- 1. Projekte ----------
// Neues Projekt? Einfach einen weiteren Eintrag in diese Liste schreiben.
// "link" kann leer bleiben, dann wird kein Link angezeigt.
const projekte = [
  {
    titel: "Portfolio-Website",
    status: "Fertig",
    text: "Diese Website. Umgesetzt mit HTML, CSS und JavaScript ohne Framework, " +
          "mit hellem und dunklem Design und angepasst für Handy und PC.",
    technik: ["HTML", "CSS", "JavaScript"],
    link: "",
    linkText: ""
  },
  {
    titel: "Kurzvideo",
    status: "Fertig",
    text: "Ein kurzes Video, das ich mit Freunden aufgenommen und anschließend " +
          "selbst geschnitten habe.",
    technik: ["Videobearbeitung", "Schnitt"],
    link: "",              // hier den Link zum Video eintragen
    linkText: "Video ansehen"
  }
];

const projektListe = document.getElementById("projektListe");

projekte.forEach(function (projekt) {
  const karte = document.createElement("article");
  karte.className = "karte";

  // Kopf mit Titel und Status
  const kopf = document.createElement("div");
  kopf.className = "karten-kopf";

  const titel = document.createElement("h3");
  titel.textContent = projekt.titel;

  const status = document.createElement("span");
  status.className = "status" + (projekt.status === "Fertig" ? " status-fertig" : "");
  status.textContent = projekt.status;

  kopf.append(titel, status);

  // Beschreibung
  const text = document.createElement("p");
  text.textContent = projekt.text;

  // Verwendete Technik als kleine Marken
  const marken = document.createElement("ul");
  marken.className = "marken";
  projekt.technik.forEach(function (name) {
    const marke = document.createElement("li");
    marke.textContent = name;
    marken.appendChild(marke);
  });

  karte.append(kopf, text, marken);

  // Link nur anzeigen, wenn einer eingetragen ist
  if (projekt.link) {
    const link = document.createElement("a");
    link.className = "karten-link";
    link.href = projekt.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = projekt.linkText + " →";
    karte.appendChild(link);
  }

  projektListe.appendChild(karte);
});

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

// ---------- 4. Aktiven Menüpunkt markieren ----------
// Beobachtet, welcher Abschnitt gerade im Bild ist, und hebt den passenden Link hervor.
const menueLinks = navigation.querySelectorAll("a");

const beobachter = new IntersectionObserver(function (eintraege) {
  eintraege.forEach(function (eintrag) {
    if (!eintrag.isIntersecting) return;
    menueLinks.forEach(function (link) {
      link.classList.toggle("aktiv", link.getAttribute("href") === "#" + eintrag.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach(function (abschnitt) {
  beobachter.observe(abschnitt);
});

// Jahr in der Fußzeile automatisch aktuell halten
document.getElementById("jahr").textContent = new Date().getFullYear();