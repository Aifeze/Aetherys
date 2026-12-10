# Aethérys — La Guerre des Fragments · Règles v0.6.4

> **Nouveautés de la v0.6.4** : la jauge et ses actions prennent des noms tirés du lore. La jauge devient le **Fragment**, qui se ressoude éclat par éclat. « Tension » disparaît : on **Puise** dans son Fragment (+1 Énergie ce tour, au lieu de -1 sur la prochaine carte) ou on active le **pouvoir ◆3** imprimé sur une créature. Les règles de fond ne changent pas (même coût, une fois par tour) et l'équilibrage reste dans la marge des simulations.
>
> **Nouveautés de la v0.6.3** : la Lumière devient offensive. Ses soins du Maître sont remplacés par des bénédictions d'attaque (Séraphin, Paladin, Déesse de l'Aube, Phénix, Trinité de l'Aube).
>
> **Nouveautés de la v0.6.2** : correction des duels Nature contre Lumière et Ténèbres contre Nature (Gardiens de la Vie, Arbre Ancien, quatre retouches de statistiques).
>
> **Nouveautés de la v0.6.1** : correction des duels Lumière contre Givre et Givre contre Abysses (Phénix, Kraken, trois retouches de statistiques, voir les résultats des simulations).
>
> **Nouveautés de la v0.6** : le jeu adopte l'univers d'[Aethérys](https://github.com/Aifeze/Aetherys). Les deux decks Halloween et Hiver laissent la place aux **six factions** de la bible, avec leurs 48 visuels.
> - Chaque deck contient les **7 personnages** de sa faction, tous des créatures. Il n'y a plus de sorts : leurs effets passent dans les capacités « à l'invocation ».
> - La **carte collective** de chaque faction n'est pas dans le deck. Elle devient l'**Éveil du Fragment**, qui remplace l'Apothéose (6 Éclats, une fois par partie).
> - La jauge de **Fils** devient la jauge d'**Éclats du Fragment**. Elle fonctionne comme avant.
> - Les capacités imprimées sur les cartes sont reprises, simplifiées et ramenées à l'échelle du jeu : coûts de 1 à 5, statistiques divisées par 2 environ.
>
> Historique : la v0.5 a donné une finition à l'Hiver, la v0.4 a rééquilibré le jeu par simulation (Maître à 12 PV, Percée, Gel avec riposte), la v0.3 a corrigé la pioche après la [simulation n°1](SIMULATION_01.md). Les anciens decks sont en annexe.

Jeu de cartes en duel, 2 joueurs, 6 factions, decks de 7 cartes, 3 emplacements de combat.
Durée visée : 5 à 7 tours par joueur, 5 à 8 minutes. Prototype jouable : [prototype/index.html](prototype/index.html).

---

## 1. Matériel et mise en place

- Chaque joueur choisit une **faction**. Son deck contient les **7 personnages** de la faction. Sa **carte collective** est posée à part, face visible : c'est son Éveil.
- Chaque joueur a un **Maître à 12 PV** et **3 emplacements** devant lui : **Gauche, Centre, Droite**.
  - Le Centre est adjacent à Gauche et à Droite. Gauche et Droite ne sont pas adjacents.
  - Un emplacement fait face à l'emplacement du même nom chez l'adversaire.
- Chaque joueur a un **Fragment** (jauge de 0 à 6 éclats), qui commence vide.
- On mélange les decks, chaque joueur pioche **3 cartes**.
- On tire au sort le premier joueur. **Le premier joueur ne pioche pas à son premier tour et n'a que 1 Énergie à ce tour-là.**

## 2. Les cartes

Toutes les cartes sont des **créatures** : coût, Attaque (ATQ), PV. Une carte peut avoir :

- une capacité **à l'invocation** : se déclenche quand la créature est posée ;
- un **passif** : actif tant que la créature est en jeu ;
- un **pouvoir ◆3** : déclenchable en dépensant 3 éclats du Fragment (voir §5) ;
- un effet **à sa mort** : se déclenche quand la créature est détruite.

Quand une capacité « à l'invocation » demande une cible et qu'il n'y en a aucune, la créature est posée sans effet.

**Jetons** : la Marionnette (2/1, Ténèbres) et les Pousses (1/1, Nature) sont créées par des capacités. Comme les créatures d'Éveil, elles quittent la partie quand elles sont détruites et ne rapportent pas d'Éclat quand elles arrivent en jeu.

## 3. Énergie et main

- L'Énergie est remise à son maximum au début de chacun de tes tours :
  ton 1er tour = **2** (**1** pour le premier joueur), 2e = **3**, 3e = **4**, à partir du 4e = **5** (plafond). Le Mineur, le Roi des Nains et le Pirate Maudit peuvent dépasser ce plafond.
- L'Énergie non dépensée est perdue en fin de tour.
- **Pioche :** au début de ton tour, tu complètes ta main jusqu'à **3 cartes**. Si tu as déjà 3 cartes, tu en pioches quand même **1**. **Limite de main : 4 cartes.**
- **Recyclage :** si tu dois piocher et que ta pioche est vide, tu mélanges immédiatement ta défausse pour former une nouvelle pioche.

## 4. Déroulé d'un tour

### Phase 1 — Début de tour
1. Ton Énergie est remise à son maximum.
2. Tu pioches (voir §3).
3. Les effets « au début de ton tour » se déclenchent (Phénix, Énergie bonus, Sève Millénaire).
4. Rideau, si tu as atteint ton 10e tour (voir §7).

### Phase 2 — Action
Dans l'ordre que tu veux, autant de fois que tes ressources le permettent :
- jouer une carte en payant son coût en Énergie ;
- **Puiser** dans le Fragment ou activer un **pouvoir ◆3** (1 fois par tour en tout, voir §5) ;
- déclencher ton **Éveil** (1 fois par partie, voir §5).

**Remplacer une créature :** tu peux poser une créature sur un emplacement déjà occupé par une de *tes* créatures. L'ancienne est **détruite** (son effet à sa mort se déclenche et tu gagnes l'Éclat de destruction).

**Mal d'invocation :** une créature n'attaque pas le tour où elle est posée, sauf si elle a **Charge**.

### Phase 3 — Combat
Seules **tes** créatures attaquent. Ordre : **Gauche → Centre → Droite**. Une créature n'attaque pas si elle a le mal d'invocation, si elle est **Gelée** ou si elle est **Envoûtée**.

Pour chaque créature qui attaque :
- **Créature adverse en face** : les deux s'infligent leurs ATQ **simultanément** (l'attaque et la riposte).
- **Percée :** si l'attaquant tue la créature d'en face, les dégâts en trop passent au **Maître adverse**. La riposte ne fait jamais de Percée.
- **Emplacement en face vide** : l'attaquant inflige son ATQ au **Maître adverse** (sauf *Garde*, voir §6).

Une créature à 0 PV ou moins est détruite et va en défausse. Si plusieurs créatures meurent en même temps, elles sont retirées ensemble, puis leurs effets à leur mort se résolvent.

La **riposte** compte comme des **dégâts de combat** (elle déclenche par exemple le Pantin).

### Phase 4 — Fin de tour
1. Les effets « à la fin de ton tour » se déclenchent (Cœur de la Forêt).
2. Les Gels, Envoûtements et malus d'ATQ arrivés à échéance disparaissent.
3. Le tour passe à l'adversaire.

## 5. Le Fragment (jauge, 0 à 6 éclats)

Chaque faction garde l'un des six Fragments du Cœur de l'Éternité, brisé lors de la Grande Fracture. Pendant la partie, ton Fragment se ressoude : chaque éclat récupéré le rapproche de son réveil.

### Gagner des Éclats
| Événement | Gain |
|---|---|
| Tu poses une créature depuis ta main | +1 |
| Une de tes créatures est détruite | +1 |
| Ton Maître subit des dégâts | +1 (maximum +2 par tour) |

Les Éclats au-delà de 6 sont perdus.

### Dépenser des Éclats
- **◆3 — 3 éclats** (pendant ta phase Action, 1 fois par tour en tout). Au choix :
  - **Puiser** : tu gagnes **+1 Énergie** pour ce tour (elle peut dépasser le maximum de 5) ;
  - **ou** le **pouvoir ◆3** d'une de tes créatures en jeu, écrit sur sa carte (Pantin, Faucheuse, Père Noël, Phénix, Maître des Runes, Roi des Mers, Druide).
- **Éveil du Fragment — 6 Éclats** (une fois par partie) : consomme les 6 Éclats. Ta carte collective entre en jeu **gratuitement** sur l'emplacement de ton choix (en remplaçant la créature qui s'y trouve), puis son effet se déclenche. Elle a le mal d'invocation.

Le dilemme : dépenser 3 éclats tout de suite, ou laisser le Fragment se ressouder jusqu'à l'Éveil.

## 6. Mots-clés

| Mot-clé | Effet |
|---|---|
| **Charge** | Peut attaquer le tour où elle est posée. |
| **Gel** | La créature ne peut pas attaquer (elle riposte encore). Le Gel disparaît à la fin du prochain tour de son propriétaire. |
| **Envoûtement** | Comme le Gel, mais ce n'est pas un Gel : il ne compte pas pour les effets du Givre, et le Viking et le Kraken n'y résistent pas. |
| **Malus d'ATQ** (« affaiblie ») | -X ATQ jusqu'à la fin du prochain tour du propriétaire de la créature. |
| **Garde** | Une attaque adverse venant d'un emplacement **adjacent** qui toucherait ton Maître touche cette créature à la place. |
| **Sceau** | La créature ignore entièrement les prochains dégâts qu'elle subirait. |
| **Défausse forcée** | L'adversaire défausse 1 carte **au hasard** de sa main. |
| **Enraciné** | La créature ne peut pas changer de camp. |
| **Camouflage** | Les capacités adverses ne peuvent pas cibler la créature avant le début du prochain tour de son propriétaire. Les effets de zone la touchent. |

## 7. Victoire

- Tu gagnes quand le Maître adverse tombe à **0 PV**.
- **Rideau** (anti-partie infinie) : à partir du **10e tour** de chaque joueur, son Maître perd 1 PV au début de chacun de ses tours.

---

# Les six factions

Les visuels sont dans le dépôt Aethérys (`Cartes/`). Les coûts et statistiques imprimés sur les visuels sont ceux de l'édition ornée : le prototype utilise les valeurs ci-dessous.

## Les Ténèbres — Noctéris

> « Rien n’échappe aux ténèbres. »

**Éveil — Les Maîtres du Destin** (3/4) : Fils Croisés : prends le contrôle d’une créature ennemie (elle rejoint un de tes emplacements vides, sinon elle est détruite). Destin Forcé : elle gagne +1/+1.

| Carte | Rareté | Coût | ATQ/PV | Capacités |
|---|---|---|---|---|
| **L’Épouvantail** | Commune | 1 | 1/3 | Silhouette Sinistre : une créature qui attaque l’Épouvantail a -1 ATQ pour ce combat. |
| **Le Fossoyeur** | Rare | 2 | 2/3 | Terre Entrouverte : à l’invocation, ramène ta créature détruite de coût 2 ou moins la plus forte dans un emplacement vide, avec 1 PV. |
| **La Sorcière** | Épique | 3 | 2/4 | Mauvais Œil : à l’invocation, une créature ennemie a -2 ATQ jusqu’à la fin de son prochain tour. Dernier Maléfice : à sa mort, la créature en face perd 1 ATQ. |
| **Le Pantin** | Légendaire | 3 | 3/4 | Contrôle : quand il inflige des dégâts de combat, Défausse forcée. Marionnette Infernale : à sa mort, laisse une Marionnette 2/1. ◆3 : Défausse forcée. |
| **Le Cavalier Sans Tête** | Épique | 4 | 3/4 | Charge Spectrale : peut attaquer le tour où il est posé. Terreur Nocturne : la créature qu’il attaque ne riposte pas. |
| **Le Marionnettiste** | Légendaire | 5 | 3/4 | Contrôle Funeste : à l’invocation, une créature ennemie frappe son propre Maître avec son ATQ (3 au plus). Lien avec le Pantin : ton Pantin a +2 ATQ. |
| **La Faucheuse** | Légendaire | 5 | 4/4 | Moisson : quand une autre créature est détruite, +1/+1 (max +2). ◆3 : détruit une créature ennemie qui a 2 PV ou moins. |

## Le Givre — Glacéria

> « Même le temps finit par geler. »

**Éveil — Les Gardiens des Cimes** (4/6) : Hiver du Fragment : Gèle toutes les créatures ennemies, puis le Maître adverse perd 1 PV par créature Gelée.

| Carte | Rareté | Coût | ATQ/PV | Capacités |
|---|---|---|---|---|
| **Le Bonhomme de Neige** | Commune | 1 | 1/2 | Dernier Flocon : à sa mort, Gèle la créature en face (ou une créature ennemie au hasard). |
| **Le Loup Blanc** | Rare | 2 | 2/3 | Chasse en Meute : +2 ATQ si une autre de tes créatures a déjà attaqué ce tour. |
| **Le Viking** | Épique | 3 | 3/5 | Sang du Nord : ne peut pas être Gelé. Bouclier du Col : subit 1 dégât de combat de moins. |
| **Le Père Noël** | Légendaire | 3 | 1/4 | Soutien Alpin : tes autres créatures ont +1 ATQ. ◆3 : Souffle Givrant, Gèle une créature ennemie. |
| **Le Dragon de Givre** | Épique | 4 | 3/5 | Tempête des Hautes-Cimes : à l’invocation, Gèle les 2 créatures ennemies les plus fortes. |
| **Le Yéti** | Légendaire | 5 | 5/5 | Charge : peut attaquer le tour où il est posé. Robustesse : subit 1 dégât de moins. |
| **La Reine des Glaces** | Légendaire | 5 | 4/6 | Tempête de Givre : à l’invocation, Gèle toutes les créatures ennemies. Couronne Éternelle : tes créatures infligent +2 dégâts aux créatures Gelées. |

## La Lumière — Soléria

> « Toute nuit connaît son aurore. »

**Éveil — La Trinité de l’Aube** (4/6) : Aube Purificatrice : tes créatures perdent Gel et malus. Seconde Aurore : ramène ta créature détruite la plus forte dans un emplacement vide. Jugement : le Maître adverse subit 1 dégât par créature que tu contrôles (2 au plus).

| Carte | Rareté | Coût | ATQ/PV | Capacités |
|---|---|---|---|---|
| **Le Chérubin** | Commune | 1 | 1/2 | Petite Bénédiction : à l’invocation, une autre de tes créatures gagne +1/+1. |
| **L’Oracle Solaire** | Rare | 2 | 2/3 | Présage Solaire : à l’invocation, regarde les 2 cartes du dessus de ta pioche, prends la plus chère et place l’autre dessous. |
| **Le Séraphin** | Épique | 2 | 2/3 | Encens Sacré : à l’invocation, une autre de tes créatures perd Gel et malus d’ATQ, et gagne +1 ATQ. |
| **Le Paladin** | Épique | 3 | 3/5 | Égide de Soléria : la première fois à chaque tour qu’une autre de tes créatures subit des dégâts de combat, ils sont réduits de 2. |
| **La Déesse de l’Aube** | Légendaire | 4 | 3/5 | Lumière Guérisseuse : à l’invocation, tes autres créatures récupèrent 3 PV et gagnent +1 ATQ jusqu’à la fin du tour. |
| **Le Phénix** | Légendaire | 5 | 4/4 | Renaissance : la première fois qu’il est détruit, il revient au début de ton tour suivant avec 2 PV, sauf s’il était Gelé. ◆3 : Flammes Purificatrices, 1 dégât à chaque créature ennemie. |
| **L’Archange du Soleil** | Légendaire | 5 | 4/5 | Lumière Purificatrice : à l’invocation, 2 dégâts à une créature ennemie (4 si elle est des Ténèbres). Aura Solaire : tes autres créatures ont +1 ATQ. |

## La Forge — Khardûm

> « Forgés dans le feu, unis dans l’acier. »

**Éveil — Les Frères de l’Enclume** (5/6) : Fraternité d’Acier : à sa mort, le Nain, le Forgeron et le Mineur arrivent dans tes emplacements vides.

| Carte | Rareté | Coût | ATQ/PV | Capacités |
|---|---|---|---|---|
| **L’Apprenti Forgeron** | Commune | 1 | 1/3 | Premier Affûtage : à l’invocation, une autre de tes créatures gagne +1 ATQ. |
| **Le Mineur** | Rare | 2 | 1/3 | Filon de Braise : au début de ton tour, +1 Énergie. |
| **Le Nain** | Épique | 3 | 3/5 | Frappe d’Avant-Garde : +2 ATQ quand il attaque une créature. |
| **Le Forgeron** | Légendaire | 3 | 3/4 | Acier Trempé : à l’invocation, une autre de tes créatures gagne +1/+2 (+2/+2 si c’est le Golem de Fer). |
| **Le Golem de Fer** | Épique | 4 | 3/6 | Garde. Gardien de la Forge : tes créatures adjacentes subissent 1 dégât de moins. |
| **Le Maître des Runes** | Légendaire | 4 | 2/5 | Sceau Protecteur : à l’invocation, 2 autres de tes créatures ignorent les prochains dégâts qu’elles subiraient. ◆3 : Sceau sur une créature. |
| **Le Roi des Nains** | Légendaire | 5 | 4/6 | Seigneur des Monts : tes autres Nains ont +1 ATQ. Richesse des Profondeurs : au début de ton tour, +1 Énergie. |

## Les Abysses — Néréthys

> « Tout finit par sombrer. »

**Éveil — Les Monstres du Néant** (5/6) : Raz-de-Néant : 2 dégâts à toutes les créatures ennemies. Pression des Fonds : les survivantes ont -2 ATQ jusqu’à la fin de leur prochain tour.

| Carte | Rareté | Coût | ATQ/PV | Capacités |
|---|---|---|---|---|
| **Le Crabe Géant** | Commune | 1 | 1/3 | Carapace Épaisse : subit 1 dégât de combat de moins. |
| **La Sirène** | Épique | 2 | 2/3 | Chant des Profondeurs : à l’invocation, une créature ennemie est Envoûtée : elle ne peut pas attaquer à son prochain tour. |
| **Le Gardien des Abysses** | Rare | 3 | 2/5 | Garde. Rempart de Corail : la première fois à chaque tour qu’une autre de tes créatures subit des dégâts de combat, ils sont réduits de 1. |
| **Le Pirate Maudit** | Épique | 3 | 3/4 | Butin Englouti : à l’invocation, +1 Énergie ce tour. Dîme des Épaves : l’adversaire a 1 Énergie de moins à son prochain tour. |
| **Le Roi des Mers** | Légendaire | 4 | 3/5 | Marée Descendante : à l’invocation, les 2 créatures ennemies les plus fortes ont -2 ATQ jusqu’à la fin de leur prochain tour. Pression Royale : tes créatures infligent +1 dégât aux créatures affaiblies. ◆3 : -2 ATQ à une créature. |
| **Le Kraken** | Légendaire | 5 | 5/6 | Tentacules Déchaînés : quand il attaque une créature, il inflige aussi 2 dégâts à une autre créature ennemie. Titan des Profondeurs : ne peut pas être Gelé. |
| **Le Léviathan** | Légendaire | 5 | 5/5 | Onde de Ruine : à l’invocation, 2 dégâts à toutes les autres créatures, des deux camps. |

## La Nature — Sylvaris

> « La nature reprend toujours ses droits. »

**Éveil — Les Gardiens de la Vie** (4/6) : Réveil de Sylvaris : des Pousses 1/1 poussent dans tes emplacements vides. Cœur de la Forêt : à la fin de ton tour, tes autres créatures gagnent +0/+1.

| Carte | Rareté | Coût | ATQ/PV | Capacités |
|---|---|---|---|---|
| **La Fée** | Commune | 1 | 1/2 | Rosée Vivifiante : à l’invocation, une autre de tes créatures récupère 2 PV et gagne +0/+1. |
| **La Dryade** | Rare | 2 | 1/2 | Réveil du Sous-Bois : à l’invocation, des Pousses 1/1 poussent dans tes emplacements vides (2 au plus). |
| **L’Elfe** | Épique | 3 | 3/3 | Flèche des Lisières : à l’invocation, 2 dégâts à une créature ennemie. |
| **Le Centaure** | Épique | 3 | 3/3 | Charge : peut attaquer le tour où il est posé. Élan du Gué : +1 ATQ lors de sa première attaque. |
| **Le Druide** | Légendaire | 4 | 3/5 | Croissance Guidée : la première créature que tu poses chaque tour gagne +1/+1. ◆3 : une créature gagne +1/+1. |
| **Bigfoot** | Légendaire | 5 | 5/5 | Camouflage : les capacités ennemies ne peuvent pas le cibler avant ton prochain tour. Force Sauvage : +2 ATQ contre une créature blessée. |
| **L’Arbre Ancien** | Légendaire | 5 | 3/7 | Abri des Racines : la première fois à chaque tour qu’une autre de tes créatures subit des dégâts, ils sont réduits de 2. Sève Millénaire : au début de ton tour, récupère 2 PV. Enraciné : ne peut pas changer de camp. |

---

# Résultats des simulations (IA contre IA, v0.6.3)

Tournoi complet : 400 parties par duel, 6 000 parties au total, plus 600 duels miroirs. Les duels les plus serrés ont été confirmés sur 1 000 parties.

| Faction | Victoires | contre Ténèbres | contre Givre | contre Lumière | contre Forge | contre Abysses | contre Nature |
|---|---|---|---|---|---|---|---|
| Ténèbres | **47 %** | — | 48 | 37 | 46 | 52 | 54 |
| Givre | **48 %** | 52 | — | 49 | 41 | 47 | 52 |
| Lumière | **50 %** | 63 | 51 | — | 51 | 39 | 48 |
| Forge | **52 %** | 54 | 59 | 49 | — | 49 | 51 |
| Abysses | **54 %** | 49 | 53 | 62 | 51 | — | 56 |
| Nature | **48 %** | 46 | 49 | 53 | 50 | 44 | — |

- Durée moyenne : **7,4 tours** par joueur (7,7 en duel miroir), contre 7,8 en v0.6.2. 15 % des parties atteignent le Rideau, contre 21 %.
- Le premier joueur gagne **57 %** des parties (56 % en duel miroir).
- Mesurés sur 1 000 parties : Lumière contre Ténèbres 60 / 40, Abysses contre Lumière 59 / 41, Forge contre Givre 52 / 48.

### Corrections de la v0.6.3 : une Lumière qui attaque

La Lumière gagnait en encaissant : c'était la faction qui infligeait le moins de dégâts (9,4 par partie) et qui gagnait le plus lentement (8,7 tours en moyenne quand elle gagne, contre 6,3 pour les Ténèbres). Ses soins du Maître (Déesse de l'Aube, Trinité de l'Aube) et le Phénix la faisaient tenir, sans menace réelle.

Nouvelle identité : **la lumière qui bénit les armes**. Les soins du Maître disparaissent, remplacés par des bénédictions offensives.

| Carte | Avant | Après |
|---|---|---|
| **Séraphin** | 2/4, purifie une alliée et lui rend 2 PV | 2/3, purifie une alliée et lui donne **+1 ATQ** (permanent) |
| **Paladin** | 2/5 | **3/5** |
| **Déesse de l'Aube** | soigne tes créatures (3 PV) et ton Maître (2 PV) | soigne tes créatures (3 PV), qui gagnent **+1 ATQ ce tour** |
| **Phénix** | 4/5 | 4/4 |
| **Trinité de l'Aube** (Éveil) | ramène une créature, ton Maître récupère 3 PV | ramène une créature, puis **Jugement** : 1 dégât au Maître adverse par créature que tu contrôles (2 au plus) |

Résultat : la Lumière gagne maintenant en **6,8 tours** en moyenne quand elle gagne (au lieu de 8,7), à 50 % de victoires. Ses parties sont aussi plus courtes, ce qui a raccourci le jeu dans son ensemble.

Pendant les tests, une Déesse qui infligeait 1 dégât au Maître adverse par créature soignée et un Jugement sans plafond rendaient la Lumière trop forte (62 %) : ses dégâts venaient alors surtout des effets plutôt que des combats.

### Corrections de la v0.6.2

| Duel | v0.6.1 | v0.6.2 | Correction |
|---|---|---|---|
| Nature contre Lumière | 65 / 35 | **53 / 47** | **Gardiens de la Vie** : le Cœur de la Forêt donne +0/+1 au lieu de +1/+1. |
| Ténèbres contre Nature | 56 / 44 | **53 / 47** | **Arbre Ancien** : Enraciné, il ne peut pas changer de camp (les Maîtres du Destin ne peuvent pas le voler). |

- Le Cœur de la Forêt faisait grandir tout le plateau de la Nature à chaque tour, et la Lumière, qui soigne mais retire peu de créatures, ne pouvait pas suivre.
- Le 63 % de Ténèbres contre Nature mesuré en v0.6.1 était en partie du bruit : sur 1 000 parties, le duel était à 56 %. Mais affaiblir le Cœur de la Forêt le faisait remonter à 64 %, car les Maîtres du Destin volaient surtout l'Arbre Ancien. L'enraciner compense exactement.
- Ces deux corrections ont fait baisser la Nature et les Ténèbres au classement général. Quatre retouches compensent : **Druide** 3/5 (au lieu de 2/5), **Elfe** 3/3 (au lieu de 2/3), **Fossoyeur** 2/3 (au lieu de 1/3), **Sorcière** 2/4 (au lieu de 2/3).

### Corrections de la v0.6.1

| Duel | v0.6 | v0.6.1 | Correction |
|---|---|---|---|
| Lumière contre Givre | 70 / 30 | 60 / 40 | **Phénix** : il ne renaît pas s'il était Gelé quand il a été détruit. |
| Givre contre Abysses | 67 / 33 | 51 / 49 | **Kraken** : Titan des Profondeurs, il ne peut pas être Gelé. |

Retouches de compensation : Déesse de l'Aube 3/5, Forgeron 3/4, Yéti 5/5.

### Historique de l'équilibrage (v0.6)
- **Ténèbres** gagnaient 84 % des parties au premier essai. La Faucheuse, le Marionnettiste et le vol des Maîtres du Destin étaient trop forts. Moisson est passée à +2 au plus, le Marionnettiste inflige 3 dégâts au plus.
- Sans limite, l'**Éveil** sortait 2,7 fois par partie. Il est maintenant unique, comme la carte collective qu'il représente.
- **Lumière** et **Givre** manquaient de corps : plusieurs créatures ont gagné 1 PV, et la Couronne Éternelle de la Reine donne +2 contre les créatures gelées, comme sur la carte imprimée.

# Points à surveiller lors des prochains tests
- **Lumière contre Ténèbres** (60 / 40) et **Abysses contre Lumière** (59 / 41) sont les duels les plus déséquilibrés, à la limite de ce qui est acceptable. Lumière contre Ténèbres colle au lore (ennemis historiques, et l'Archange frappe double les Ténèbres).
- **Le premier joueur** gagne 57 % des parties, un peu plus qu'avant (54 %) : les parties plus courtes avantagent celui qui commence.
- **Les capacités simplifiées** : plusieurs effets s'éloignent des cartes imprimées (Gardiens de la Vie, Arbre Ancien, et maintenant Séraphin, Déesse de l'Aube et Trinité de l'Aube). À reporter sur les visuels si ces règles sont gardées.
- Ces chiffres viennent d'une **IA simple**, qui ne regarde qu'un tour d'avance. Il faut les confirmer en jouant de vraies parties.

---

# Annexe — decks du prototype v0.5 (retirés)

Les deux decks d'origine, avant le passage à l'univers d'Aethérys. Certaines idées ont été reprises : le Pantin et sa Défausse forcée, l'Épouvantail, le Père Noël, le Gel et la finition de l'Hiver (Gardiens des Cimes).

## Deck Halloween — *Cauchemar* (corrigé)

**Identité :** contrôle de la main adverse et punition. Le Pantin vide la main adverse, le Tisseur en profite.

**Apothéose — Rideau Final :** inflige 3 dégâts à une cible (créature ou Maître), puis Défausse forcée.

| # | Carte | Type | Coût | ATQ/PV | Effet |
|---|---|---|---|---|---|
| 1 | **Le Pantin** | Créature | 4 | 4/5 | **Passif :** quand il inflige des dégâts de combat, Défausse forcée. **Fil :** déplace le Pantin vers un de tes emplacements vides (il peut encore attaquer ce tour s'il le pouvait). |
| 2 | **L'Épouvantail** | Créature | 2 | 2/4 | **Garde.** |
| 3 | **Citrouille Explosive** | Créature | 2 | 2/2 | **Dernier souffle :** 2 dégâts à la créature en face, ou au Maître adverse si l'emplacement est vide. |
| 4 | **Tisseur d'Ombres** | Créature | 3 | 3/3 | **Passif :** gagne +1 ATQ (permanent, max +3) chaque fois que l'adversaire défausse une carte de sa main, **quelle qu'en soit la cause**. **Fil :** Défausse forcée. |
| 5 | **Ficelle Tranchante** | Sort | 1 | — | 2 dégâts à une créature. |
| 6 | **Voile de Brume** | Sort | 1 | — | Bouclier 2 sur une de tes créatures. |
| 7 | **Appel des Ombres** | Sort | 2 | — | Pioche 1 carte, +1 Fil. |

**Changements par rapport à la v0.1 :**
- Tisseur plafonné et lié aux Défausses forcées (avant : pouvait atteindre 6–7 ATQ pour 3 Énergie).
- Épouvantail : un seul effet, la Garde.
- Voile de Brume : un seul effet, Bouclier 2.
- Appel des Ombres : +1 Fil au lieu de +2.
- Pantin et Tisseur ont un effet Fil, donc le palier Tension a une utilité.

---

## Deck Hiver — *Grand Froid*

**Identité :** le froid qui tue. On fige l'adversaire, le Loup punit tout ce qui est gelé, et chaque créature gelée finit par blesser son propre Maître (Engelures, Grand Blizzard).

**Apothéose — Grand Blizzard :** Gèle toutes les créatures adverses, puis inflige 1 dégât au Maître adverse par créature ainsi gelée.

| # | Carte | Type | Coût | ATQ/PV | Effet |
|---|---|---|---|---|---|
| 1 | **Bigfoot des Cimes** | Créature | 4 | 4/6 | **Quand il est posé :** Gèle la créature en face. **Fil :** +2 ATQ jusqu'à la fin du tour, **uniquement s'il attaque une créature** (pas le Maître). |
| 2 | **Le Père Noël** | Créature | 3 | 1/4 | **Passif :** au début de ton tour, offre un Cadeau au hasard : (a) +1 Énergie ce tour ; (b) 2 dégâts à la créature en face, ou au Maître adverse si l'emplacement est vide. **Fil :** offre immédiatement le Cadeau de ton choix. |
| 3 | **Loup de Givre** | Créature | 2 | 2/3 | **Passif :** +2 ATQ quand il attaque une créature Gelée. |
| 4 | **Esprit du Blizzard** | Créature | 2 | 1/3 | **Engelures :** tant qu'il est en jeu, au début du tour adverse, le Maître adverse perd 1 PV par créature Gelée qu'il contrôle. |
| 5 | **Souffle Glacial** | Sort | 1 | — | 1 dégât à une créature adverse et la Gèle. |
| 6 | **Traîneau de Minuit** | Sort | 1 | — | Déplace une de tes créatures vers un de tes emplacements vides. Elle gagne Bouclier 1. |
| 7 | **Avalanche** | Sort | 3 | — | 2 dégâts à chaque créature adverse Gelée, 1 dégât aux autres. |
