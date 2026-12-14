# Direction artistique

## Intention

Un portail **institutionnel, sobre et chaleureux** : l'autorité d'une administration publique, la lumière et les matières de N'Djamena. Pas de gabarit générique : la composition s'inspire de la presse éditoriale (grands titres à empattements, colonnes, numérotation) et l'ornement est tiré de l'emblème de la Commune.

## Palette

| Couleur | Hex | Usage |
| --- | --- | --- |
| Bleu institutionnel | `#12345A` | Fonds forts, titres, navigation, boutons principaux |
| Or sahélien | `#D6A642` | Accents, appels à l'action, filets, surtitres |
| Ivoire | `#F8F7F2` | Fond général, chaleur du papier |
| Gris clair | `#E9EDF1` | Séparations, surfaces secondaires |
| Vert | `#287A58` | Espace citoyen, statuts « achevé », rappel du logo |

Les déclinaisons (`navy-50…950`, `gold-…`, etc.) sont définies dans `tailwind.config.ts`. Les associations texte/fond ont été choisies pour viser le niveau AA du WCAG (l'or est assombri — `gold-700` — pour le texte sur fond clair).

## Typographie

- **Source Serif 4** (axe optique) pour les grands titres et citations : registre officiel, éditorial.
- **Manrope** pour l'interface et le texte courant : lisible, contemporaine.
- Surtitres en petites capitales espacées, précédés d'un filet or (`.eyebrow`).

## Motifs

- **Frise crénelée** (`components/ui/Crenel.tsx`) : reprend les tours de l'emblème communal ; elle ferme chaque bandeau photographique.
- **Tissage en losanges** (`.bg-weave`) : trame discrète évoquant vannerie et textiles sahéliens, sur les fonds bleus.
- **Étoile** : rappel du logo, utilisée comme ponctuation.

## Photographie

Photographies réelles de N'Djamena (fleuve Chari, places, avenues, marchés, patrimoine), assombries par un voile bleu sur les bandeaux pour garantir la lisibilité. Chaque image est créditée (`src/config/images.ts`, page `/credits`).

## Mouvement

Animations courtes et fonctionnelles : apparition au défilement, transitions de page, parallaxe légère sur l'accueil, compteurs, barre de progression de lecture, chargeur aux couleurs de la ville (une fois par session). Toutes sont neutralisées lorsque l'utilisateur a activé la réduction des animations.
