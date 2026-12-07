# Aethérys — prototype jouable

Prototype web du jeu de cartes : les six factions, une IA adverse, un mode IA contre IA et un simulateur d'équilibrage.

## Lancer le jeu

Le jeu charge ses images et ses polices par HTTP, il faut donc le servir depuis un petit serveur local :

```
cd prototype
python -m http.server 8765
```

Puis ouvrir http://localhost:8765/ dans un navigateur.

## Contenu

| Fichier | Rôle |
| --- | --- |
| `index.html` | Interface : accueil, collection, arène de jeu, simulations |
| `engine.js` | Moteur de règles, cartes, IA et simulation (fonctionne aussi sous Node) |
| `REGLES.md` | Règles complètes, valeurs des cartes et résultats d'équilibrage |
| `assets/frames/` | Cadres vides des six factions (fenêtre d'illustration transparente) |
| `assets/cart/` | Illustrations découpées à la taille de la fenêtre du cadre |
| `assets/art/` | Illustrations recadrées pour le plateau |
| `assets/ui/` | Décor de l'arène, tiré de la maquette d'interface |

Les cartes sont composées en calques : illustration, cadre de faction, puis nom, rareté, type, capacités, citation et valeurs écrits par le jeu.
