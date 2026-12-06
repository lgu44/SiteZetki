# Site de ZETKI — zetki.fr

Site du groupe rock nantais ZETKI : une page d’accueil (univers, clips, groupe, scène, écoute, contact), une page de mentions légales et un **kit presse PDF** généré automatiquement.

- Le site est construit avec [Eleventy](https://www.11ty.dev/) et publié gratuitement par **GitHub Pages**.
- Les **dates de concert** se mettent à jour via un formulaire, avec **[Pages CMS](https://pagescms.org)**, sans toucher au code.
- Chaque nuit, le site se reconstruit tout seul : un concert passé bascule automatiquement dans « Déjà joué ».
- À chaque publication, le **kit presse** (`/kit-presse-zetki.pdf`) est réimprimé avec les dates à jour et le QR code d’écoute.
- Aucun cookie, aucun traceur ; les polices sont hébergées sur le site ; les vidéos YouTube ne se chargent qu’au clic.

---

## 1. Mettre le site en ligne (une seule fois)

> GitHub Pages est gratuit pour un dépôt **public**. Pour un dépôt **privé**, il faut un abonnement GitHub payant (Pro). Rien de confidentiel n’est stocké ici : le contenu du dépôt est celui du site public.

1. **Activer GitHub Pages** : dans le dépôt, *Settings → Pages → Build and deployment → Source* : choisir **GitHub Actions**.
2. **Publier** : tout envoi sur la branche `main` lance la publication (onglet *Actions*, workflow « Publier le site », 2 à 3 minutes).
3. **Domaine personnalisé** : *Settings → Pages → Custom domain* : saisir `zetki.fr`, enregistrer.
4. **DNS chez Scaleway** (console Scaleway → *Domains and DNS* → zone `zetki.fr` → enregistrements) :

   | Type  | Nom  | Valeur               |
   |-------|------|----------------------|
   | A     | (vide / @) | 185.199.108.153 |
   | A     | (vide / @) | 185.199.109.153 |
   | A     | (vide / @) | 185.199.110.153 |
   | A     | (vide / @) | 185.199.111.153 |
   | AAAA  | (vide / @) | 2606:50c0:8000::153 |
   | AAAA  | (vide / @) | 2606:50c0:8001::153 |
   | AAAA  | (vide / @) | 2606:50c0:8002::153 |
   | AAAA  | (vide / @) | 2606:50c0:8003::153 |
   | CNAME | www  | lgu44.github.io.     |

   Supprimer au préalable les éventuels enregistrements A/AAAA « par défaut » de Scaleway sur la racine.
5. Quand GitHub l’indique (jusqu’à 24 h), cocher **Enforce HTTPS** dans *Settings → Pages*.

## 2. Ajouter ou modifier une date de concert

1. Aller sur **https://app.pagescms.org** et se connecter avec son compte GitHub. La première fois, installer l’application GitHub « Pages CMS » sur le compte `lgu44` et lui donner accès au dépôt `SiteZetki`.
2. Ouvrir le dépôt, puis **Concerts** → *Ajouter*.
3. Remplir : date, salle, ville ; facultatif : heure, lien de billetterie, précision.
4. **Enregistrer**. Le site et le kit presse sont republiés en 2 à 3 minutes.

- Un concert apparaît dans « En concert » jusqu’au jour J inclus, puis passe tout seul dans **Déjà joué** la nuit suivante.
- **Déjà joué (lieux sans date)** sert aux anciens concerts dont on n’a pas la date.
- Pour donner l’accès à un autre membre du groupe : l’inviter comme collaborateur du dépôt sur GitHub, ou l’inviter depuis Pages CMS.

## 3. Modifier les textes et le reste du contenu

**Tous les textes** du site, du kit presse, de la fiche pour les IA et des mentions légales sont réunis dans un seul fichier : **`src/_data/textes.yml`**, rangé dans l’ordre des écrans du site (menu, ouverture, univers, poème, clips, groupe, bio, line-up, influences, scène, écouter, contact, pied de page, descriptions des photos, kit presse…). Le mode d’emploi est en tête du fichier.

Pour le modifier directement sur GitHub : ouvrir le fichier, cliquer sur le crayon ✎, changer le texte à droite des « : », puis **Commit changes**. Le site et le kit presse se mettent à jour en une à deux minutes. Les espaces insécables avant « ? ! : ; » se placent toutes seules.

| Quoi | Où |
|------|----|
| Tous les textes, contacts, line-up, liens d’écoute, clips (titre, paroles, identifiant YouTube) | `src/_data/textes.yml` |
| Dates de concerts et lieux « Déjà joué » | Pages CMS (voir 2.) |
| Adresse du site, QR code du kit | `src/_data/site.json` |
| Mise en page du kit presse | `src/kit.njk` et `src/assets/css/kit.css` |
| Couleurs, polices, mise en page du site | `src/assets/css/site.css` (variables en haut du fichier) |
| Photos | `src/assets/img/` (deux tailles par photo : petite et grande) |

Le numéro de téléphone du contact groupe figure sur le site et dans le kit presse. Pour le retirer du site (il restera dans le kit), passer `afficher_telephone_sur_le_site` à `false` dans `src/_data/textes.yml`.

## 4. Référencement (Google, Bing, assistants IA)

Déjà en place dans le site :
- `robots.txt` ouvert à tous les robots (moteurs de recherche et robots des assistants IA) et `sitemap.xml` ;
- données structurées (schema.org `MusicGroup` : membres, label, ville, profils, concerts à venir) ;
- `/llms.txt` : fiche texte du groupe destinée aux IA, générée à partir de `src/_data/textes.yml` ;
- **IndexNow** : à chaque modification, Bing et les moteurs partenaires sont prévenus automatiquement (dernière étape du workflow). Le fichier `src/<clé>.txt` sert de preuve de propriété : ne pas le supprimer.

À faire une fois, à la main :
1. **Google Search Console** (search.google.com/search-console) : ajouter une propriété de type *Domaine* `zetki.fr`, copier l’enregistrement TXT `google-site-verification=…`, l’ajouter dans la zone DNS Scaleway (type TXT, nom vide), valider, puis envoyer le sitemap `https://zetki.fr/sitemap.xml`.
2. **Bing Webmaster Tools** (bing.com/webmasters) : se connecter et importer le site depuis Google Search Console, ou ajouter `zetki.fr` et le sitemap.
3. Mettre le lien `https://zetki.fr` partout où ZETKI existe déjà : Linktree, chaîne et descriptions YouTube, profils Spotify / Deezer / SoundCloud, réseaux sociaux, page artiste chez Fleuve Production, pages des salles et festivals.

## 5. Travailler en local (facultatif)

```bash
npm install
npm start                      # aperçu sur http://localhost:8080

# kit presse PDF
pip install -r scripts/requirements.txt
python -m playwright install chromium
npm run build && npm run kit   # → _site/kit-presse-zetki.pdf
```

## 6. Reste à compléter

Rien pour l’instant : textes, crédits et mentions légales sont à jour.

## Licences

Polices Jost et Instrument Serif : SIL Open Font License (fichiers `OFL-*.txt` dans `src/assets/fonts/`). Textes, photos et logo : © ZETKI, tous droits réservés.
