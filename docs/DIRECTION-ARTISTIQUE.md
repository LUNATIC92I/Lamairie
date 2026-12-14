# Charte graphique — dérivée du logo de la Commune

## Principe

Toute l'identité visuelle du portail découle du **logo officiel de la Commune de la Ville de N'Djamena** : ses couleurs, ses formes et ses symboles. Le site doit se lire comme le prolongement du sceau : institutionnel, net, moderne.

## Couleurs (relevées sur le logo)

| Rôle | Nom | Hex | Origine dans le logo | Usage |
| --- | --- | --- | --- | --- |
| Principale | Bleu Commune | `#124091` | Anneau du sceau, porte, inscriptions | Titres, navigation, boutons principaux, grands aplats (`royal-*`) |
| Secondaire | Vert terre | `#21A039` | Terre sous la vague | Accents, surtitres, appels à l'action (`leaf-*`) |
| Fond | Blanc / brume | `#FFFFFF` / `#F5F8FC` | Fond du sceau | Fonds de page et cartes (`mist`) |
| Texte | Encre | `#0B1B33` | — | Texte courant (`ink`) |
| Signalétique | Ambre | `#8A5300` sur `#FDF0D5` | — | **Uniquement** les mentions « contenu provisoire » (`amber-*`) |

Échelles complètes dans `tailwind.config.ts` (`royal-50…950`, `leaf-50…900`).

Règles de contraste (WCAG AA) :
- Texte blanc sur vert : utiliser `leaf-600` ou plus foncé (4,8:1). Le vert pur du logo (`#21A039`) ne porte pas de texte blanc de petite taille (3,4:1).
- Texte vert sur fond clair : `leaf-700` (6,4:1).
- Sur fond bleu foncé : `leaf-300` pour les accents (8:1).

Les couleurs du drapeau tchadien n'apparaissent que dans le petit drapeau de la barre supérieure.

## Typographie

- **Times New Roman** pour l'ensemble du site (titres, texte, interface).
- **Tinos** (métriquement identique, licence libre, auto-hébergée) prend le relais sur les appareils qui n'ont pas Times New Roman (Android, Linux) ; elle n'est téléchargée que dans ce cas.
- Corps de base à 17 px (l'œil de Times est plus petit), grands titres en gras serré (`text-display`, `text-title`), citations en italique, surtitres en capitales espacées.

## Motifs issus du logo (`src/components/ui/Motifs.tsx`)

- **La vague** (`Wave`) : la ligne d'eau qui sépare le sceau bleu de la terre verte. Elle ferme chaque bandeau de page et surplombe le pied de page, avec un liseré vert.
- **L'étoile à quatre branches** (`Star`) : puce des surtitres, ponctuation des titres de colonnes.
- **L'anneau du sceau** (`SealRings`) : cercles concentriques et étoiles latérales, en filigrane dans l'accueil, les bandeaux et le pied de page.
- **Les fenêtres de la porte** (`.bg-weave`) : trame de points 3 × 3 en fond de section.
- **Le halo bleu/vert** (`.bg-brand-glow`) : lumière diffuse aux couleurs du logo sur les fonds sombres.

## Composants

- En-tête transparent sur les bandeaux photo ; au défilement il devient une **capsule flottante** en verre dépoli.
- Boutons en pilule : bleu (`btn-royal`), vert (`btn-leaf`), contour.
- Cartes blanches arrondies, ombres bleutées légères, survol avec léger soulèvement.

## Mouvement

Apparitions au défilement, transitions de page, parallaxe de l'accueil, rotation lente de l'anneau du sceau à l'ouverture, compteurs animés. Tout est désactivé lorsque l'utilisateur demande la réduction des animations.
