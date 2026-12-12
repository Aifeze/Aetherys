# Aethérys — prototype jouable

Prototype web du jeu de cartes : les six factions, une IA adverse, des parties en ligne entre deux joueurs, un mode IA contre IA et un simulateur d'équilibrage.

## Lancer le jeu

Le jeu charge ses images et ses polices par HTTP, il faut donc le servir depuis un petit serveur local :

```
cd prototype
python -m http.server 8765
```

Puis ouvrir http://localhost:8765/ dans un navigateur.

## Jouer en ligne

Les parties entre deux joueurs passent par le serveur Aethérys (Node.js 18 ou plus). Il sert aussi le jeu, le serveur Python est alors inutile :

```
cd prototype/server
npm install
npm start
```

Puis ouvrir http://localhost:3000/. Dans la section « Partie en ligne », un joueur crée une partie et reçoit un code à 4 caractères ; l'autre saisit ce code et clique sur « Rejoindre ». Chacun joue la faction choisie sur l'accueil.

- Le serveur garde la partie et vérifie chaque coup avec le moteur : un joueur ne peut ni tricher ni voir la main adverse.
- Recharger la page reprend la partie en cours (la place reste réservée 15 minutes).
- En fin de partie, « Rejouer » lance une revanche quand les deux joueurs l'ont demandée.

Pour jouer à distance, le serveur doit être joignable depuis Internet (hébergement Node avec WebSocket, ou tunnel). Le port se règle avec la variable `PORT`.

## Comprendre les cartes

- **Tutoriel** (accueil) : une première partie guidée, Forge contre Ténèbres, qui explique l'Énergie, la pose, le combat, le Fragment et l'Éveil.
- **Mots-clés** : chaque capacité commence par un mot-clé qui dit *quand* elle agit (Invocation, Dernier souffle, Début de tour, Aura, Assaut, ◆3…), avec une icône. Le nom de la capacité dans l'univers reste visible au survol.
- **Panneau au survol** : en partie, survoler une carte affiche sa grande version et, à côté, la définition de chaque mot-clé, son état actuel (Gel, Affaibli…), son rôle et ses synergies. Les cartes qui vont avec elle s'illuminent (« Synergie ») ; un maillon doré sur une carte de la main signale qu'elle va avec une créature déjà en jeu.
- **Aperçu du combat** : survoler « Fin de tour » (ou un emplacement pendant qu'on pose une carte) montre qui frappe qui, les dégâts, les créatures qui mourront et les PV perdus par le Maître.
- **Guide** (bouton « ? Guide » en partie, « Comment jouer » à l'accueil) : règles de base, tous les mots-clés, et le plan de jeu de chaque faction. Le plan de la faction choisie s'affiche aussi sous les bannières et dans la Collection.

Les textes, rôles, plans et synergies sont dans `help.js` ; le moteur garde les règles.

## Contenu

| Fichier | Rôle |
| --- | --- |
| `index.html` | Interface : accueil, collection, arène de jeu, simulations |
| `engine.js` | Moteur de règles, cartes, IA et simulation (fonctionne aussi sous Node) |
| `help.js` | Mots-clés, textes courts des cartes, rôles, plans de jeu et synergies des factions |
| `SOUTIEN.md` | Note de conception des futures cartes de Soutien (objets, sorts, reliques) |
| `server/` | Serveur de parties en ligne (salons, coups vérifiés, informations cachées) |
| `REGLES.md` | Règles complètes, valeurs des cartes et résultats d'équilibrage |
| `assets/frames/` | Cadres vides des six factions (fenêtre d'illustration transparente) |
| `assets/cart/` | Illustrations découpées à la taille de la fenêtre du cadre |
| `assets/art/` | Illustrations recadrées pour le plateau |
| `assets/ui/` | Décor de l'arène, tiré de la maquette d'interface |

Les cartes sont composées en calques : illustration, cadre de faction, puis nom, rareté, type, capacités, citation et valeurs écrits par le jeu.
