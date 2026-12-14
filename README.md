# Portail officiel — Mairie de N'Djamena

Site institutionnel de la Commune de la Ville de N'Djamena (Tchad) : présentation de la municipalité, page du Maire, fiches des services municipaux, projets cartographiés, actualités, publications officielles, galerie, espace citoyen avec suivi des demandes, et espace d'administration sécurisé.

> **Contenus provisoires.** Aucune identité, biographie, statistique ou donnée de projet n'a été inventée. Tous les contenus en attente de validation officielle sont signalés à l'écran (étiquettes « Exemple », « Démonstration », « Coordonnées provisoires », « À fournir par le Cabinet »…) et se remplacent depuis l'administration. Voir [Contenus à remplacer](#contenus-à-remplacer-avant-la-mise-en-ligne).

---

## Sommaire

1. [Pile technique](#pile-technique)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Lancement](#lancement)
5. [Administration et rôles](#administration-et-rôles)
6. [Personnaliser le logo, les photos et les textes](#personnaliser-le-logo-les-photos-et-les-textes)
7. [Déploiement](#déploiement)
8. [Sécurité](#sécurité)
9. [Structure du projet](#structure-du-projet)
10. [Contenus à remplacer avant la mise en ligne](#contenus-à-remplacer-avant-la-mise-en-ligne)

---

## Pile technique

| Domaine | Choix |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Components, Server Actions), React 19, TypeScript |
| Style | Tailwind CSS 3, charte dérivée du logo (bleu `#124091`, vert `#21A039`), police Times New Roman (repli Tinos auto-hébergé) |
| Animations | Framer Motion — désactivées automatiquement si `prefers-reduced-motion` |
| Données | PostgreSQL 14+ via Prisma 6 |
| Authentification | Sessions JWT signées (jose) en cookie `httpOnly`, mots de passe bcrypt |
| Cartographie | Leaflet + fonds OpenStreetMap (aucune clé d'API) |
| Images | `next/image` (AVIF/WebP), téléversements ré-encodés en WebP par sharp |

## Installation

Prérequis : **Node.js 20 ou 22**, **npm**, **PostgreSQL 14+**.

```bash
git clone <url-du-dépôt> mairie-ndjamena
cd mairie-ndjamena
npm install
cp .env.example .env          # puis compléter les valeurs (voir ci-dessous)
```

Créer la base de données (exemple en local) :

```bash
sudo -u postgres psql -c "CREATE USER mairie WITH PASSWORD 'mairie';"
sudo -u postgres psql -c "CREATE DATABASE mairie_ndjamena OWNER mairie;"
```

Appliquer le schéma puis charger les données initiales :

```bash
npm run db:migrate   # prisma migrate deploy
npm run db:seed      # compte administrateur, organigramme, fiches services, contenus d'exemple
```

Le script de peuplement est **idempotent** : il peut être relancé sans dupliquer les données ni écraser les contenus modifiés dans l'administration.

## Configuration

Toutes les variables se trouvent dans `.env` (modèle : `.env.example`).

| Variable | Rôle |
| --- | --- |
| `DATABASE_URL` | Chaîne de connexion PostgreSQL |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (sitemap, balises Open Graph, liens canoniques) |
| `AUTH_SECRET` | Clé de signature des sessions, **32 caractères minimum**. Générer : `openssl rand -base64 48` |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | Premier compte Super-administrateur créé par `db:seed` |
| `UPLOAD_DIR` | Dossier de stockage des fichiers téléversés (défaut `./storage/uploads`) |

⚠️ Changez le mot de passe du compte initial dès la première connexion (menu **Mon mot de passe**).

## Lancement

```bash
npm run dev        # développement — http://localhost:3000
npm run build      # build de production (génère le client Prisma)
npm start          # serveur de production
npm run typecheck  # vérification TypeScript
```

Autres commandes : `npm run db:migrate:dev` (créer une migration après modification de `prisma/schema.prisma`), `npm run db:reset` (⚠️ efface la base et la repeuple).

## Administration et rôles

Espace : **`/admin`** (non indexé par les moteurs de recherche).

| Rôle | Peut gérer |
| --- | --- |
| **Super-administrateur** | Tout, y compris les comptes et les rôles |
| **Administrateur** | Tous les contenus, demandes citoyennes, paramètres, page du Maire, lettre d'information |
| **Éditeur** | Actualités, communiqués, publications, projets, galerie, services, lettre d'information |
| **Agent** | Traitement des demandes citoyennes uniquement |

Fonctions disponibles : tableau de bord (statistiques), actualités/communiqués/discours (éditeur Markdown avec aperçu, mise à la une, programmation), publications PDF, projets (carte, avancement, photos avant/après), galerie, fiches services, organigramme, page du Maire, coordonnées et chiffres clés, demandes citoyennes (statut, réponse publique, note interne), abonnés à la lettre d'information (export CSV), utilisateurs, journal d'audit.

Les **chiffres clés** de la page d'accueil ne sont affichés que s'ils ont été saisis dans *Coordonnées & chiffres* (avec leur source) ; les autres compteurs sont calculés à partir des contenus publiés.

## Personnaliser le logo, les photos et les textes

- **Logo** : remplacer `public/brand/logo-mairie-ndjamena.png` (PNG carré, fond transparent, 512 px conseillé) ou changer le chemin `brand.logo` dans `src/config/site.ts`. Les favicons sont `src/app/icon.png` et `src/app/apple-icon.png` (régénérables avec `node scripts/prepare-logo.mjs <image>`).
- **Nom, devise, menu** : `src/config/site.ts`.
- **Photographies du site** : `src/config/images.ts` (chemin, texte alternatif, légende, auteur, licence). Toute photo ajoutée doit y être créditée : la page `/credits` est générée à partir de ce fichier. Pour optimiser de nouvelles sources : `node scripts/optimize-images.mjs <dossier-source>` (après avoir adapté la liste `jobs`).
- **Image de partage social** : `public/images/og-default.jpg` (1200 × 630).
- **Palette et typographie** : `tailwind.config.ts` et `src/styles/globals.css` — voir `docs/DIRECTION-ARTISTIQUE.md`.

## Déploiement

### Serveur (VPS) avec Node.js

```bash
npm ci
npm run db:migrate
npm run db:seed          # première installation uniquement
npm run build
npm start                # ou via PM2 / systemd, PORT=3000 par défaut
```

Points d'attention :

1. **La base de données doit être accessible pendant `npm run build`** : plusieurs pages publiques sont pré-générées puis régénérées périodiquement (ISR) ; toute modification dans l'administration les invalide immédiatement.
2. **`UPLOAD_DIR` doit être un stockage persistant** et sauvegardé (images et PDF téléversés). Les fichiers sont servis par la route `/media/…`.
3. Placer un reverse-proxy (Nginx, Caddy) devant Node avec **HTTPS obligatoire** (le cookie de session est `Secure` en production) et une limite de taille de requête d'au moins 12 Mo.
4. Sauvegarder régulièrement PostgreSQL (`pg_dump`) et le dossier `UPLOAD_DIR`.

Exemple Nginx minimal :

```nginx
server {
  server_name www.mairie-ndjamena.td;
  client_max_body_size 12m;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

### Plateformes gérées (Vercel, Render, Railway…)

Possible avec une base PostgreSQL gérée. Sur les plateformes sans disque persistant (Vercel), les téléversements doivent être déplacés vers un stockage objet (S3 ou équivalent) en adaptant `src/lib/upload.ts`.

### Limitation de débit

La protection contre les abus (connexion, formulaires) est conservée en mémoire : elle convient à une instance unique. Pour plusieurs instances, la brancher sur Redis dans `src/lib/rate-limit.ts`.

## Sécurité

- Mots de passe hachés (bcrypt, 12 tours) ; politique de mot de passe fort ; temps de réponse constant sur l'échec de connexion.
- Sessions JWT signées de 8 h en cookie `httpOnly`, `SameSite=Lax`, `Secure` en production ; middleware protégeant `/admin`.
- Contrôle d'accès par rôle vérifié côté serveur sur chaque page et chaque action ; journal d'audit.
- Validation de toutes les entrées (zod) ; requêtes paramétrées (Prisma) ; rendu Markdown sans HTML brut ni liens `javascript:`.
- Formulaires publics : champ piège anti-robots, limitation de débit, suivi des demandes exigeant référence **et** adresse électronique.
- Téléversements : images ré-encodées (suppression des métadonnées et contenus malveillants), PDF vérifiés par signature, noms de fichiers aléatoires, protection contre la traversée de répertoires.
- Export CSV protégé contre l'injection de formules ; en-têtes de sécurité HTTP (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS). Une politique CSP stricte reste à définir selon l'hébergement retenu.

## Structure du projet

```
prisma/                 schéma, migrations, données initiales
public/brand/           logo
public/images/          photographies optimisées (WebP)
scripts/                préparation du logo et optimisation des photos
src/app/(site)/         pages publiques
src/app/admin/          espace d'administration
src/components/         composants (layout, motion, site, admin, ui)
src/config/             identité, menu, photographies et crédits
src/lib/                accès aux données, authentification, actions serveur, utilitaires
storage/uploads/        fichiers téléversés (non versionnés)
docs/                   direction artistique, logo source
```

## Contenus à remplacer avant la mise en ligne

| Élément | Où le modifier |
| --- | --- |
| Portrait, biographie, parcours, vision et message du Maire (nom déjà renseigné : Senoussi Hassana) | Admin › Le Maire |
| Adresse, téléphones, courriel, horaires, réseaux sociaux | Admin › Coordonnées & chiffres |
| Chiffres clés (population, superficie…) avec leur source | Admin › Coordonnées & chiffres |
| Projets de démonstration (`demo-…`) | Admin › Projets — à supprimer ou remplacer |
| Actualités d'exemple (`exemple-…`) et publications d'exemple | Admin › Actualités / Publications |
| Fiches services (délais, tarifs, pièces) marquées « provisoire » | Admin › Services — décocher « contenu provisoire » après validation |
| Organigramme (intitulés des directions et services) | Admin › Organigramme |
| Mentions légales (directeur de publication, hébergeur) | `src/app/(site)/mentions-legales/page.tsx` |

Les photographies actuelles proviennent de Wikimedia Commons et Flickr sous licences libres (crédits sur `/credits`). Elles peuvent être remplacées par des photographies officielles de la Mairie.
