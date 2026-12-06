// ZETKI — petits comportements du site (aucun traceur, aucun cookie).

// En-tête fixe et bouton « haut de page »
(function () {
  const entete = document.querySelector(".entete");
  const haut = document.querySelector(".haut");
  const hero = document.querySelector(".hero");
  function majDefilement() {
    const y = window.scrollY;
    if (entete) entete.classList.toggle("est-compact", !hero || y > 60);
    if (haut) haut.classList.toggle("est-visible", y > (hero ? hero.offsetHeight * 0.8 : 400));
  }
  window.addEventListener("scroll", majDefilement, { passive: true });
  window.addEventListener("resize", majDefilement);
  majDefilement();
})();

// Dernier écran : la hauteur du pied de page est mesurée en direct,
// pour que la séquence Contact et le pied de page tiennent ensemble dans l'écran.
(function () {
  const pied = document.querySelector(".pied");
  if (!pied || !document.querySelector(".contact")) return;
  const maj = () => document.documentElement.style.setProperty("--pied-h", pied.offsetHeight + "px");
  maj();
  if ("ResizeObserver" in window) new ResizeObserver(maj).observe(pied);
  else window.addEventListener("resize", maj);
})();

// Menu mobile
(function () {
  const bouton = document.querySelector(".nav__bouton");
  const nav = document.getElementById("nav");
  if (!bouton || !nav) return;
  const fermer = nav.querySelector(".nav__fermer");

  function ouvrir() {
    nav.classList.add("est-ouvert");
    bouton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    (fermer || nav.querySelector("a")).focus();
  }
  function refermer() {
    nav.classList.remove("est-ouvert");
    bouton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    bouton.focus();
  }
  bouton.addEventListener("click", ouvrir);
  if (fermer) fermer.addEventListener("click", refermer);
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a") && nav.classList.contains("est-ouvert")) refermer();
  });
  nav.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("est-ouvert")) refermer();
  });
})();

// Clips : la vidéo YouTube ne se charge qu'au clic (youtube-nocookie.com, pas de cookie avant).
document.querySelectorAll("[data-youtube]").forEach((lien) => {
  lien.addEventListener("click", (e) => {
    e.preventDefault();
    const id = lien.dataset.youtube;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    iframe.title = `Clip de ZETKI : ${lien.dataset.titre || ""}`;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    const cadre = document.createElement("div");
    cadre.className = "clip__media";
    cadre.appendChild(iframe);
    lien.replaceWith(cadre);
    iframe.focus();
  });
});
