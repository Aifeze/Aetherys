// Aethérys — aide à la lecture des cartes
// Mots-clés, textes courts des cartes, rôles, plans de jeu des factions et synergies.
// Le moteur (engine.js) garde les règles ; ce fichier ne sert qu'à les expliquer.
// Prévu pour les futures cartes de Soutien (équipements, sorts, reliques) : elles réutiliseront
// les mêmes mots-clés, les mêmes rôles et pourront être ajoutées aux synergies (SYN).
(function (root) {
  'use strict';

  // Icônes (SVG 24 × 24, couleur = currentColor)
  const I = {
    invoc: '<path d="M12 2l2.2 6.3L21 9l-5.2 4 1.8 6.6L12 16l-5.6 3.6L8.2 13 3 9l6.8-.7z"/>',
    mort: '<path fill-rule="evenodd" d="M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.4 3 5.4V19a1 1 0 0 0 1 1h1v-2.2h2V20h2v-2.2h2V20h1a1 1 0 0 0 1-1v-3.6c1.8-1 3-2.8 3-5.4 0-4.5-3-8-8-8zM8.6 13.2a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm6.8 0a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2z"/>',
    debut: '<path d="M12 7a6 6 0 0 1 6 6H6a6 6 0 0 1 6-6z"/><path d="M2 16h20v2H2zM11 2h2v3h-2zM3.5 6.2l1.4-1.4 2.1 2.1-1.4 1.4zM17 6.9l2.1-2.1 1.4 1.4-2.1 2.1z"/>',
    fin: '<path d="M14.5 2.5A9.5 9.5 0 1 0 21.5 15 7.5 7.5 0 0 1 14.5 2.5z"/>',
    aura: '<circle cx="12" cy="12" r="3.2"/><path fill="none" stroke="currentColor" stroke-width="2" d="M12 4.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15z" stroke-dasharray="3 2.4"/>',
    charge: '<path d="M13.5 2L5 13.5h6L9.5 22 19 9.5h-6z"/>',
    garde: '<path d="M12 2l8 3v6c0 5.2-3.4 9.4-8 11-4.6-1.6-8-5.8-8-11V5z"/>',
    armure: '<path fill-rule="evenodd" d="M12 2l8 3v6c0 5.2-3.4 9.4-8 11-4.6-1.6-8-5.8-8-11V5zm0 3.2L7 7v4c0 3.4 2 6.3 5 7.7z"/>',
    rempart: '<path d="M3 6h3v2h2V6h3v2h2V6h3v2h2V6h3v15H3z"/>',
    assaut: '<path d="M14.5 3l6.5.1-.1 6.4-9.3 9.3 1.6 1.6-1.4 1.4-2.3-2.3-3 3H3.6l-.1-2.9 3-3-2.3-2.3 1.4-1.4 1.6 1.6z"/>',
    frappe: '<path d="M4 20l7-7M13 4l7 7-3 3-7-7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    gel: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.4 3.6L12 6.2l2.6-2.6M9.4 20.4L12 17.8l2.6 2.6"/></g>',
    envout: '<path d="M9 18.5a2.5 2.5 0 1 1-2.5-2.5H9V4l11-2v13.5a2.5 2.5 0 1 1-2.5-2.5H20V6.4l-8.6 1.6v10.5z"/>',
    affaibli: '<path d="M12 22l-8-9h5V2h6v11h5z"/>',
    sceau: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6l1.6 4.4H18l-3.6 2.7 1.4 4.4L12 14.8l-3.8 2.7 1.4-4.4L6 10.4h4.4z"/>',
    defausse: '<path d="M6 3h9l4 4v14H6z" opacity=".45"/><path d="M4 8l9-2 3 14-9 2z"/>',
    pouvoir: '<path d="M12 1.5L19 8l-3.2 14.5H8.2L5 8z"/>',
    insensible: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    terreur: '<path d="M12 3c4.5 0 8 3.6 8 8 0 2.4-1 4.2-2.4 5.6L19 21h-4l-1-2h-4l-1 2H5l1.4-4.4A7.7 7.7 0 0 1 4 11c0-4.4 3.5-8 8-8zm-3 7a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 9 10zm6 0a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z"/>',
    renaissance: '<path d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.4 2-4.3.2 1.5 1 2.6 2 3C10.6 7.5 11 4.5 12 2z"/>',
    camouflage: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" opacity=".5"/><path d="M3 3l18 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    enracine: '<path d="M11 2h2v9l4-3 1.2 1.6L13 13.4V15l5 3-1 1.7-4-2.4V22h-2v-4.7l-4 2.4-1-1.7 5-3v-1.6L5.8 9.6 7 8l4 3z"/>',
    jeton: '<circle cx="12" cy="12" r="7"/>',
    energie: '<path d="M12 2l7 5v10l-7 5-7-5V7z"/>',
    pose: '<path d="M4 14h6l-6 6h6M13 4h7l-7 8h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    lien: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  };
  const icon = (k, cls) => `<svg class="kwi ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${I[k] || I.invoc}</svg>`;

  // Mots-clés : nom affiché, couleur et définition.
  const KW = {
    invoc: { name: 'Invocation', col: '#ffd86b', def: 'Se déclenche une seule fois, quand tu poses la carte.' },
    mort: { name: 'Dernier souffle', col: '#c9a0ff', def: 'Se déclenche quand la créature est détruite.' },
    debut: { name: 'Début de tour', col: '#ffb46b', def: 'Se déclenche au début de chacun de tes tours.' },
    fin: { name: 'Fin de tour', col: '#9fb4ff', def: 'Se déclenche à la fin de chacun de tes tours, après le combat.' },
    aura: { name: 'Aura', col: '#8fe0ff', def: 'Effet permanent tant que la créature est sur le plateau.' },
    charge: { name: 'Charge', col: '#ffe36b', def: 'Peut attaquer dès le tour où elle est posée (les autres attendent un tour).' },
    garde: { name: 'Garde', col: '#e8c77a', def: 'Quand une créature ennemie, face à un emplacement vide voisin de la Garde, devrait frapper ton Maître, elle frappe la Garde à la place.' },
    armure: { name: 'Armure', col: '#d6d6d6', def: 'Subit 1 dégât de moins à chaque coup (en combat seulement, sauf mention contraire).' },
    rempart: { name: 'Rempart', col: '#e8c77a', def: 'Protège tes autres créatures : la première fois à chaque tour que l’une d’elles subit des dégâts, ils sont réduits.' },
    assaut: { name: 'Assaut', col: '#ff8a6b', def: 'Bonus quand la créature attaque une autre créature (pas le Maître).' },
    frappe: { name: 'Quand elle frappe', col: '#ff8a6b', def: 'Se déclenche quand la créature inflige des dégâts de combat.' },
    gel: { name: 'Gel', col: '#a8e6ff', def: 'Une créature Gelée ne peut pas attaquer jusqu’à la fin du prochain tour de son propriétaire. Elle riposte quand même.' },
    envout: { name: 'Envoûtement', col: '#ff9ad5', def: 'Ne peut pas attaquer à son prochain tour. Ce n’est pas un Gel : les effets liés au Gel ne s’appliquent pas.' },
    affaibli: { name: 'Affaibli', col: '#c58bff', def: 'Malus d’ATQ temporaire, jusqu’à la fin du prochain tour de la créature.' },
    sceau: { name: 'Sceau', col: '#ffe9a8', def: 'Annule entièrement les prochains dégâts que la créature subirait, puis disparaît.' },
    defausse: { name: 'Défausse forcée', col: '#c9a0ff', def: 'L’adversaire défausse une carte de sa main, au hasard.' },
    pouvoir: { name: 'Pouvoir ◆3', col: '#8fd8ff', def: 'Une fois par tour, dépense 3 éclats de ton Fragment : clique la créature sur le plateau. (Puiser utilise le même ◆3 du tour.)' },
    insensible: { name: 'Insensible au Gel', col: '#a8e6ff', def: 'Ne peut pas être Gelée.' },
    terreur: { name: 'Terreur', col: '#ff8a6b', def: 'La créature qu’elle attaque ne riposte pas.' },
    renaissance: { name: 'Renaissance', col: '#ffb46b', def: 'La première fois qu’elle est détruite, elle revient au début de ton tour suivant avec 2 PV.' },
    camouflage: { name: 'Camouflage', col: '#7de0a0', def: 'Les capacités ennemies ne peuvent pas la cibler avant ton prochain tour. Elle peut quand même être attaquée.' },
    enracine: { name: 'Enraciné', col: '#7de0a0', def: 'Ne peut pas changer de camp.' },
    jeton: { name: 'Jeton', col: '#bbb', def: 'Créature créée par un effet. Elle ne va pas dans la défausse.' },
    energie: { name: 'Énergie', col: '#ffd25c', def: 'Sert à payer le coût des cartes (gemme en haut à gauche). 2 au premier tour, +1 à chaque tour, 5 au plus (celui qui commence n’a que 1 Énergie à son tout premier tour). L’Énergie non dépensée est perdue.' },
    pose: { name: 'Vient d’être posée', col: '#bbb', def: 'Une créature ne frappe pas le tour où elle est posée, sauf si elle a Charge.' },
  };

  // Textes des cartes en lignes courtes : mot-clé (k), précision (t), nom de la capacité dans l'univers (n).
  const L = (k, t, n) => ({ k, t, n });
  const LINES = {
    // Ténèbres
    epouvantail: [L('aura', 'une créature qui l’attaque a -1 ATQ pour ce combat.', 'Silhouette Sinistre')],
    fossoyeur: [L('invoc', 'ramène ta meilleure créature détruite de coût 2 ou moins, avec 1 PV.', 'Terre Entrouverte')],
    sorciere: [L('invoc', 'une créature ennemie est Affaiblie (-2 ATQ).', 'Mauvais Œil'), L('mort', 'la créature en face perd 1 ATQ pour de bon.', 'Dernier Maléfice')],
    pantin: [L('frappe', 'Défausse forcée.', 'Contrôle'), L('mort', 'laisse une Marionnette 2/1.', 'Marionnette Infernale'), L('pouvoir', 'Défausse forcée.')],
    cavalier: [L('charge', '', 'Charge Spectrale'), L('terreur', 'la créature qu’il attaque ne riposte pas.', 'Terreur Nocturne')],
    marionnettiste: [L('invoc', 'une créature ennemie frappe son propre Maître (3 dégâts au plus).', 'Contrôle Funeste'), L('aura', 'ton Pantin a +2 ATQ.', 'Lien avec le Pantin')],
    faucheuse: [L('aura', '+1/+1 chaque fois qu’une autre créature meurt (+2/+2 au plus).', 'Moisson'), L('pouvoir', 'détruit une créature ennemie qui a 2 PV ou moins.')],
    maitres: [L('invoc', 'vole une créature ennemie : elle passe de ton côté avec +1/+1 (détruite si tu n’as pas de place).', 'Fils Croisés')],
    marionnette: [L('jeton', 'laissée par le Pantin.')],
    // Givre
    bonhomme: [L('mort', 'Gèle la créature en face (sinon une créature ennemie au hasard).', 'Dernier Flocon')],
    loup: [L('aura', '+2 ATQ si une autre de tes créatures a déjà attaqué ce tour : place-le à droite.', 'Chasse en Meute')],
    viking: [L('insensible', '', 'Sang du Nord'), L('armure', '-1 dégât en combat.', 'Bouclier du Col')],
    noel: [L('aura', 'tes autres créatures ont +1 ATQ.', 'Soutien Alpin'), L('pouvoir', 'Gèle une créature ennemie.', 'Souffle Givrant')],
    dragon: [L('invoc', 'Gèle les 2 créatures ennemies les plus fortes.', 'Tempête des Hautes-Cimes')],
    yeti: [L('charge', ''), L('armure', '-1 dégât, toujours.', 'Robustesse')],
    reine: [L('invoc', 'Gèle toutes les créatures ennemies.', 'Tempête de Givre'), L('aura', 'tes créatures infligent +2 dégâts aux créatures Gelées.', 'Couronne Éternelle')],
    cimes: [L('invoc', 'Gèle toutes les créatures ennemies, puis 1 dégât au Maître adverse par créature Gelée.', 'Hiver du Fragment')],
    // Lumière
    cherubin: [L('invoc', 'une autre de tes créatures gagne +1/+1.', 'Petite Bénédiction')],
    oracle: [L('invoc', 'prends la plus chère des 2 cartes du dessus de ta pioche.', 'Présage Solaire')],
    seraphin: [L('invoc', 'une autre de tes créatures perd Gel et malus, et gagne +1 ATQ.', 'Encens Sacré')],
    paladin: [L('rempart', '-2 dégâts de combat.', 'Égide de Soléria')],
    deesse: [L('invoc', 'tes autres créatures récupèrent 3 PV et ont +1 ATQ ce tour.', 'Lumière Guérisseuse')],
    phenix: [L('renaissance', 'une fois, avec 2 PV (pas s’il était Gelé).', 'Renaissance'), L('pouvoir', '1 dégât à chaque créature ennemie.', 'Flammes Purificatrices')],
    archange: [L('invoc', '2 dégâts à une créature ennemie (4 aux Ténèbres).', 'Lumière Purificatrice'), L('aura', 'tes autres créatures ont +1 ATQ.', 'Aura Solaire')],
    trinite: [L('invoc', 'tes créatures perdent Gel et malus, ta meilleure créature détruite revient, et le Maître adverse subit 1 dégât par créature que tu contrôles (2 au plus).', 'Aube Purificatrice')],
    // Forge
    apprenti: [L('invoc', 'une autre de tes créatures gagne +1 ATQ.', 'Premier Affûtage')],
    mineur: [L('debut', '+1 Énergie.', 'Filon de Braise')],
    nain: [L('assaut', '+2 ATQ.', 'Frappe d’Avant-Garde')],
    forgeron: [L('invoc', 'une autre de tes créatures gagne +1/+2 (+2/+2 si c’est le Golem).', 'Acier Trempé')],
    golem: [L('garde', ''), L('aura', 'tes créatures voisines subissent 1 dégât de moins.', 'Gardien de la Forge')],
    runes: [L('invoc', 'Sceau sur 2 autres de tes créatures.', 'Sceau Protecteur'), L('pouvoir', 'Sceau sur une de tes créatures.')],
    roinains: [L('aura', 'tes autres Nains ont +1 ATQ.', 'Seigneur des Monts'), L('debut', '+1 Énergie.', 'Richesse des Profondeurs')],
    freres: [L('mort', 'le Nain, le Forgeron et le Mineur arrivent dans tes emplacements vides.', 'Fraternité d’Acier')],
    // Abysses
    crabe: [L('armure', '-1 dégât en combat.', 'Carapace Épaisse')],
    sirene: [L('invoc', 'Envoûte une créature ennemie.', 'Chant des Profondeurs')],
    gardien: [L('garde', ''), L('rempart', '-1 dégât de combat.', 'Rempart de Corail')],
    pirate: [L('invoc', '+1 Énergie ce tour, et l’adversaire aura 1 Énergie de moins à son prochain tour.', 'Butin Englouti')],
    roimers: [L('invoc', 'les 2 créatures ennemies les plus fortes sont Affaiblies (-2 ATQ).', 'Marée Descendante'), L('aura', 'tes créatures infligent +1 dégât aux Affaiblies.', 'Pression Royale'), L('pouvoir', 'Affaiblit une créature (-2 ATQ).')],
    kraken: [L('assaut', '2 dégâts à une autre créature ennemie.', 'Tentacules Déchaînés'), L('insensible', '', 'Titan des Profondeurs')],
    leviathan: [L('invoc', '2 dégâts à toutes les autres créatures, des deux camps.', 'Onde de Ruine')],
    monstres: [L('invoc', '2 dégâts à toutes les créatures ennemies ; les survivantes sont Affaiblies (-2 ATQ).', 'Raz-de-Néant')],
    // Nature
    fee: [L('invoc', 'une autre de tes créatures récupère 2 PV et gagne +0/+1.', 'Rosée Vivifiante')],
    dryade: [L('invoc', 'jusqu’à 2 Pousses 1/1 dans tes emplacements vides.', 'Réveil du Sous-Bois')],
    elfe: [L('invoc', '2 dégâts à une créature ennemie.', 'Flèche des Lisières')],
    centaure: [L('charge', ''), L('assaut', '+1 ATQ à sa première attaque.', 'Élan du Gué')],
    druide: [L('aura', 'la première créature que tu poses chaque tour gagne +1/+1.', 'Croissance Guidée'), L('pouvoir', 'une créature gagne +1/+1.')],
    bigfoot: [L('camouflage', '', 'Camouflage'), L('assaut', '+2 ATQ contre une créature blessée.', 'Force Sauvage')],
    arbre: [L('rempart', '-2 dégâts, de toute source.', 'Abri des Racines'), L('debut', 'récupère 2 PV.', 'Sève Millénaire'), L('enracine', '')],
    vie: [L('invoc', 'des Pousses 1/1 remplissent tes emplacements vides.', 'Réveil de Sylvaris'), L('fin', 'tes autres créatures gagnent +0/+1.', 'Cœur de la Forêt')],
    pousse: [L('jeton', 'créature végétale.')],
  };

  // Rôles : à quoi sert la carte dans le plan de jeu. Les futures cartes de Soutien utiliseront les mêmes.
  const ROLES = {
    ouverture: { name: 'Ouverture', def: 'Peu chère : à poser dans les premiers tours pour occuper un couloir.' },
    moteur: { name: 'Moteur', def: 'Te donne un avantage qui grandit chaque tour (Énergie, croissance).' },
    renfort: { name: 'Renfort', def: 'Rend tes autres créatures plus fortes.' },
    protection: { name: 'Protection', def: 'Garde tes créatures ou ton Maître en vie.' },
    controle: { name: 'Contrôle', def: 'Empêche les créatures adverses d’agir ou les affaiblit.' },
    frappe: { name: 'Frappe', def: 'Inflige des dégâts ou gagne les échanges en combat.' },
    finisseur: { name: 'Finisseur', def: 'Carte chère et puissante, pour conclure la partie.' },
    retour: { name: 'Retour', def: 'Ramène ou remplace des créatures détruites.' },
  };
  const ROLE = {
    epouvantail: 'ouverture', fossoyeur: 'retour', sorciere: 'controle', pantin: 'controle', cavalier: 'frappe', marionnettiste: 'controle', faucheuse: 'finisseur',
    bonhomme: 'ouverture', loup: 'frappe', viking: 'protection', noel: 'renfort', dragon: 'controle', yeti: 'frappe', reine: 'finisseur',
    cherubin: 'renfort', oracle: 'moteur', seraphin: 'renfort', paladin: 'protection', deesse: 'protection', phenix: 'finisseur', archange: 'finisseur',
    apprenti: 'renfort', mineur: 'moteur', nain: 'frappe', forgeron: 'renfort', golem: 'protection', runes: 'protection', roinains: 'moteur',
    crabe: 'ouverture', sirene: 'controle', gardien: 'protection', pirate: 'moteur', roimers: 'controle', kraken: 'finisseur', leviathan: 'frappe',
    fee: 'ouverture', dryade: 'ouverture', elfe: 'frappe', centaure: 'frappe', druide: 'moteur', bigfoot: 'finisseur', arbre: 'protection',
    maitres: 'controle', cimes: 'controle', trinite: 'retour', freres: 'retour', monstres: 'controle', vie: 'renfort',
  };

  // Plan de jeu de chaque faction (trois temps) et ses synergies.
  // SYN : une carte clé (key) et les cartes qui vont avec elle (with). Survoler l'une surligne les autres.
  const PLAN = {
    T: {
      style: 'Contrôle et usure',
      resume: 'Gêne l’adversaire plutôt que de le frapper de face : affaiblis ses créatures, vide sa main, retourne ses pièces contre lui. Tes pertes nourrissent la Faucheuse.',
      steps: ['Tours 1-2 : Épouvantail et Fossoyeur tiennent les couloirs à bas prix.', 'Tours 3-4 : Sorcière et Pantin affaiblissent et font défausser.', 'Tours 5+ : Marionnettiste et Faucheuse concluent ; garde l’Éveil pour voler la meilleure créature adverse.'],
      syn: [
        { key: 'marionnettiste', with: ['pantin'], txt: 'Le Pantin passe à 5 ATQ : chacun de ses coups fait défausser.' },
        { key: 'faucheuse', with: ['epouvantail', 'pantin', 'sorciere'], txt: 'Chaque mort, même la tienne, fait grandir la Faucheuse : pose-la avant les gros échanges.' },
        { key: 'fossoyeur', with: ['epouvantail'], txt: 'Laisse l’Épouvantail mourir en premier : le Fossoyeur le ramène.' },
        { key: 'cavalier', with: ['sorciere'], txt: 'Terreur : le Cavalier frappe sans riposte ; affaiblis d’abord la cible pour qu’elle meure.' },
      ],
    },
    G: {
      style: 'Gel et frappe',
      resume: 'Gèle les créatures adverses pour qu’elles ne puissent pas attaquer, puis frappe fort : sous la Reine, tes créatures font +2 dégâts aux Gelées.',
      steps: ['Tours 1-2 : Bonhomme de Neige et Loup Blanc.', 'Tours 3-4 : Père Noël (+1 ATQ à tous) ou Dragon pour geler les menaces.', 'Tours 5+ : Reine des Glaces ou Yéti ; l’Éveil gèle tout et frappe le Maître.'],
      syn: [
        { key: 'reine', with: ['bonhomme', 'dragon', 'noel', 'cimes'], txt: 'Couronne Éternelle : +2 dégâts contre chaque créature Gelée.' },
        { key: 'cimes', with: ['dragon', 'noel', 'bonhomme', 'reine'], txt: 'Plus il y a de créatures Gelées, plus le Maître adverse perd de PV.' },
        { key: 'noel', with: ['loup', 'yeti', 'viking', 'bonhomme'], txt: 'Soutien Alpin : +1 ATQ à toutes tes autres créatures.' },
        { key: 'loup', with: ['yeti', 'viking', 'noel'], txt: 'Le Loup a +2 ATQ si une autre créature attaque avant lui : place-le à droite.' },
      ],
    },
    L: {
      style: 'Protection et renforts',
      resume: 'Garde tes créatures en vie et renforce-les : le Paladin réduit les dégâts, la Déesse soigne, le Séraphin retire Gel et malus. Tu gagnes les échanges un par un.',
      steps: ['Tours 1-2 : Chérubin et Oracle (prends une bonne carte).', 'Tours 3-4 : Paladin pour protéger, Séraphin contre le Gel.', 'Tours 5+ : Archange (+1 ATQ à tous) ou Phénix ; l’Éveil ramène une créature et frappe le Maître.'],
      syn: [
        { key: 'archange', with: ['cherubin', 'oracle', 'seraphin', 'paladin'], txt: 'Aura Solaire : +1 ATQ à toutes tes autres créatures.' },
        { key: 'paladin', with: ['cherubin', 'oracle', 'seraphin', 'deesse'], txt: 'Égide : la première attaque reçue chaque tour fait 2 dégâts de moins.' },
        { key: 'deesse', with: ['paladin', 'phenix', 'archange'], txt: 'Soigne 3 PV à tous : pose-la après un tour de combat difficile.' },
        { key: 'seraphin', with: ['phenix', 'archange', 'paladin'], txt: 'Retire Gel et malus : indispensable contre le Givre et les Abysses.' },
      ],
    },
    F: {
      style: 'Économie et Nains',
      resume: 'Gagne de l’Énergie en plus avec le Mineur et le Roi des Nains pour poser tes grosses cartes avant l’adversaire. Renforce tes Nains et protège-les avec le Golem.',
      steps: ['Tours 1-2 : Apprenti et surtout Mineur (+1 Énergie chaque tour).', 'Tours 3-4 : Nain et Forgeron ; le Golem au centre protège ses deux voisins.', 'Tours 5+ : Roi des Nains (+1 ATQ aux Nains, +1 Énergie) ; l’Éveil revient en trois Nains à sa mort.'],
      syn: [
        { key: 'roinains', with: ['apprenti', 'mineur', 'nain', 'forgeron', 'runes'], txt: 'Seigneur des Monts : tes autres Nains ont +1 ATQ.' },
        { key: 'forgeron', with: ['golem'], txt: 'Acier Trempé donne +2/+2 au Golem au lieu de +1/+2.' },
        { key: 'golem', with: ['nain', 'forgeron', 'mineur', 'runes'], txt: 'Place le Golem au centre : ses deux voisins subissent 1 dégât de moins.' },
        { key: 'mineur', with: ['roinains', 'golem', 'runes'], txt: 'Le Mineur posé tôt te donne +1 Énergie à chaque tour : tes cartes à 4-5 arrivent plus vite.' },
      ],
    },
    A: {
      style: 'Affaiblir et noyer',
      resume: 'Affaiblis les créatures adverses puis profite du bonus du Roi des Mers contre elles. Le Pirate vole de l’Énergie, la Sirène empêche une attaque, le Léviathan nettoie tout le plateau.',
      steps: ['Tours 1-2 : Crabe et Sirène.', 'Tours 3-4 : Gardien (Garde) et Pirate (vol d’Énergie).', 'Tours 5+ : Roi des Mers, Kraken ou Léviathan ; l’Éveil frappe toutes les créatures ennemies.'],
      syn: [
        { key: 'roimers', with: ['monstres', 'sirene', 'kraken'], txt: 'Pression Royale : +1 dégât contre chaque créature Affaiblie.' },
        { key: 'leviathan', with: ['crabe', 'gardien'], txt: 'L’Onde de Ruine touche aussi tes créatures : le Crabe (Armure) et le Gardien (5 PV) y survivent.' },
        { key: 'kraken', with: ['roimers', 'leviathan'], txt: 'Les Tentacules finissent les créatures déjà abîmées.' },
        { key: 'gardien', with: ['crabe', 'sirene', 'pirate'], txt: 'Garde + Rempart : protège ton Maître et tes petites créatures.' },
      ],
    },
    N: {
      style: 'Nombre et croissance',
      resume: 'Remplis le plateau puis fais grandir tes créatures : Druide, Fée et Gardiens de la Vie les rendent plus solides à chaque tour. L’Elfe blesse, Bigfoot achève les blessés.',
      steps: ['Tours 1-2 : Fée et Dryade (des Pousses remplissent les couloirs).', 'Tours 3-4 : Elfe ou Centaure (Charge) ; Druide dès que possible.', 'Tours 5+ : Bigfoot ou Arbre Ancien ; l’Éveil remplit le plateau et fait grandir tout le monde.'],
      syn: [
        { key: 'druide', with: ['fee', 'dryade', 'elfe', 'centaure', 'bigfoot'], txt: 'Croissance Guidée : la première créature posée chaque tour gagne +1/+1.' },
        { key: 'bigfoot', with: ['elfe', 'centaure'], txt: 'Force Sauvage : +2 ATQ contre une créature blessée ; l’Elfe la blesse d’abord.' },
        { key: 'vie', with: ['dryade', 'arbre', 'fee'], txt: 'Les Pousses et tes créatures gagnent des PV à chaque fin de tour.' },
        { key: 'arbre', with: ['fee', 'dryade', 'druide'], txt: 'Abri des Racines protège tes petites créatures ; l’Arbre se soigne seul.' },
      ],
    },
  };

  // Synergies d'une carte : liste de { other: [ids], txt } (dans les deux sens).
  function synergiesOf(id, f) {
    const P = PLAN[f]; if (!P) return [];
    const out = [];
    for (const s of P.syn) {
      if (s.key === id) out.push({ other: s.with.filter((x) => x !== id), txt: s.txt, key: id });
      else if (s.with.includes(id)) out.push({ other: [s.key], txt: s.txt, key: s.key });
    }
    return out;
  }

  const Help = { I, icon, KW, LINES, ROLES, ROLE, PLAN, synergiesOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = Help;
  else root.Help = Help;
})(typeof window !== 'undefined' ? window : globalThis);
