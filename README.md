# FANGA GROUP — Site vitrine (Next.js 16, App Router, TypeScript, Tailwind v4)

## Installation et lancement
```bash
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Où modifier le contenu
| Quoi | Fichier |
|---|---|
| Coordonnées, horaires, 4 chiffres de réassurance (`// TODO: valeur réelle`) | `src/data/company.ts` |
| 6 prestations | `src/data/services.ts` |
| Réalisations (images dans `public/realisations/`) | `src/data/projects.ts` |
| Mentions légales / confidentialité (à compléter) | `src/app/mentions-legales`, `src/app/politique-de-confidentialite` |

Les chiffres restent signalés « valeur d'exemple » à l'écran tant que `confirmed: false`.

## Déploiement sur Vercel
1. Poussez le dossier sur un dépôt GitHub.
2. vercel.com → **Add New… → Project** → importez le dépôt (framework Next.js détecté, aucun réglage de build).
3. **Settings → Environment Variables** : ajoutez celles de `.env.example` (au minimum `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`), puis **Deploy**.
4. **E-mail Resend** : sur resend.com, ajoutez et vérifiez votre domaine (enregistrements DNS SPF/DKIM), puis renseignez `RESEND_FROM="FANGA GROUP <devis@votre-domaine>"`. Sans domaine vérifié, Resend n'envoie qu'à l'adresse du compte Resend.
5. **Nom de domaine** : Project → **Settings → Domains → Add** → saisissez `www.votre-domaine.ci`.
   - Chez votre registrar, créez `CNAME www → cname.vercel-dns.com` (ou la valeur affichée par Vercel) et, pour le domaine nu, un enregistrement `A @ → 76.76.21.21`.
   - Attendez la validation (quelques minutes à 48 h) : le HTTPS est automatique.
   - Mettez `NEXT_PUBLIC_SITE_URL` à l'URL finale et redéployez.
6. Après mise en ligne : soumettez `https://votre-domaine/sitemap.xml` dans Google Search Console, et testez l'envoi d'un devis réel.
7. Option anti-spam renforcé : Vercel → Firewall → règle de limitation de débit sur `/api/devis`.

## À fournir par FANGA GROUP
- Logo (SVG/PNG fond transparent) et charte exacte si différente.
- Photos réelles de chantiers (min. 1600 px de large) + pour chaque projet : titre, commune, description technique, catégorie.
- Chiffres réels : années d'expérience, projets réalisés, délai de réponse, etc.
- Garanties, assurances, certifications éventuelles (rien n'est affiché sans confirmation).
- Horaires d'ouverture.
- Liens Facebook, TikTok, fiche Google Business Profile.
- Position GPS exacte du siège (carte approximative actuellement : `mapCenter` dans `company.ts`).
- Informations légales : forme juridique, RCCM, compte contribuable, directeur de publication, hébergeur.
- Domaine choisi, accès DNS, compte Resend, identifiant GA4 (facultatif).
