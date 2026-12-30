# Last Call · démo des itérations — roadmap

Prototype recodé à la main, ISO au board Figma « Last-Call » (section v2 `21:17957`, page « Design itération »).
Téléphone au centre, panneau de contrôle à droite pour basculer entre les itérations.
Projet séparé du prototype `../prototype/` (qui reste « écran seul », déployable tel quel).

**Règle :** un écran à la fois. Pour chaque écran, comparaison Figma | build, puis validation avant de passer au suivant.

Lancer : `npm run dev` puis http://localhost:5174 (`?capture` = écran seul en 393×852).

| Étape | Écran(s) | Node(s) Figma | État |
|---|---|---|---|
| 0 | Environnement + cadre (téléphone, panneau, parcours) | — | ✅ validé le 8 déc. |
| 0b | Home + page course reprises du prototype v1 (sans le sticker flottant) | v1 `1344:150985`, `1351:161005` | ⏳ à valider |
| 1 | E1 · carte Last Call en tête du carrousel de la page course | `21:18794` | ✅ validé · entrée par défaut (9 déc.) |
| 2 | E2 · chip Last Call dans « Choisis ton pari » + encart | `21:21423` | ✅ validé |
| 3 | Choix du pari A (le type de pari seul) | `27:21692` | ✅ validé |
| 4 | Choix du pari B (type de pari + 2 à 6 chevaux) | `27:21893` | ✅ validé |
| 5 | Tirage IA · boule de cristal, 3,9 s (séquence Rive « tirage » rendue image par image → `public/figma/tirage/cristal/` + éclat de révélation fluide) | `103:26738` → `103:27548` | ⏳ à valider — 8 déc. : rebonds en crescendo (le dernier très court), éclat centré sur la boule au sommet du dernier rebond, fin dans un voile clair d'où sortent les résultats |
| 6 | Révélation A · C3 ticket holographique, 2 à 6 chevaux (lignes avec musique jusqu'à 4, compactes au-delà) | `57:23398`, `67:23685` | ✅ validé |
| 7a | Révélation A · « Liste » (cartes verre) — piste qui intéresse Alexis, 2 à 6 chevaux | `29:21908` | ✅ validé · recommandé |
| 7b | Révélation A · tuiles (3 colonnes au-delà de 4 chevaux) / ticket simple | `47:22534`, `48:22804` | ✅ validé |
| 8 | Révélation B · ticket compact + clavier, 4 et 6 chevaux | `62:23345`, `67:24176` | ✂️ retiré (option « tout de suite » enlevée le 8 déc.) |
| 9 | Révélation B · panneaux, 4 et 6 chevaux | `65:23515`, `68:24083` | ✂️ retiré (option « tout de suite » enlevée) |
| 10 | Relance ≤ 1,5 s (animation native) | `82:26127` → `81:25859` | ✅ validé (sur place, dans les 4 présentations) |
| 11 | Panier + Pari validé (sheet P7) — mise de base × combinaisons, chevaux du dernier tirage | `80:28462`, `74:25145` | ⏳ construit, à valider |
| 12 | Pari validé B (ticket) | `70:24275` | ✂️ retiré (option « tout de suite » enlevée) |
| 13 | Mes paris — 1re carte = le pari Last Call joué (type, nb de chevaux, mise), « Annuler ce pari » la retire | `74:26001` | ⏳ construit, à valider |
| 15 | Mise dans l'XP · « Choisis ta mise » (4 montants rapides + « Autre », montant à glisser, mise totale, gains, Freerace) · révélation → « Choisir ma mise » | `198:40238` (flow `199:39931`) | ✅ validé (9 déc.) |
| 16 | Mise dans l'XP · tap « Autre » → clavier DS (montant libre) | `198:40353` (flow `199:39979`) | ✅ validé (9 déc.) |
| 17 | Pari validé plein écran (« PARI VALIDÉ ! », logique Goal Booster) | `195:40260` (flow `199:40028`) | ⏳ construit, à valider (9 déc.) |
| 18 | Prise de pari B (flow Figma d'origine) : révélation « Ajouter au panier » → Panier → Pari validé (sheet) → Mes paris · switch « Prise de pari A / B » dans le panneau (révélation + écrans de mise) | `29:21908`, `80:28462`, `74:25145`, `74:26001` | ⏳ construit, à valider (10 déc.) |
| 14 | Recette complète du panneau (toutes les combinaisons) + décision de mise en ligne | — | à faire |

## v3 · retours Alexis (11 déc.) — report des flows Figma validés

Figma validé le 11 déc. (flows A `174:47151` et B `233:39754`). Une étape à la fois, validation avant la suivante.

| Étape | Changement | Node(s) Figma | État |
|---|---|---|---|
| v3-1 | Carte Last Call du carrousel : badge hippodrome « LAST CALL » (S2) + « Ta sélection d'expert en 1 clic » + JOUER, sans chrono. Construite en code (seule la texture de la face est une image). Ancienne carte gardée dans le code (`CarteCarrouselLCv2`) | `292:57486` (flows `294:57489`, `294:57505`) | ✅ validé (11 déc.) |
| v3-2 | Timer du DS (tag rouge « Départ dans 01:42 », SF Pro Bold 16) à la place de la capsule Last Call sur la découverte de la sélection et la relance ; orange (State=warning) à 30 s du départ (seuil à confirmer). Capsule gardée dans le code (`TimerDepartCapsule`) | `294:57469`, `294:57481`, variante warning `279:49824` | ⏳ à valider |
| v3-3 | Choix du pari : pastille de course retirée, timer DS à sa place | `174:51178`, `233:39784` | à faire |
| v3-4 | Pop-in « Les chevaux sont partis ! » quand le chrono arrive à 0 dans l'XP (+ bouton dans le panneau pour la déclencher) | `294:57570`, `294:57968` | à faire |
| v3-5 | Race page live (redirection du bouton « Voir la course en live ») | `294:57720`, `294:58118` | à faire |
| v3-6 | Prise de pari B : race page avec le même market et les mêmes chevaux cochés + betslip Sport (pas de context bar) | `294:57523` | à faire |
| v3-a | Choix du pari : nombre de chevaux par défaut = celui du pari (Duo 2, Tertio 3, Quatrio 4), remis à chaque changement de type (demande Alexis, 11 déc.) | `174:51178` | ⏳ à valider |

## v4 · DA « noir nuit & or » — report du flow B v4 (15 déc.)

Source : page Figma « v4 · DA noir nuit & or » (`361:84867`), flow B v4 `359:73419` (fond A2-T1, réglages de pattern de `359:73449`).
Une étape à la fois, validation avant la suivante. L'ancienne DA (Smart Tipster) reste disponible dans le panneau.

| Étape | Changement | Node(s) Figma | État |
|---|---|---|---|
| v4-1 | Fond noir nuit & or (Casino Elite dark + texture T1 + pattern or + halos) sur tous les écrans XP ; faisceaux Smart Tipster masqués ; question « Direction artistique » dans le panneau (v4 par défaut, DA d'origine gardée) | `359:73449` (fond `359:78665`) | ✅ validé (15 déc.) |
| v4-2 | Habillage or : logo (tickets or #FFE272 → #B08C00), encre des titres et ombres dures brun or #2B1A03 (variable CSS, suit la DA), étoiles du tirage à lueur or, éclat et voile de fin du tirage en or chaud (boule inchangée), en-tête des listes au scroll = fond pattern fondu (`367:20607`), icône Duo sélectionnée à l'encre | flow `359:73419` | ⏳ construit, à valider |
| v4-3 | Choix du pari : timer DS « Départ dans 01:58 » à la place de la pastille R1C4 (ou « Départ imminent »), texte d'intro « Choisis ton pari, ta sélection d'expert arrive en 1 clic. / Modifiable jusqu'à ta validation », « N max » à côté de « Nombre de chevaux » (pari + 2 ou jusqu'à 6), encart combinaisons sur une ligne ; 2 questions dans le panneau (maximum de chevaux, haut de l'écran) | `359:73449` (variante `377:20593`) | ⏳ construit, à valider |
| v4-4 | Cartes de sélection : « Barzalona M. · [jumelles] Fabre A. » (icône « pronostics » du DS), ligne « N combinaisons » sous le titre (calculée : Duo 4 = 6, Quinté 7 = 21), cote sans libellé « Cote » (Heavy Italic 18) avec les cotes Gagnant de la race page (conseil retenu, valeurs Figma 5,0 / 10 / 7,0 / 4,2 non reprises) | `359:73606`, `367:20607` | ⏳ construit, à valider |
| v4-5a | Carte du carrousel « projecteurs or » (choisie le 15 déc., version sans motif ni lampes) : scène noir chaud, 2 faisceaux de projecteur inclinés vers le centre et animés (balayage depuis leur source, croisement léger, sol de scène qui suit), reflet du contour or fixe (éclat haut-gauche + étincelle, rappel bas-droit — `407:21047`), bord or métal, relief or → bronze, badge noir et or, étoiles à lueur or | `402:22050` | ⏳ construit, à valider (fait avant v4-3, sur demande) |
| v4-5b | Tags Last Call (panier, Mes paris) et bandeau « Lets go ! » (Pari validé) | `359:73972`, `359:74043` | ⏳ construit, à valider |
| v4-6 | Modale « Comment ça marche ? » sur le bouton « ? » (texte provisoire en attendant Alexis) : modale DS blanche centrée + voile, « J'ai compris » ; même bouton sur Choix du pari, Révélation, Mise et Pari validé XP ; fermeture par le bouton, le voile ou Échap | `387:20755` | ⏳ construit, à valider |
| v4-7 | Non-partant (cas max) : carte grisée (n° 45 %, casaque 40 %, textes 50 %, cote « – », « Non partant » rouge à la place de la musique) + bottom sheet DS « Un cheval ne prendra pas le départ » / « Relancer ma sélection » (texture et icône exportées du Figma) ; la liste amène la carte au-dessus de la sheet ; la croix ferme la sheet (carte reste grisée) ; la relance retire le cheval. Bouton « Déclarer un non-partant » dans le panneau (Sunly N°7, sinon le 3e cheval). Limite : 7 chevaux seulement dans les données, au cas max la relance donne 6 chevaux | `389:21817` | ⏳ construit, à valider |
| v4-8a | Pop-in « Les chevaux sont partis ! » (bottom sheet DS, illustration turf, « Voir la course en live » / « Fermer ») sur Choix du pari, Sélection, Relance et Mise, uniquement quand on force le départ depuis le panneau (jamais seule quand le chrono arrive à 0, demande du 15 déc.) ; timer rouge à 0 ; dans le panneau « Faire partir les chevaux » / « Chrono à 1:58 ». Les deux boutons ramènent pour l'instant à la page course (la race page live arrive en v4-8b) | `359:74485` | ✅ validé (15 déc.) |
| v4-8b | Race page live : « Voir la course en live » (pop-in de départ) ouvre la page course avec le bloc Race en State=Live (fond #161A2E, « 71’ • MT2 » + TV live rouge, Betclic TV vertical blanc ; icônes TV live et race_sprint exportées du Figma) et le carrousel sans la carte Last Call ; nouvelle étape « Course en live (après le départ) » en fin de parcours. Écarts : en-tête de navigation gardé (retour), données de course de la page avant départ (40 000 €, 9 partants, Course D) au lieu des valeurs par défaut du DS ; « 71’ • MT2 » repris tel quel du Figma (à confirmer) | `294:57720` | ✅ validé (15 déc.) |
| v4-8c | Race page 6 bis : même market + mêmes chevaux cochés, betslip Sport (demande Alexis) — reprend v3-6 | `359:74438` | à faire |

## v4 · adaptations des changements Figma (16 déc.)

Analyse du flow B v4 (`359:73419`) et des propositions posées sur la page `361:84867`, comparés au proto. Rien n'est codé : une étape à la fois, validation avant la suivante.

| Étape | Changement dans le proto | Node(s) Figma | État |
|---|---|---|---|
| v4-9 | Boutons de la sélection : « Relancer » → « Rejouer » (icône inchangée), « Ajouter au panier » → « Ajouter la sélection » (prise B) ; même mot dans le panneau (étape « Rejouer une autre sélection ») | `359:73606`, `359:73713`, `359:73807`, `367:20607` | ⏳ construit, à valider |
| v4-10 | Boutons : retour aux boutons côte à côte du Figma `359:73606` (choix du 16 déc.) — « Rejouer » blanc 128 px (ButtonSecondary ALT, texte et icône noirs) + « Ajouter la sélection » rouge 225 px, à 754 ; liste jusqu'à 746. La version empilée (propal `432:21072`, faite puis retirée) n'est pas retenue ; la propal reste dans le Figma | `359:73606` | ⏳ construit, à valider |
| v4-11 | Tirage : un seul texte « Sélection en cours… » de 0 à 3 s (au lieu de « Tirage en cours… / L'IA analyse… / L'IA choisit tes N chevaux… »), qui apparaît une fois et ne change plus, puis « C'est prêt ! » à l'éclat. Les étiquettes « Forme récente · Cotes · Jockeys » du Figma (groupe « Étapes IA » `359:73537`) sont à 0 % d'opacité, donc invisibles : pas reprises | `359:73525`, `359:73546`, `359:73564`, `359:73585` | ⏳ construit, à valider |
| v4-12 | Relance : la pastille « ✦ L'IA cherche une autre sélection… » n'existe plus dans le Figma 5b → la retirer (le reflet qui balaie la liste reste) | `359:73713` | ⏳ construit, à valider |
| v4-13 | Non-partant : bouton de la sheet « Relancer ma sélection » → « Rejouer la sélection » | `389:21817` | ⏳ construit, à valider |
| v4-14 | Carte Last Call du carrousel : relief retravaillé sans le trait marron — socle or sans contour (dégradé vertical #E8A92A → #D99A2B 93 % → #B9801F 96,5 % → #87560F), ombre douce de la face sur le socle (0 / 1,5 px, flou 2, #3D2403 à 45 %). Relief reporté aussi sur la carte du carrousel Figma `409:21048` (16 déc., demande user) | `437:21208` | ⏳ construit, à valider |
| v4-15 | Cote favorite : la cote du favori s'affiche en dégradé rouge-orange (diamant du Figma #FF2200 80 % → #FF7A4C → #FF2200, approché par une ellipse en CSS) avec contour 0,5 px #B41700 ; les autres restent blanches ; sur la sélection, la relance, le cas max et le non-partant (présentation Liste). Règle appliquée (16 déc.) : le favori = la plus petite cote Gagnant de la course → Cankoura N°1, cote gardée à 3,0 (valeur de la race page, pas le 1,1 du Figma) ; constante `FAVORI` dans `partants.ts` | `359:73606`, `359:74119`, `367:20607`, `359:73807` (texte `452:77015`) | ⏳ construit, à valider |
| v4-16 | Accueil, bloc « Maintenant » : la carte sombre « Deauville · Live » (R1C6 Prix de l'Auberge Moisy) disparaît ; la 1re carte devient une carte course blanche (radius 16) avec le logo Last Call (composant `LC / Logo Last Call`, 33×20, à exporter) à côté du timer DS rouge « 3 min » (valeur mise dans le Figma le 16 déc.) ; c'est elle qui ouvre la page course | `359:73422` (carte `452:84599`, carte live masquée `452:79602`, logo `1:17381`) | ⏳ construit, à valider |

Déjà alignés (rien à faire) : cotes sans libellé en Heavy Italic 18 et valeurs de la race page, « 21 combinaisons » au cas max, textes du Choix du pari, pop-in de départ.

Points à trancher :
- texte de la sheet non-partant : garder « Relance ta sélection… » ou passer à « Rejoue ta sélection… » ;
- prise A : « Choisir ma mise » reste tel quel (le Figma ne montre que la prise B) ;
- variante `377:20593` : la ligne « En Duo gagnant, chaque paire de chevaux compte. » sous l'encart combinaisons, absente du proto ;
- accueil : la carte Last Call montre Cagnes-Sur-Mer · R4C2 · Prix de la Vallée du Paillon (Attelé • 2925m • 14 partants) alors que la page course qu'elle ouvre est Saint-Cloud · R1C4 · Prix Allez France → reprendre la course du parcours sur la carte, ou garder le Figma tel quel  ;
- cote favorite : dans le Figma, le rouge est aussi sur Mirage d'Or « 11 » (`367:20607`, `359:73807`), qui n'est pas la plus petite cote ; le proto suit la règle « plus petite cote de la course » (Cankoura 3,0).

Corrigé dans le Figma (16 déc., demande user) : « séléction » → « sélection » (5 écrans de sélection + 3 écrans de tirage) ; boutons de fond de `389:21817` et `359:74485` → « Rejouer » / « Ajouter la sélection » ; cote favorite de `367:20607` déplacée de Mirage d'Or (11) à Cankoura (3,0), et Mirage d'Or en blanc dans `359:73807` ; carte 6 bis `359:74438` : ancienne carte « L'IA choisit tes chevaux » masquée (gardée), remplacée par une copie de la carte actuelle `409:21048` (`472:17590`). Reste au Figma : Cankoura « 1,1 » dans `359:73606` et `359:74119` (3,0 dans le proto).

## Questions réglées (17 déc.)

- ✅ « Rejoue ta sélection… » / « Rejoue une autre sélection » dans la feuille non-partant et la modale (proto + Figma flow v4, desktop, Design review).
- ✅ Carte « Maintenant » de l'accueil : R1C4 Prix Allez France · Saint-Cloud · Plat • 2100m • 9 partants (proto + Figma).
- ✅ Cote de Cankoura : 3,0 partout dans le Figma.
- ↩️ Essai « Duo seulement » abandonné le même jour : on suit le ticket CXP-1195 (tous les types de pari sauf Solo). Proto : 8 tuiles ; nombre de chevaux 2 à 4 (pari + 2) ou jusqu'à 7 (cas max gardé, question 6 ou 7 posée en review). Figma : copies « Duo seulement » cachées (499:44166, 499:44304).
- ✅ Tirage joué en 3 s (ticket : 3 s max) : storyboard 3,5 s accéléré ×3,5/3. Légendes Figma : 0 → 0,3 · 0,3 → 1,7 · 1,7 → 2,6 · 2,6 → 3 s.
- ✅ Design review : couverture mise à jour avec le ticket (but, question, problème / cible / résultat attendu, principe, cadre, critères de review · décision Alexis, sources) ; questions 1 à 3 remplacées (6 ou 7 chevaux, modèle hors Duo, validation Juridique).
- ✅ Icônes de market en couleur DS dans les tuiles (Duo orange, Duo 4 vert, Tertio rouge, Quatrio rose, Quinté violet) : proto + Figma flow v4, modale, desktop.
- À voir : le Figma n'a pas l'option « jusqu'à 7 » (variante 377:20593 = 6 max). Le ticket met le desktop hors périmètre.

## v4-17 · Mise à jour design review (29–30 déc.)
- Ticket H2 (verre, titre typo h1) branché sur la sélection, la relance et le non-partant ; recommandé par défaut avec la prise de pari B (panier).
- Tirage complet joué en 1,4 s (décision : 1,3 à 1,5 s max) ; relance inchangée.
- Les bottom sheets deviennent des modales centrées (361 px, rayon 24) : non-partant, « Les chevaux sont partis », pari validé (panier).
- Textes sans le mot « IA » dans le panneau.
- Alignement sur Figma Last-Call-flow (30 déc.) : numéros des lignes décalés à 32 px, cotes calées à droite à 16 px ; option panneau « Cotes (cas de test) » : cotes longues 999 / 120 (cas max).

## v4-18 · Nouveau logo, hippodrome et noms longs (30 déc.)
- Nouveau logo officiel à l'éclair (Figma 805:31426) partout en noir & or : accueil, choix du pari, tirage, ticket, tags panier / Mes paris, bandeau « Lets go ! ».
- Tirage : l'hippodrome (Figma 665:62434) remplace la boule de cristal. Scène 3D du Figma redessinée dans un canvas ; le Figma est fixe, le mouvement est une proposition de code (données qui défilent, un trait de lumière par cheval, arrivée, voile). 1,4 s, 60 images/s. Textes des lices = vrais partants de la R1C4. Version calme si « réduire les animations » est activé.
- Nom d'entraîneur long : coupé avec « … », jockey entier, cote fixe ; option panneau « Nom d'entraîneur (cas de test) ».
- Anciennes images de la boule gardées dans public/figma/tirage (plus utilisées).
- Panneau : les cas de sélection passent en premier (nombre de chevaux 2 / 4 / 6 / 7, non-partant, départ, cotes, nom long), puis la prise de pari ; la direction artistique est repliée tout en bas. Le nombre de chevaux est branché sur le pari affiché (avant, « 4 » pouvait être coché avec 2 chevaux à l'écran).
- Panneau : look d'origine gardé (sombre, bleu-violet ; essais or et clair abandonnés), usage revu : un réglage par ligne, liste des écrans sur 2 colonnes, haut et bas fixes, flèches ← → du clavier ; « Présentation » devient « Tutorial ».
- Page course : la variante « Type de pari » (E2) est retirée du panneau, l'entrée se fait par la carte du carrousel ; le code reste en réserve.
- Prise de pari : « Mise dans Last Call » (A) retirée du panneau, le pari passe toujours par le panier Betclic ; le code reste en réserve.
- Panneau : boutons sélectionnés en rouge Betclic (#e81e2b) à la place du dégradé bleu-violet.
- Combinaisons et Quinté (30 déc.) : tableau X / X+1 / X+2 appliqué (« ordre » = même nombre) ; maximum = pari + 2, option « jusqu'à 7 » retirée ; tuiles Quinté et Quinté ordre (10 tuiles, 5 par ligne) ; cas max = Quinté 7 chevaux ; titre de la sélection = icône du pari + nom (Figma Last-Call-flow 41:23945).
