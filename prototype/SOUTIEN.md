# Cartes de Soutien — note de conception

Statut : **pas encore dans le jeu**. Cette note fixe la place que les cartes de Soutien prendront, pour que le plan de jeu actuel des factions les accueille sans rien casser.

## L'idée

Aujourd'hui, toutes les cartes sont des créatures. Les cartes de Soutien seront des cartes qui **ne prennent pas d'emplacement** et qui **aident les créatures** : un équipement posé sur une créature, un sort joué une fois, ou une relique qui reste en jeu.

Elles servent trois buts :

1. **Donner des choix de tour** quand on n'a pas de créature à poser (main bloquée, plateau plein).
2. **Renforcer le plan de chaque faction** sans ajouter de nouvelle règle à apprendre : elles réutilisent les mots-clés existants.
3. **Créer des synergies lisibles** : chaque Soutien vise une ou deux créatures précises de sa faction.

## Trois types

| Type | Où il va | Durée | Exemple |
| --- | --- | --- | --- |
| **Équipement** | Sur une de tes créatures | Tant qu'elle vit | Marteau runique : +2 ATQ ; si c'est un Nain, Assaut +1 |
| **Sort** | Aucun (effet immédiat) | Une fois | Blizzard : Gèle une créature ennemie |
| **Relique** | Une zone à part (1 au plus) | Toute la partie | Autel des Ombres : chaque mort donne +1 éclat de Fragment |

Règles proposées :

- Payées en **Énergie** comme les créatures, coût 1 à 3. Les Soutiens sont des compléments, pas des finisseurs.
- **Un Soutien par tour au plus**, pour garder la créature au cœur du jeu.
- Un équipement est détruit avec sa créature (et compte comme « mort » pour la Faucheuse ? à trancher).
- Un Soutien utilise **les mêmes mots-clés** (Invocation → « À l'activation », Aura, Gel, Affaibli, Sceau…) et **les mêmes rôles** (Renfort, Protection, Contrôle, Moteur, Frappe) que les créatures.

## Ce qui est déjà prêt dans le prototype

- `help.js` sépare la **règle** (moteur) de l'**explication** (mots-clés, rôles, plans, synergies). Une carte de Soutien s'y ajoute comme une créature : une entrée dans `LINES`, un rôle dans `ROLE`, et une ligne dans les synergies de sa faction (`PLAN[f].syn`).
- Les **rôles** (Ouverture, Moteur, Renfort, Protection, Contrôle, Frappe, Finisseur, Retour) sont communs aux deux types de cartes.
- Le panneau au survol, le surlignage « Synergie » et le Guide liront automatiquement les nouvelles cartes.

Côté moteur, il faudra : un champ `kind: 'creature' | 'equip' | 'sort' | 'relique'` sur les cartes, une action `play` sans emplacement (ou avec une créature alliée comme cible pour l'équipement), une zone `relics` par joueur, et une vérification « un Soutien par tour ».

## Pistes par faction

Chaque faction a un plan de jeu (voir le Guide). Les Soutiens viennent combler son point faible ou pousser sa force.

| Faction | Plan actuel | Soutien qui renforce le plan | Soutien qui comble le point faible |
| --- | --- | --- | --- |
| **Ténèbres** | Contrôle et usure | Sort « Fil maudit » : Affaiblit (-2 ATQ) | Relique « Autel des Ombres » : chaque mort → +1 éclat |
| **Givre** | Gel et frappe | Sort « Blizzard » : Gèle une créature | Équipement « Cotte de givre » : Armure, Insensible au Gel |
| **Lumière** | Protection et renforts | Équipement « Bouclier solaire » : Sceau, se recharge à chaque tour | Sort « Rayon » : 2 dégâts (manque de dégâts directs) |
| **Forge** | Économie et Nains | Équipement « Marteau runique » : +2 ATQ, bonus aux Nains | Sort « Fonte » : +1 Énergie au prochain tour |
| **Abysses** | Affaiblir et noyer | Sort « Marée » : Affaiblit 2 créatures (-1 ATQ) | Équipement « Ancre » : Garde temporaire |
| **Nature** | Nombre et croissance | Sort « Pousse soudaine » : une Pousse 1/1 | Relique « Bosquet » : Fin de tour, une créature +0/+1 |

## Équilibrage

Comme pour les créatures : ajouter les Soutiens au moteur, puis lancer le **Tournoi des 6 factions** de l'Atelier. Objectif : chaque faction entre 45 % et 55 % de victoires, et aucun Soutien joué dans plus de 80 % des parties gagnées (sinon il est obligatoire, donc trop fort).
