# Hanami Sushi — code source chapitre par chapitre

Code du livre **« Angular 22 par la pratique »** du Dr. Adam Foued BALBALI, organisé selon les chapitres de l'ouvrage.

| Dossier | Chapitre | Fichiers du projet | Extraits |
|---|---|---|---|
| `00-Avant-propos/` | Avant-propos | 0 | 1 |
| `Chapitre01/` | Chapitre 1 — Angular en 2026 : panorama et installation | 0 | 10 |
| `Chapitre03/` | Chapitre 3 — Concevoir l'interface avec Figma | 2 | 1 |
| `Chapitre04/` | Chapitre 4 — Architecture et modélisation | 0 | 2 |
| `Chapitre05/` | Chapitre 5 — La base de données PostgreSQL | 2 | 8 |
| `Chapitre06/` | Chapitre 6 — L'API REST avec Node.js et Express | 21 | 2 |
| `Chapitre07/` | Chapitre 7 — Créer le projet Angular sous Visual Studio Code | 28 | 3 |
| `Chapitre08/` | Chapitre 8 — Composants, templates et signaux | 10 | 4 |
| `Chapitre09/` | Chapitre 9 — Charger et garder les données à jour avec httpResource | 8 | 1 |
| `Chapitre10/` | Chapitre 10 — La navigation avec le routeur | 5 | 5 |
| `Chapitre11/` | Chapitre 11 — Le panier : gérer l'état avec les signaux | 5 | 0 |
| `Chapitre12/` | Chapitre 12 — Les formulaires avec Signal Forms | 7 | 7 |
| `Chapitre13/` | Chapitre 13 — Authentification et sécurité | 3 | 1 |
| `Chapitre14/` | Chapitre 14 — Commande et paiement en ligne avec Stripe | 5 | 2 |
| `Chapitre15/` | Chapitre 15 — Le back-office et le temps réel | 12 | 3 |
| `Chapitre16/` | Chapitre 16 — Rendu serveur, référencement, performance et accessibilité | 5 | 3 |
| `Chapitre17/` | Chapitre 17 — Tester l'application | 7 | 4 |
| `Chapitre18/` | Chapitre 18 — Déployer en production | 11 | 5 |
| `AnnexeA/` | Annexe A — Arborescence et code source du projet | 1 | 1 |
| `AnnexeC/` | Annexe C — Migrer une application d'Angular 16 vers Angular 22 | 0 | 12 |

Le chapitre 2 (cahier des charges) ne contient pas de code.

## Comment l'utiliser

1. **Pour suivre la lecture** : ouvrez le dossier du chapitre. Son fichier `LISEZMOI-CHAPITRE.md` liste les objectifs et les fichiers étudiés, placés à leur emplacement dans l'arborescence du projet ; `extraits.md` regroupe les extraits et commandes cités dans le texte.
2. **Pour exécuter l'application** : ouvrez `../hanami-sushi.code-workspace` (racine du dépôt) dans Visual Studio Code et suivez son `README.md` (Ctrl+Maj+B démarre tout le projet).
3. **Pour reconstruire le projet pas à pas** : copiez dans un même dossier, dans l'ordre, le contenu des dossiers `Chapitre03` à `Chapitre18` puis `AnnexeA`, sans les fichiers `LISEZMOI-CHAPITRE.md` et `extraits.md`. Chaque fichier n'apparaît que dans un seul chapitre : vous obtenez exactement le projet complet, à l'exception des images des produits (`frontend/public/images`), à copier depuis la racine du dépôt (`frontend/public/images`).

## Fichiers ajoutés depuis l'impression du livre

- `Chapitre07/` : `.gitattributes` (fins de ligne LF), `.node-version` (Node.js 24) et `scripts/verifier-poste.mjs` (vérification du poste).
- `Chapitre17/` : `product-form.page.spec.ts`, test du formulaire produit du back-office.

Le code de ces dossiers est identique à celui de la racine du dépôt et intègre les corrections pour Angular 22.3.
