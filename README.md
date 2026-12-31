# KIRA LAB — Site vitrine Aero-Pastel OS

Site vitrine moderne (Next.js App Router + TypeScript + Tailwind CSS + Framer Motion) pour **KIRA LAB**, atelier indépendant de réparation électronique de haute précision et de modding de consoles.

---

## 1. Lancer le site en local

Ouvrez un terminal dans ce dossier et lancez :

```bash
npm install
npm run dev
```

Puis ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 2. Personnaliser vos textes directement sur le site (Éditeur intégré)

En mode local (`npm run dev`), un éditeur visuel **`Editeur_Textes.exe`** est intégré directement sur le site :

1. Cliquez sur le bouton **« Éditer »** dans la barre des tâches (ou sur le petit badge crayon d'une section).
2. Modifiez vos textes dans les 6 onglets (*Général*, *Accueil*, *Services*, *Process*, *Galerie*, *Contact*) : la page se met à jour **en direct**.
3. Cliquez sur **« Enregistrer »** pour sauvegarder vos modifications dans **`data/site-content.json`**.
4. Utilisez **« JSON »** pour télécharger une sauvegarde, ou l'icône de réinitialisation pour revenir aux textes d'origine (`data/site-content.default.json`).

> **Sécurité :** l'éditeur et ses routes `/api/editor/*` sont automatiquement désactivés en production (sur Vercel) pour que personne d'autre que vous ne puisse modifier votre site.

*(Vous pouvez aussi modifier directement `data/site-content.json` ou les types dans `lib/site-config.ts`.)*

> **Astuce galerie :** les cartes de `Projets_Labo.folder` utilisent des illustrations SVG vectorielles propres (`components/sections/ProjectVisual.tsx`). Vous pourrez les remplacer à tout moment par de vraies photos placées dans `public/`.

---

## 3. Activer l'envoi réel des e-mails (Resend)

Le formulaire `Contact_Express.exe` passe par la route API sécurisée **`app/api/contact/route.ts`** (validation `zod`, anti-spam honeypot, limite de débit).

1. Copiez le fichier `.env.example` et renommez la copie en **`.env.local`**.
2. Créez un compte gratuit sur [https://resend.com](https://resend.com) puis générez une **API Key**.
3. Renseignez vos valeurs dans `.env.local` :

```env
CONTACT_EMAIL=contact@kira-lab.example
RESEND_API_KEY=re_votre_vraie_cle_resend
RESEND_FROM_EMAIL="KIRA LAB <onboarding@resend.dev>"
```

> Tant que `RESEND_API_KEY` n'est pas configurée, le formulaire fonctionne en **mode aperçu local** (validation OK + message de confirmation + log dans le terminal serveur).

*(Un fallback SMTP optionnel avec `nodemailer` est également documenté en commentaire dans `.env.example`.)*

---

## 4. Mettre le site en ligne gratuitement sur Vercel

1. Envoyez ce dossier sur un dépôt **GitHub** (privé ou public).
2. Connectez-vous sur [https://vercel.com](https://vercel.com) avec votre compte GitHub.
3. Cliquez sur **Add New → Project**, puis sélectionnez votre dépôt `kira-lab`.
4. Dans **Environment Variables**, ajoutez `CONTACT_EMAIL`, `RESEND_API_KEY` et `RESEND_FROM_EMAIL`.
5. Cliquez sur **Deploy** : votre site sera en ligne en ~1 minute avec certificat HTTPS automatique.

---

## Conformité RGPD incluse

- Zéro tracker publicitaire et zéro cookie tiers chargé par défaut.
- Polices auto-hébergées via `next/font/google` (aucune requête client vers Google Fonts).
- Bandeau de préférences local (`Preferences_RGPD.cfg`) réouvrable depuis le footer.
- Pages légales dédiées : `/mentions-legales` et `/politique-confidentialite`.
