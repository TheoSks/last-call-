# Last Call · démo des itérations

Prototype codé du parcours **Last Call** (Turf) : le téléphone au centre se joue comme l'app, le panneau de contrôle à droite permet de changer d'écran et de comparer les variantes du board Figma « Last-Call » (section v2).

## Lancer la démo

```bash
npm install
npm run dev        # puis ouvrir l'adresse affichée
```

Version de production : `npm run build` puis `npm run preview`.

## Le parcours

Accueil Turf → Page de la course → Choix du pari → L'IA choisit les chevaux (boule de cristal) → Découverte de la sélection → Relancer → Panier → Pari validé → Mes paris.

## Le panneau de contrôle

- **Parcours** : flèches ← → et liste des écrans, avec l'emplacement de chaque écran dans l'app.
- **Options de l'écran affiché** : uniquement les variantes de l'écran visible (point d'entrée, ce que choisit le joueur, présentation de la sélection, nombre de chevaux).
- **Revenir au recommandé** : remet le parcours recommandé.
- **? Présentation** : revoir la mini présentation du panneau (affichée à la première visite).

## Liens utiles

- `?capture` : affiche l'écran seul en 393×852 (comparaisons avec Figma).
- `#/revelation`, `#/panier`… : ouvre directement un écran.
- `ROADMAP-demo.md` : avancement écran par écran.

L'animation de la boule de cristal est rendue image par image depuis Rive (`public/figma/tirage/cristal/`) : aucun lecteur Rive n'est chargé.
