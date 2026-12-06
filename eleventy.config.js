import { load as chargerYaml } from "js-yaml";
import QRCode from "qrcode";

// Date du jour à Nantes, au format AAAA-MM-JJ (le site est reconstruit chaque nuit).
function aujourdhui() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" }).format(new Date());
}

// Accepte une date YAML (objet Date) ou un texte "2027-03-14" et renvoie "2027-03-14".
function isoJour(valeur) {
  if (!valeur) return "";
  if (valeur instanceof Date) return valeur.toISOString().slice(0, 10);
  return String(valeur).trim().slice(0, 10);
}

const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JOURS = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yml,yaml", (contenu) => chargerYaml(contenu) ?? []);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  // Clé IndexNow (Bing et moteurs partenaires) : fichier public, voir README
  eleventyConfig.addPassthroughCopy({ "src/c77ed39a176743b60ca446fbf156c1a9.txt": "c77ed39a176743b60ca446fbf156c1a9.txt" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/favicon-32.png": "favicon.png" });

  // Concerts à venir (aujourd'hui inclus), du plus proche au plus lointain.
  eleventyConfig.addFilter("aVenir", (concerts) => {
    const jour = aujourdhui();
    return (concerts || [])
      .map((c) => ({ ...c, date: isoJour(c.date) }))
      .filter((c) => c.date && c.salle && c.date >= jour)
      .sort((a, b) => a.date.localeCompare(b.date));
  });

  // « Déjà joué » : concerts passés (du plus récent au plus ancien) puis lieux historiques, sans doublon.
  eleventyConfig.addFilter("dejaJoue", (concerts, lieux) => {
    const jour = aujourdhui();
    const passes = (concerts || [])
      .map((c) => ({ ...c, date: isoJour(c.date) }))
      .filter((c) => c.date && c.salle && c.date < jour)
      .sort((a, b) => b.date.localeCompare(a.date));
    const vus = new Set();
    return [...passes, ...(lieux || [])].filter((l) => {
      const cle = String(l.salle || "").trim().toLowerCase();
      if (!cle || vus.has(cle)) return false;
      vus.add(cle);
      return true;
    });
  });

  eleventyConfig.addFilter("dateCourte", (iso) => {
    const [a, m, j] = isoJour(iso).split("-").map(Number);
    if (!a) return "";
    const d = new Date(Date.UTC(a, m - 1, j));
    return `${JOURS[d.getUTCDay()]} ${j} ${MOIS[m - 1]} ${a}`;
  });

  eleventyConfig.addFilter("isoJour", isoJour);
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("annee", () => new Date().getFullYear());

  // Typographie française pour les textes de textes.yml : échappe le HTML, puis met
  // une espace insécable devant ? ! : ; » et après « (on peut écrire avec des espaces normales).
  eleventyConfig.addNunjucksFilter("typo", function (texte) {
    const html = String(texte ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/[  ]+([?!:;»])/g, "&nbsp;$1")
      .replace(/«[  ]+/g, "«&nbsp;");
    return this.env.getFilter("safe")(html);
  });

  // QR code vectoriel (SVG) généré au moment de la construction.
  eleventyConfig.addAsyncShortcode("qrcode", async (texte, couleur = "#0F0F0D", fond = "#FFFFFF") => {
    return QRCode.toString(texte, {
      type: "svg",
      errorCorrectionLevel: "M",
      margin: 2,
      color: { dark: couleur, light: fond },
    });
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "html", "md"],
    htmlTemplateEngine: "njk",
  };
}
