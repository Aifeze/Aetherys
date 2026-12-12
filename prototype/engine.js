// Aethérys — La Guerre des Fragments
// Moteur de jeu — règles v0.6 (voir REGLES.md)
// Fonctionne dans le navigateur (window.Engine) et dans Node (module.exports).
(function (root) {
  'use strict';

  // ---------------------------------------------------------------------------
  // Factions
  // ---------------------------------------------------------------------------
  const FACTIONS = {
    T: { name: 'Les Ténèbres', realm: 'Noctéris', short: 'Ténèbres', motto: 'Rien n’échappe aux ténèbres.', icon: '💀',
      color: '#a35cff', bg: '#1b1024', cards: ['epouvantail', 'fossoyeur', 'sorciere', 'pantin', 'cavalier', 'marionnettiste', 'faucheuse'], awaken: 'maitres' },
    G: { name: 'Le Givre', realm: 'Glacéria', short: 'Givre', motto: 'Même le temps finit par geler.', icon: '🏔️',
      color: '#7fd3ff', bg: '#0e1d30', cards: ['bonhomme', 'loup', 'viking', 'noel', 'dragon', 'yeti', 'reine'], awaken: 'cimes' },
    L: { name: 'La Lumière', realm: 'Soléria', short: 'Lumière', motto: 'Toute nuit connaît son aurore.', icon: '☀️',
      color: '#ffd36b', bg: '#2a2312', cards: ['cherubin', 'oracle', 'seraphin', 'paladin', 'deesse', 'phenix', 'archange'], awaken: 'trinite' },
    F: { name: 'La Forge', realm: 'Khardûm', short: 'Forge', motto: 'Forgés dans le feu, unis dans l’acier.', icon: '⚒️',
      color: '#ff8a3d', bg: '#28150c', cards: ['apprenti', 'mineur', 'nain', 'forgeron', 'golem', 'runes', 'roinains'], awaken: 'freres' },
    A: { name: 'Les Abysses', realm: 'Néréthys', short: 'Abysses', motto: 'Tout finit par sombrer.', icon: '🔱',
      color: '#75e4d1', bg: '#092832', cards: ['crabe', 'sirene', 'gardien', 'pirate', 'roimers', 'kraken', 'leviathan'], awaken: 'monstres' },
    N: { name: 'La Nature', realm: 'Sylvaris', short: 'Nature', motto: 'La nature reprend toujours ses droits.', icon: '🍃',
      color: '#56c68d', bg: '#172c1e', cards: ['fee', 'dryade', 'elfe', 'centaure', 'druide', 'bigfoot', 'arbre'], awaken: 'vie' },
  };

  // ---------------------------------------------------------------------------
  // Cartes
  // play : cible de l'effet à l'invocation ('enemy' | 'ally' | undefined)
  // fil  : cible du pouvoir ◆3 (3 Éclats) ('enemy' | 'ally' | 'none')
  // ---------------------------------------------------------------------------
  const CARDS = {
    // --- Ténèbres ---
    epouvantail: { f: 'T', name: 'L’Épouvantail', cost: 1, atk: 1, hp: 3, rarity: 'Commune', race: 'Construction Maudite',
      text: 'Silhouette Sinistre : une créature qui attaque l’Épouvantail a -1 ATQ pour ce combat.' },
    fossoyeur: { f: 'T', name: 'Le Fossoyeur', cost: 2, atk: 2, hp: 3, rarity: 'Rare', race: 'Gardien des Tombes',
      text: 'Terre Entrouverte : à l’invocation, ramène ta créature détruite de coût 2 ou moins la plus forte dans un emplacement vide, avec 1 PV.' },
    sorciere: { f: 'T', name: 'La Sorcière', cost: 3, atk: 2, hp: 4, rarity: 'Épique', race: 'Ensorceleuse', play: 'enemy',
      text: 'Mauvais Œil : à l’invocation, une créature ennemie a -2 ATQ jusqu’à la fin de son prochain tour. Dernier Maléfice : à sa mort, la créature en face perd 1 ATQ.' },
    pantin: { f: 'T', name: 'Le Pantin', cost: 3, atk: 3, hp: 4, rarity: 'Légendaire', race: 'Marionnette Maudite', fil: 'none',
      text: 'Contrôle : quand il inflige des dégâts de combat, Défausse forcée. Marionnette Infernale : à sa mort, laisse une Marionnette 2/1. ◆3 : Défausse forcée.' },
    cavalier: { f: 'T', name: 'Le Cavalier Sans Tête', cost: 4, atk: 3, hp: 4, rarity: 'Épique', race: 'Cavalier Spectral', charge: true,
      text: 'Charge Spectrale : peut attaquer le tour où il est posé. Terreur Nocturne : la créature qu’il attaque ne riposte pas.' },
    marionnettiste: { f: 'T', name: 'Le Marionnettiste', cost: 5, atk: 3, hp: 4, rarity: 'Légendaire', race: 'Maître des Ombres', play: 'enemy',
      text: 'Contrôle Funeste : à l’invocation, une créature ennemie frappe son propre Maître avec son ATQ (3 au plus). Lien avec le Pantin : ton Pantin a +2 ATQ.' },
    faucheuse: { f: 'T', name: 'La Faucheuse', cost: 5, atk: 4, hp: 4, rarity: 'Légendaire', race: 'Esprit', fil: 'enemy',
      text: 'Moisson : quand une autre créature est détruite, +1/+1 (max +2). ◆3 : détruit une créature ennemie qui a 2 PV ou moins.' },
    maitres: { f: 'T', name: 'Les Maîtres du Destin', awaken: true, atk: 3, hp: 4, rarity: 'Légendaire', race: 'Duo Maudit', play: 'enemy',
      text: 'Fils Croisés : prends le contrôle d’une créature ennemie (elle rejoint un de tes emplacements vides, sinon elle est détruite). Destin Forcé : elle gagne +1/+1.' },
    marionnette: { f: 'T', name: 'Marionnette', token: true, art: 'pantin', atk: 2, hp: 1, rarity: 'Jeton', race: 'Marionnette', text: 'Laissée par le Pantin.' },

    // --- Givre ---
    bonhomme: { f: 'G', name: 'Le Bonhomme de Neige', cost: 1, atk: 1, hp: 2, rarity: 'Commune', race: 'Sentinelle de Neige',
      text: 'Dernier Flocon : à sa mort, Gèle la créature en face (ou une créature ennemie au hasard).' },
    loup: { f: 'G', name: 'Le Loup Blanc', cost: 2, atk: 2, hp: 3, rarity: 'Rare', race: 'Bête de Meute',
      text: 'Chasse en Meute : +2 ATQ si une autre de tes créatures a déjà attaqué ce tour.' },
    viking: { f: 'G', name: 'Le Viking', cost: 3, atk: 3, hp: 5, rarity: 'Épique', race: 'Guerrier des Cimes',
      text: 'Sang du Nord : ne peut pas être Gelé. Bouclier du Col : subit 1 dégât de combat de moins.' },
    noel: { f: 'G', name: 'Le Père Noël', cost: 3, atk: 1, hp: 4, rarity: 'Légendaire', race: 'Gardien de la Montagne', fil: 'enemy',
      text: 'Soutien Alpin : tes autres créatures ont +1 ATQ. ◆3 : Souffle Givrant, Gèle une créature ennemie.' },
    dragon: { f: 'G', name: 'Le Dragon de Givre', cost: 4, atk: 3, hp: 5, rarity: 'Épique', race: 'Dragon',
      text: 'Tempête des Hautes-Cimes : à l’invocation, Gèle les 2 créatures ennemies les plus fortes.' },
    yeti: { f: 'G', name: 'Le Yéti', cost: 5, atk: 5, hp: 5, rarity: 'Légendaire', race: 'Bête des Montagnes', charge: true,
      text: 'Charge : peut attaquer le tour où il est posé. Robustesse : subit 1 dégât de moins.' },
    reine: { f: 'G', name: 'La Reine des Glaces', cost: 5, atk: 4, hp: 6, rarity: 'Légendaire', race: 'Souveraine de Glace',
      text: 'Tempête de Givre : à l’invocation, Gèle toutes les créatures ennemies. Couronne Éternelle : tes créatures infligent +2 dégâts aux créatures Gelées.' },
    cimes: { f: 'G', name: 'Les Gardiens des Cimes', awaken: true, atk: 4, hp: 6, rarity: 'Légendaire', race: 'Trio de Protecteurs',
      text: 'Hiver du Fragment : Gèle toutes les créatures ennemies, puis le Maître adverse perd 1 PV par créature Gelée.' },

    // --- Lumière ---
    cherubin: { f: 'L', name: 'Le Chérubin', cost: 1, atk: 1, hp: 2, rarity: 'Commune', race: 'Messager Céleste', play: 'ally',
      text: 'Petite Bénédiction : à l’invocation, une autre de tes créatures gagne +1/+1.' },
    oracle: { f: 'L', name: 'L’Oracle Solaire', cost: 2, atk: 2, hp: 3, rarity: 'Rare', race: 'Voyant de l’Aube',
      text: 'Présage Solaire : à l’invocation, regarde les 2 cartes du dessus de ta pioche, prends la plus chère et place l’autre dessous.' },
    seraphin: { f: 'L', name: 'Le Séraphin', cost: 2, atk: 2, hp: 3, rarity: 'Épique', race: 'Ange Purificateur', play: 'ally',
      text: 'Encens Sacré : à l’invocation, une autre de tes créatures perd Gel et malus d’ATQ, et gagne +1 ATQ.' },
    paladin: { f: 'L', name: 'Le Paladin', cost: 3, atk: 3, hp: 5, rarity: 'Épique', race: 'Chevalier Solaire',
      text: 'Égide de Soléria : la première fois à chaque tour qu’une autre de tes créatures subit des dégâts de combat, ils sont réduits de 2.' },
    deesse: { f: 'L', name: 'La Déesse de l’Aube', cost: 4, atk: 3, hp: 5, rarity: 'Légendaire', race: 'Divinité Solaire',
      text: 'Lumière Guérisseuse : à l’invocation, tes autres créatures récupèrent 3 PV et gagnent +1 ATQ jusqu’à la fin du tour.' },
    phenix: { f: 'L', name: 'Le Phénix', cost: 5, atk: 4, hp: 4, rarity: 'Légendaire', race: 'Phénix', fil: 'none',
      text: 'Renaissance : la première fois qu’il est détruit, il revient au début de ton tour suivant avec 2 PV, sauf s’il était Gelé. ◆3 : Flammes Purificatrices, 1 dégât à chaque créature ennemie.' },
    archange: { f: 'L', name: 'L’Archange du Soleil', cost: 5, atk: 4, hp: 5, rarity: 'Légendaire', race: 'Ange', play: 'enemy',
      text: 'Lumière Purificatrice : à l’invocation, 2 dégâts à une créature ennemie (4 si elle est des Ténèbres). Aura Solaire : tes autres créatures ont +1 ATQ.' },
    trinite: { f: 'L', name: 'La Trinité de l’Aube', awaken: true, atk: 4, hp: 6, rarity: 'Légendaire', race: 'Trio Céleste',
      text: 'Aube Purificatrice : tes créatures perdent Gel et malus. Seconde Aurore : ramène ta créature détruite la plus forte dans un emplacement vide. Jugement : le Maître adverse subit 1 dégât par créature que tu contrôles (2 au plus).' },

    // --- Forge ---
    apprenti: { f: 'F', name: 'L’Apprenti Forgeron', cost: 1, atk: 1, hp: 3, rarity: 'Commune', race: 'Nain Apprenti', nain: true, play: 'ally',
      text: 'Premier Affûtage : à l’invocation, une autre de tes créatures gagne +1 ATQ.' },
    mineur: { f: 'F', name: 'Le Mineur', cost: 2, atk: 1, hp: 3, rarity: 'Rare', race: 'Nain Prospecteur', nain: true,
      text: 'Filon de Braise : au début de ton tour, +1 Énergie.' },
    nain: { f: 'F', name: 'Le Nain', cost: 3, atk: 3, hp: 5, rarity: 'Épique', race: 'Nain Guerrier', nain: true,
      text: 'Frappe d’Avant-Garde : +2 ATQ quand il attaque une créature.' },
    forgeron: { f: 'F', name: 'Le Forgeron', cost: 3, atk: 3, hp: 4, rarity: 'Légendaire', race: 'Nain Artisan', nain: true, play: 'ally',
      text: 'Acier Trempé : à l’invocation, une autre de tes créatures gagne +1/+2 (+2/+2 si c’est le Golem de Fer).' },
    golem: { f: 'F', name: 'Le Golem de Fer', cost: 4, atk: 3, hp: 6, rarity: 'Épique', race: 'Golem', garde: true,
      text: 'Garde. Gardien de la Forge : tes créatures adjacentes subissent 1 dégât de moins.' },
    runes: { f: 'F', name: 'Le Maître des Runes', cost: 4, atk: 2, hp: 5, rarity: 'Légendaire', race: 'Nain Runegraveur', nain: true, fil: 'ally',
      text: 'Sceau Protecteur : à l’invocation, 2 autres de tes créatures ignorent les prochains dégâts qu’elles subiraient. ◆3 : Sceau sur une créature.' },
    roinains: { f: 'F', name: 'Le Roi des Nains', cost: 5, atk: 4, hp: 6, rarity: 'Légendaire', race: 'Nain Roi', nain: true,
      text: 'Seigneur des Monts : tes autres Nains ont +1 ATQ. Richesse des Profondeurs : au début de ton tour, +1 Énergie.' },
    freres: { f: 'F', name: 'Les Frères de l’Enclume', awaken: true, atk: 5, hp: 6, rarity: 'Légendaire', race: 'Fraternité Naine',
      text: 'Fraternité d’Acier : à sa mort, le Nain, le Forgeron et le Mineur arrivent dans tes emplacements vides.' },

    // --- Abysses ---
    crabe: { f: 'A', name: 'Le Crabe Géant', cost: 1, atk: 1, hp: 3, rarity: 'Commune', race: 'Crustacé des Fonds',
      text: 'Carapace Épaisse : subit 1 dégât de combat de moins.' },
    sirene: { f: 'A', name: 'La Sirène', cost: 2, atk: 2, hp: 3, rarity: 'Épique', race: 'Envoûteuse Marine', play: 'enemy',
      text: 'Chant des Profondeurs : à l’invocation, une créature ennemie est Envoûtée : elle ne peut pas attaquer à son prochain tour.' },
    gardien: { f: 'A', name: 'Le Gardien des Abysses', cost: 3, atk: 2, hp: 5, rarity: 'Rare', race: 'Sentinelle de Néréthys', garde: true,
      text: 'Garde. Rempart de Corail : la première fois à chaque tour qu’une autre de tes créatures subit des dégâts de combat, ils sont réduits de 1.' },
    pirate: { f: 'A', name: 'Le Pirate Maudit', cost: 3, atk: 3, hp: 4, rarity: 'Épique', race: 'Corsaire Englouti',
      text: 'Butin Englouti : à l’invocation, +1 Énergie ce tour. Dîme des Épaves : l’adversaire a 1 Énergie de moins à son prochain tour.' },
    roimers: { f: 'A', name: 'Le Roi des Mers', cost: 4, atk: 3, hp: 5, rarity: 'Légendaire', race: 'Souverain des Marées', fil: 'enemy',
      text: 'Marée Descendante : à l’invocation, les 2 créatures ennemies les plus fortes ont -2 ATQ jusqu’à la fin de leur prochain tour. Pression Royale : tes créatures infligent +1 dégât aux créatures affaiblies. ◆3 : -2 ATQ à une créature.' },
    kraken: { f: 'A', name: 'Le Kraken', cost: 5, atk: 5, hp: 6, rarity: 'Légendaire', race: 'Titan Tentaculaire',
      text: 'Tentacules Déchaînés : quand il attaque une créature, il inflige aussi 2 dégâts à une autre créature ennemie. Titan des Profondeurs : ne peut pas être Gelé.' },
    leviathan: { f: 'A', name: 'Le Léviathan', cost: 5, atk: 5, hp: 5, rarity: 'Légendaire', race: 'Titan Serpentin',
      text: 'Onde de Ruine : à l’invocation, 2 dégâts à toutes les autres créatures, des deux camps.' },
    monstres: { f: 'A', name: 'Les Monstres du Néant', awaken: true, atk: 5, hp: 6, rarity: 'Légendaire', race: 'Duo de Titans',
      text: 'Raz-de-Néant : 2 dégâts à toutes les créatures ennemies. Pression des Fonds : les survivantes ont -2 ATQ jusqu’à la fin de leur prochain tour.' },

    // --- Nature ---
    fee: { f: 'N', name: 'La Fée', cost: 1, atk: 1, hp: 2, rarity: 'Commune', race: 'Esprit des Fougères', play: 'ally',
      text: 'Rosée Vivifiante : à l’invocation, une autre de tes créatures récupère 2 PV et gagne +0/+1.' },
    dryade: { f: 'N', name: 'La Dryade', cost: 2, atk: 1, hp: 2, rarity: 'Rare', race: 'Esprit Végétal',
      text: 'Réveil du Sous-Bois : à l’invocation, des Pousses 1/1 poussent dans tes emplacements vides (2 au plus).' },
    elfe: { f: 'N', name: 'L’Elfe', cost: 3, atk: 3, hp: 3, rarity: 'Épique', race: 'Archer des Lisières', play: 'enemy',
      text: 'Flèche des Lisières : à l’invocation, 2 dégâts à une créature ennemie.' },
    centaure: { f: 'N', name: 'Le Centaure', cost: 3, atk: 3, hp: 3, rarity: 'Épique', race: 'Éclaireur des Bois', charge: true,
      text: 'Charge : peut attaquer le tour où il est posé. Élan du Gué : +1 ATQ lors de sa première attaque.' },
    druide: { f: 'N', name: 'Le Druide', cost: 4, atk: 3, hp: 5, rarity: 'Légendaire', race: 'Sage de Sylvaris', fil: 'ally',
      text: 'Croissance Guidée : la première créature que tu poses chaque tour gagne +1/+1. ◆3 : une créature gagne +1/+1.' },
    bigfoot: { f: 'N', name: 'Bigfoot', cost: 5, atk: 5, hp: 5, rarity: 'Légendaire', race: 'Bête de Sylvaris',
      text: 'Camouflage : les capacités ennemies ne peuvent pas le cibler avant ton prochain tour. Force Sauvage : +2 ATQ contre une créature blessée.' },
    arbre: { f: 'N', name: 'L’Arbre Ancien', cost: 5, atk: 3, hp: 7, rarity: 'Légendaire', race: 'Chêne Primordial',
      text: 'Abri des Racines : la première fois à chaque tour qu’une autre de tes créatures subit des dégâts, ils sont réduits de 2. Sève Millénaire : au début de ton tour, récupère 2 PV. Enraciné : ne peut pas changer de camp.' },
    vie: { f: 'N', name: 'Les Gardiens de la Vie', awaken: true, atk: 4, hp: 6, rarity: 'Légendaire', race: 'Trio de Protecteurs',
      text: 'Réveil de Sylvaris : des Pousses 1/1 poussent dans tes emplacements vides. Cœur de la Forêt : à la fin de ton tour, tes autres créatures gagnent +0/+1.' },
    pousse: { f: 'N', name: 'Pousse', token: true, art: 'dryade', atk: 1, hp: 1, rarity: 'Jeton', race: 'Végétal', text: 'Créature végétale.' },
  };
  Object.entries(CARDS).forEach(([id, c]) => { c.id = id; c.art = c.art || id; c.cost = c.cost || 0; });

  // Réglages modifiables pour les simulations.
  const T = { masterHp: 12, rideau: 10, firstEnergy: 1, faucheuseMax: 2, trample: true, awakenOnce: true, phenixFrost: true, noFreeze: ['viking', 'kraken'], vieMode: 'hp', rooted: ['arbre'], judgeMax: 2, archDark: 4 };
  const MAX_FILS = 6, MAX_ENERGY = 5, HAND_LIMIT = 4, HAND_REFILL = 3;
  const LANES = ['Gauche', 'Centre', 'Droite'];

  // ---------------------------------------------------------------------------
  // Outils
  // ---------------------------------------------------------------------------
  const rnd = (n) => Math.floor(Math.random() * n);
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const opp = (i) => 1 - i;
  const nm = (c) => CARDS[c.id].name;
  function log(G, msg) { if (!G.silent) G.log.push(msg); }
  // Journal d'animation : l'interface rejoue chaque étape (instantané de l'état + type d'événement).
  // Inactif pendant les simulations et les calculs de l'IA (G.silent ou G.fxOn absent).
  function fx(G, k, o) {
    if (G.silent || !G.fxOn) return;
    const snap = cloneG(G); snap.log = G.log.slice(); snap.fx = null;
    G.fx.push(Object.assign({ k, snap }, o || {}));
  }
  function who(G, i) { return G.players[i].label; }

  function blank(id) {
    const d = CARDS[id];
    return { atk: d.atk, hp: d.hp, maxHp: d.hp, shield: 0, frozen: 0, charm: 0, weak: 0, weakT: 0, ward: false, summoned: false,
      boost: 0, grown: 0, forest: 0, aegis: false, hidden: false, attacked: false, reborn: false, usedElan: false };
  }
  function mkCard(G, id, owner, extra) { return Object.assign({ uid: G.uid++, id, owner }, blank(id), extra || {}); }
  function resetCard(c) { Object.assign(c, blank(c.id)); }

  function cloneG(G) {
    const cc = (c) => (c ? { ...c } : null);
    return {
      ...G, log: [], silent: true,
      stats: JSON.parse(JSON.stringify(G.stats)),
      players: G.players.map((p) => ({ ...p, deck: p.deck.map(cc), hand: p.hand.map(cc), discard: p.discard.map(cc), board: p.board.map(cc),
        pending: p.pending.map((x) => ({ ...x, c: cc(x.c) })) })),
    };
  }

  // ---------------------------------------------------------------------------
  // Mise en place
  // ---------------------------------------------------------------------------
  function newGame(deckA, deckB, first, labels) {
    const G = { uid: 1, players: [], active: first, first, turn: 0, over: false, log: [], silent: false,
      stats: { energyUsed: [0, 0], energyAvail: [0, 0], apo: [0, 0], tension: [0, 0], dmgTaken: [0, 0], combatDmg: [0, 0] } };
    [deckA, deckB].forEach((dk, i) => {
      G.players.push({
        idx: i, deckId: dk, label: (labels && labels[i]) || `J${i + 1} (${FACTIONS[dk].short})`,
        hp: T.masterHp, fils: 0, mfils: 0, energy: 0, turns: 0, tension: false, discount: 0, drain: 0, grewThisTurn: false,
        deck: shuffle(FACTIONS[dk].cards.map((id) => mkCard(G, id, i))), hand: [], discard: [], board: [null, null, null], pending: [],
      });
    });
    G.players.forEach((p, i) => { for (let k = 0; k < HAND_REFILL; k++) draw(G, i, true); });
    log(G, `${who(G, first)} commence (il ne pioche pas à son premier tour).`);
    startTurn(G);
    return G;
  }

  // ---------------------------------------------------------------------------
  // Mécaniques de base
  // ---------------------------------------------------------------------------
  function draw(G, pi, quiet) {
    const p = G.players[pi];
    if (!p.deck.length) {
      if (!p.discard.length) return false;
      p.deck = shuffle(p.discard); p.discard = [];
      if (!quiet) log(G, `${who(G, pi)} remélange sa défausse.`);
    }
    p.hand.push(p.deck.pop());
    return true;
  }

  function gainFils(G, pi, n) { const p = G.players[pi]; p.fils = Math.min(MAX_FILS, p.fils + n); }
  function checkWin(G) { if (G.players.some((p) => p.hp <= 0)) G.over = true; }
  function winner(G) {
    const [a, b] = G.players;
    if (a.hp <= 0 && b.hp <= 0) return -1;
    if (a.hp <= 0) return 1;
    if (b.hp <= 0) return 0;
    return null;
  }

  function damageMaster(G, pi, n) {
    if (n <= 0) return;
    const p = G.players[pi];
    p.hp -= n; G.stats.dmgTaken[pi] += n;
    log(G, `💥 Le Maître de ${who(G, pi)} subit ${n} dégât(s) → ${p.hp} PV.`);
    if (p.mfils < 2) { p.mfils++; gainFils(G, pi, 1); }
    checkWin(G);
  }
  function healMaster(G, pi, n) {
    const p = G.players[pi];
    const v = Math.min(T.masterHp, p.hp + n) - p.hp;
    if (v > 0) { p.hp += v; log(G, `💚 Le Maître de ${who(G, pi)} récupère ${v} PV → ${p.hp} PV.`); }
  }
  function heal(c, n) { c.hp = Math.min(c.maxHp, c.hp + n); }
  function buff(c, a, h) { c.atk += a; c.maxHp += h; c.hp += h; }

  const has = (G, pi, id) => G.players[pi].board.some((c) => c && c.id === id);

  // ATQ effective (auras comprises).
  function effAtk(G, pi, lane) {
    const b = G.players[pi].board, c = b[lane];
    if (!c) return 0;
    let a = c.atk + c.boost - c.weak;
    b.forEach((x, l) => {
      if (!x || l === lane) return;
      if (x.id === 'noel' || x.id === 'archange') a += 1;
      if (x.id === 'roinains' && CARDS[c.id].nain) a += 1;
      if (x.id === 'marionnettiste' && c.id === 'pantin') a += 2;
    });
    return Math.max(0, a);
  }

  // Retourne les dégâts réellement subis.
  function damageCreature(G, owner, lane, n, combat) {
    const b = G.players[owner].board, c = b[lane];
    if (!c || n <= 0) return 0;
    if (c.ward) { c.ward = false; log(G, `🔰 Le Sceau de ${nm(c)} absorbe les dégâts.`); return 0; }
    if (combat && (c.id === 'crabe' || c.id === 'viking')) n -= 1;
    if (c.id === 'yeti') n -= 1;
    for (const l of [lane - 1, lane + 1]) if (b[l] && b[l].id === 'golem') n -= 1;
    if (n > 0) {
      for (let l = 0; l < 3; l++) {
        const x = b[l];
        if (!x || l === lane || x.aegis) continue;
        const v = x.id === 'arbre' ? 2 : (combat && x.id === 'paladin') ? 2 : (combat && x.id === 'gardien') ? 1 : 0;
        if (v) { x.aegis = true; n -= v; log(G, `🛡️ ${nm(x)} protège ${nm(c)} (-${v}).`); break; }
      }
    }
    n = Math.max(0, n);
    if (c.shield > 0) { const a = Math.min(c.shield, n); c.shield -= a; n -= a; }
    c.hp -= n;
    return n;
  }

  // Gel / Envoûtement : 1 = jusqu'à la fin du prochain tour de son propriétaire.
  // Posé pendant le tour de son propriétaire, il doit durer jusqu'à la fin du tour suivant.
  const dur = (G, owner) => (G.active === owner ? 2 : 1);
  function freeze(G, owner, lane) {
    const c = G.players[owner].board[lane];
    if (!c) return;
    if (T.noFreeze.includes(c.id)) { log(G, `🛡️ ${nm(c)} résiste au Gel.`); return; }
    c.frozen = dur(G, owner); log(G, `❄️ ${nm(c)} est Gelé.`);
  }
  function weaken(G, owner, lane, n) {
    const c = G.players[owner].board[lane];
    if (!c) return;
    c.weak = Math.max(c.weak, n); c.weakT = dur(G, owner); log(G, `🌀 ${nm(c)} a -${n} ATQ.`);
  }
  function purify(c) { c.frozen = 0; c.charm = 0; c.weak = 0; c.weakT = 0; }

  function emptyLanes(G, pi) { return [0, 1, 2].filter((l) => !G.players[pi].board[l]); }
  function summonToken(G, pi, lane, id, extra) {
    const c = mkCard(G, id, pi, Object.assign({ token: true }, extra || {}));
    G.players[pi].board[lane] = c;
    return c;
  }
  // Cible visible pour une capacité ennemie (Camouflage de Bigfoot).
  const targetable = (c) => c && !c.hidden;

  // Retire toutes les créatures à 0 PV en même temps, puis résout les effets de mort.
  function resolveDeaths(G) {
    for (let guard = 0; guard < 20; guard++) {
      const dead = [];
      G.players.forEach((p, pi) => p.board.forEach((c, l) => { if (c && c.hp <= 0) dead.push({ pi, l, c }); }));
      if (!dead.length) return;
      fx(G, 'die', { list: dead.map((d) => ({ p: d.pi, l: d.l })) });
      for (const { pi, l, c } of dead) {
        G.players[pi].board[l] = null;
        gainFils(G, pi, 1);
        log(G, `☠️ ${nm(c)} (${who(G, pi)}) est détruit.`);
      }
      // Moisson de la Faucheuse
      G.players.forEach((p) => p.board.forEach((x) => {
        if (x && x.id === 'faucheuse' && x.grown < T.faucheuseMax) {
          const k = Math.min(dead.length, T.faucheuseMax - x.grown);
          x.grown += k; buff(x, k, k); log(G, `🌑 La Faucheuse moissonne (+${k}/+${k}).`);
        }
      }));
      for (const { pi, l, c } of dead) {
        const o = opp(pi), ob = G.players[o].board;
        switch (c.id) {
          case 'sorciere': if (ob[l]) { ob[l].atk = Math.max(0, ob[l].atk - 1); log(G, `🧙 Dernier Maléfice : ${nm(ob[l])} perd 1 ATQ.`); } break;
          case 'bonhomme': {
            let t = ob[l] ? l : -1;
            if (t < 0) { const xs = [0, 1, 2].filter((k) => ob[k]); if (xs.length) t = xs[rnd(xs.length)]; }
            if (t >= 0) { log(G, `☃️ Dernier Flocon !`); freeze(G, o, t); }
            break;
          }
          case 'pantin': if (!G.players[pi].board[l]) { summonToken(G, pi, l, 'marionnette'); log(G, `🪆 Une Marionnette se relève.`); } break;
          case 'phenix': if (!c.reborn && T.phenixFrost && c.frozen) { c.reborn = true; log(G, `❄️ Gelé, le Phénix ne peut pas renaître.`); }
            if (!c.reborn) { G.players[pi].pending.push({ c, l }); log(G, `🔥 Le Phénix renaîtra.`); } break;
          case 'freres': {
            const ids = ['nain', 'forgeron', 'mineur'];
            emptyLanes(G, pi).forEach((e) => { const id = ids.shift(); if (id) summonToken(G, pi, e, id, { summoned: true }); });
            log(G, `⚒️ Fraternité d’Acier : les trois frères se lèvent.`);
            break;
          }
        }
        if (c.id === 'phenix' && !c.reborn) continue;
        if (!c.token) { const home = c.owner; resetCard(c); G.players[home].discard.push(c); }
      }
      fx(G, 'step');
    }
  }

  function forcedDiscard(G, victim) {
    const v = G.players[victim];
    if (!v.hand.length) { log(G, `Défausse forcée : la main de ${who(G, victim)} est vide.`); return; }
    const c = v.hand.splice(rnd(v.hand.length), 1)[0];
    v.discard.push(c);
    log(G, `🃏 ${who(G, victim)} défausse ${nm(c)}.`);
  }

  function strongest(G, pi, n) {
    return [0, 1, 2].filter((l) => targetable(G.players[pi].board[l]))
      .sort((a, b) => effAtk(G, pi, b) - effAtk(G, pi, a)).slice(0, n);
  }
  function bestFromDiscard(G, pi, maxCost) {
    const d = G.players[pi].discard;
    let bi = -1;
    d.forEach((c, i) => {
      const x = CARDS[c.id];
      if (x.cost <= maxCost && (bi < 0 || x.cost > CARDS[d[bi].id].cost)) bi = i;
    });
    return bi;
  }

  // ---------------------------------------------------------------------------
  // Tour
  // ---------------------------------------------------------------------------
  function startTurn(G) {
    const pi = G.active, p = G.players[pi];
    p.turns++; G.turn++;
    p.energy = Math.min(MAX_ENERGY, p.turns + 1);
    if (pi === G.first && p.turns === 1) p.energy = T.firstEnergy;
    p.tension = false; p.discount = 0; p.grewThisTurn = false;
    G.players.forEach((x) => { x.mfils = 0; x.board.forEach((c) => { if (c) { c.aegis = false; c.attacked = false; } }); });
    p.board.forEach((c) => { if (c) { c.shield = 0; c.hidden = false; } });
    log(G, `—— Tour ${p.turns} de ${who(G, pi)} ——`);
    fx(G, 'turn', { p: pi });

    if (!(pi === G.first && p.turns === 1)) {
      if (p.hand.length < HAND_REFILL) { while (p.hand.length < HAND_REFILL && draw(G, pi)); }
      else if (p.hand.length < HAND_LIMIT) draw(G, pi);
    }

    // Phénix
    const pend = p.pending; p.pending = [];
    for (const { c, l } of pend) {
      const lane = !p.board[l] ? l : emptyLanes(G, pi)[0];
      resetCard(c); c.reborn = true;
      if (lane === undefined) { G.players[c.owner].discard.push(c); log(G, `🔥 Le Phénix ne trouve pas de place.`); continue; }
      c.hp = 2; p.board[lane] = c; log(G, `🔥 Le Phénix renaît de ses cendres (${LANES[lane]}).`);
    }

    // Énergie supplémentaire et soins
    p.board.forEach((c) => {
      if (!c) return;
      if (c.id === 'mineur' || c.id === 'roinains') { p.energy++; log(G, `⛏️ ${nm(c)} : +1 Énergie.`); }
      if (c.id === 'arbre') heal(c, 2);
    });
    if (p.drain) { p.energy = Math.max(0, p.energy - p.drain); log(G, `🏴‍☠️ Dîme des Épaves : -${p.drain} Énergie.`); p.drain = 0; }
    p.energyMax = p.energy;
    log(G, `⚡ ${p.energy} Énergie.`);

    if (p.turns >= T.rideau) { log(G, `🎭 Rideau !`); damageMaster(G, pi, 1); }
    fx(G, 'step');
    if (G.over) return;
    G.stats.energyAvail[pi] += p.energy;
  }

  function attackValue(G, pi, lane, t, tl) {
    const c = G.players[pi].board[lane], o = opp(pi);
    let a = effAtk(G, pi, lane);
    if (t) {
      if (c.id === 'nain') a += 2;
      if (c.id === 'bigfoot' && t.hp < t.maxHp) a += 2;
      if (has(G, pi, 'reine') && t.frozen) a += 2;
      if (has(G, pi, 'roimers') && t.weak > 0) a += 1;
      if (t.id === 'epouvantail') a = Math.max(0, a - 1);
    }
    if (c.id === 'loup' && G.players[pi].board.some((x, l) => x && l !== lane && x.attacked)) a += 2;
    if (c.id === 'centaure' && !c.usedElan) { a += 1; c.usedElan = true; }
    return a;
  }

  function combat(G) {
    const pi = G.active, p = G.players[pi], o = opp(pi), ob = G.players[o].board;
    for (let lane = 0; lane < 3 && !G.over; lane++) {
      const c = p.board[lane];
      if (!c || (c.summoned && !CARDS[c.id].charge) || c.frozen || c.charm) continue;
      let tl = lane, t = ob[lane];
      if (!t) {
        for (const l of [lane - 1, lane + 1]) {
          if (ob[l] && CARDS[ob[l].id].garde) { tl = l; t = ob[l]; log(G, `🛡️ Garde : ${nm(t)} intercepte l'attaque.`); break; }
        }
      }
      const a = attackValue(G, pi, lane, t, tl);
      c.attacked = true;
      const r = t ? (c.id === 'cavalier' ? 0 : effAtk(G, o, tl)) : 0;
      fx(G, 'atk', { p: pi, l: lane, tp: o, tl: t ? tl : null, a, r });
      if (t) {
        const dealt = damageCreature(G, o, tl, a, true);
        const taken = damageCreature(G, pi, lane, r, true);
        log(G, `⚔️ ${nm(c)} (${a}) attaque ${nm(t)}${c.id === 'cavalier' ? ' (pas de riposte)' : ` qui riposte (${r})`}.`);
        if (T.trample && t.hp < 0) { log(G, `Percée : ${-t.hp} dégât(s) passent au Maître.`); damageMaster(G, o, -t.hp); }
        if (c.id === 'pantin' && dealt > 0) forcedDiscard(G, o);
        if (t.id === 'pantin' && taken > 0) forcedDiscard(G, pi);
        if (c.id === 'kraken') {
          const others = [0, 1, 2].filter((l) => l !== tl && ob[l] && ob[l].hp > 0);
          if (others.length) { const k = others[rnd(others.length)]; log(G, `🐙 Tentacules : 2 dégâts à ${nm(ob[k])}.`); damageCreature(G, o, k, 2); }
        }
        fx(G, 'step');
        resolveDeaths(G);
      } else {
        log(G, `⚔️ ${nm(c)} frappe directement le Maître.`);
        G.stats.combatDmg[pi] += a;
        damageMaster(G, o, a);
        if (c.id === 'pantin') forcedDiscard(G, o);
        fx(G, 'step');
      }
    }
  }

  // Aperçu : ce que donnerait le combat de fin de tour (après l'action `a`, si fournie), sans toucher à la partie.
  // Renvoie les attaques prévues, les créatures qui mourraient, les dégâts aux Maîtres et les créatures qui ne frappent pas.
  function previewCombat(G, pi, a) {
    const g = cloneG(G); g.silent = false; g.log = []; g.fxOn = true; g.fx = [];
    if (a) applyAction(g, pi, a);
    const hp0 = g.players.map((p) => p.hp), on0 = {};
    g.players.forEach((p, k) => p.board.forEach((c, l) => { if (c) on0[c.uid] = { p: k, l, id: c.id, hp: c.hp }; }));
    g.fx = [];
    if (!g.over) combat(g);
    const attacks = [];
    for (const e of g.fx) if (e.k === 'atk') attacks.push({ p: e.p, l: e.l, tp: e.tp, tl: e.tl });
    const after = {};
    g.players.forEach((p) => p.board.forEach((c) => { if (c) after[c.uid] = c.hp; }));
    const units = Object.entries(on0).map(([uid, u]) => ({ p: u.p, l: u.l, id: u.id, dmg: after[uid] === undefined ? u.hp : u.hp - after[uid], dies: after[uid] === undefined }))
      .filter((u) => u.dmg !== 0 || u.dies);
    const idle = [];
    g.players[pi].board.forEach((c, l) => {
      if (!c || !on0[c.uid] || attacks.some((x) => x.p === pi && x.l === l)) return;
      const why = c.frozen ? 'gel' : c.charm ? 'envout' : c.summoned && !CARDS[c.id].charge ? 'pose' : null;
      if (why) idle.push({ l, why });
    });
    return { attacks, units, idle, master: g.players.map((p, k) => hp0[k] - p.hp), hpAfter: g.players.map((p) => p.hp), over: g.over };
  }

  function endTurn(G) {
    if (G.over) return;
    combat(G);
    if (G.over) return;
    const pi = G.active, p = G.players[pi];
    p.board.forEach((c, l) => {
      if (c && c.id === 'vie') {
        p.board.forEach((x, k) => {
          if (!x || k === l) return;
          if (T.vieMode === 'hp') buff(x, 0, 1);
          else if (T.vieMode === 'cap2') { if ((x.forest || 0) < 2) { x.forest = (x.forest || 0) + 1; buff(x, 1, 1); } }
          else buff(x, 1, 1);
        });
        log(G, `🌳 Cœur de la Forêt : tes autres créatures se renforcent.`);
        fx(G, 'step', { src: { p: pi, l } });
      }
    });
    p.board.forEach((c) => {
      if (!c) return;
      c.summoned = false;
      if (c.frozen) c.frozen--;
      if (c.charm) c.charm--;
      if (c.weakT) { c.weakT--; if (!c.weakT) c.weak = 0; }
    });
    G.players[opp(pi)].board.forEach((c) => { if (c) c.boost = 0; });
    p.board.forEach((c) => { if (c) c.boost = 0; });
    G.active = opp(pi);
    if (G.turn > 60) { G.over = true; return; } // sécurité
    startTurn(G);
  }

  // ---------------------------------------------------------------------------
  // Actions
  // Une action = { type, ..., clicks: [cibles] }. Cibles : 'S:joueur:lane', 'M:joueur'.
  // ---------------------------------------------------------------------------
  const parseS = (s) => { const [, p, l] = s.split(':'); return { p: +p, l: +l }; };
  const S = (who, l) => `S:${who}:${l}`;

  function targetsFor(G, pi, kind, excludeLane) {
    const o = opp(pi);
    if (kind === 'enemy') return [0, 1, 2].filter((l) => targetable(G.players[o].board[l])).map((l) => S(o, l));
    if (kind === 'ally') return [0, 1, 2].filter((l) => l !== excludeLane && G.players[pi].board[l]).map((l) => S(pi, l));
    return [];
  }

  function legalActions(G, pi, forAI) {
    const acts = [], p = G.players[pi];
    if (G.over || G.active !== pi) return acts;

    p.hand.forEach((c, idx) => {
      const d = CARDS[c.id];
      const variants = [{ tension: false, cost: Math.max(0, d.cost - p.discount) }];
      if (forAI && !p.tension && p.fils >= 3 && d.cost > 0) variants.push({ tension: true, cost: d.cost - 1 });
      for (const v of variants) {
        if (v.cost > p.energy) continue;
        [0, 1, 2].forEach((l) => {
          if (forAI && p.board[l] && p.board[l].hp > 2) return;
          const base = { type: 'play', idx, tension: v.tension };
          const ts = d.play ? targetsFor(G, pi, d.play, l) : [];
          if (ts.length) ts.forEach((t) => acts.push({ ...base, clicks: [S(pi, l), t] }));
          else acts.push({ ...base, clicks: [S(pi, l)] });
        });
      }
    });

    if (!p.tension && p.fils >= 3) {
      if (!forAI) acts.push({ type: 'tension', clicks: [] });
      p.board.forEach((c, l) => {
        if (!c || c.charm) return;
        const f = CARDS[c.id].fil;
        if (!f) return;
        if (f === 'none') acts.push({ type: 'fil', clicks: [S(pi, l)] });
        else {
          let ts = targetsFor(G, pi, f, -1);
          if (c.id === 'faucheuse') ts = ts.filter((t) => G.players[opp(pi)].board[parseS(t).l].hp <= 2);
          if (f === 'ally' && c.id === 'druide') ts = ts.concat([S(pi, l)]);
          if (f === 'ally' && c.id === 'runes') ts = ts.concat([S(pi, l)]).filter((t) => !G.players[pi].board[parseS(t).l].ward);
          ts.forEach((t) => acts.push({ type: 'fil', clicks: [S(pi, l), t] }));
        }
      });
    }

    if (p.fils >= MAX_FILS && !has(G, pi, FACTIONS[p.deckId].awaken) && !(T.awakenOnce && p.awakened)) {
      const d = CARDS[FACTIONS[p.deckId].awaken];
      [0, 1, 2].forEach((l) => {
        if (forAI && p.board[l] && p.board[l].hp > 2 && emptyLanes(G, pi).length) return;
        let ts = d.play ? targetsFor(G, pi, d.play, l) : [];
        if (d.id === 'maitres') ts = ts.filter((t) => !T.rooted.includes(G.players[opp(pi)].board[parseS(t).l].id));
        if (ts.length) ts.forEach((t) => acts.push({ type: 'apo', clicks: [S(pi, l), t] }));
        else acts.push({ type: 'apo', clicks: [S(pi, l)] });
      });
    }
    return acts;
  }

  function applyAction(G, pi, a) {
    applyAction_(G, pi, a);
    const src = (a.type === 'play' || a.type === 'apo' || a.type === 'fil') && a.clicks[0] ? parseS(a.clicks[0]) : null;
    fx(G, 'step', src ? { src: { p: pi, l: src.l } } : { puiser: a.type === 'tension' ? pi : undefined });
  }
  function applyAction_(G, pi, a) {
    const p = G.players[pi], o = opp(pi);
    if (a.type === 'play') {
      if (a.tension) { p.fils -= 3; p.tension = true; p.energy += 1; G.stats.tension[pi]++; log(G, `◆ ${who(G, pi)} puise dans son Fragment : +1 Énergie.`); }
      playCard(G, pi, a.idx, a.clicks);
    } else if (a.type === 'tension') {
      p.fils -= 3; p.tension = true; p.energy += 1; G.stats.tension[pi]++;
      log(G, `◆ ${who(G, pi)} puise dans son Fragment : +1 Énergie.`);
    } else if (a.type === 'fil') {
      p.fils -= 3; p.tension = true; G.stats.tension[pi]++;
      const { l } = parseS(a.clicks[0]);
      const c = p.board[l], tg = a.clicks[1] ? parseS(a.clicks[1]) : null;
      log(G, `◆ ${nm(c)} libère son pouvoir.`);
      fx(G, 'power', { p: pi, l });
      switch (c.id) {
        case 'pantin': forcedDiscard(G, o); break;
        case 'faucheuse': { const t = G.players[o].board[tg.l]; log(G, `🌑 La Faucheuse récolte ${nm(t)}.`); t.hp = 0; resolveDeaths(G); break; }
        case 'noel': freeze(G, o, tg.l); break;
        case 'phenix': [0, 1, 2].forEach((k) => damageCreature(G, o, k, 1)); log(G, `🔥 Flammes Purificatrices.`); resolveDeaths(G); break;
        case 'runes': p.board[tg.l].ward = true; log(G, `🔰 ${nm(p.board[tg.l])} reçoit un Sceau.`); break;
        case 'roimers': weaken(G, o, tg.l, 2); break;
        case 'druide': buff(p.board[tg.l], 1, 1); log(G, `🌱 ${nm(p.board[tg.l])} gagne +1/+1.`); break;
      }
    } else if (a.type === 'apo') {
      p.fils = 0; p.awakened = (p.awakened || 0) + 1; G.stats.apo[pi]++;
      const id = FACTIONS[p.deckId].awaken;
      log(G, `✨ ÉVEIL DU FRAGMENT : ${CARDS[id].name} !`);
      const c = mkCard(G, id, pi, { token: true });
      place(G, pi, c, a.clicks);
    }
  }

  function playCard(G, pi, idx, clicks) {
    const p = G.players[pi];
    const c = p.hand[idx], d = CARDS[c.id];
    const cost = Math.max(0, d.cost - p.discount);
    p.energy -= cost; p.discount = 0; G.stats.energyUsed[pi] += cost;
    p.hand.splice(idx, 1);
    log(G, `▶ ${who(G, pi)} joue ${nm(c)} (${cost} Énergie).`);
    gainFils(G, pi, 1);
    place(G, pi, c, clicks);
  }

  // Pose une créature (main ou Éveil) puis résout son effet d'invocation.
  function place(G, pi, c, clicks) {
    const p = G.players[pi], o = opp(pi), ob = G.players[o].board;
    const l = parseS(clicks[0]).l, tg = clicks[1] ? parseS(clicks[1]) : null;
    if (p.board[l]) { log(G, `${nm(p.board[l])} est remplacé.`); p.board[l].hp = -99; p.board[l].ward = false; resolveDeaths(G); }
    c.summoned = true;
    p.board[l] = c;
    if (c.id === 'bigfoot') c.hidden = true;
    fx(G, 'enter', { p: pi, l, awaken: !!CARDS[c.id].awaken });
    if (has(G, pi, 'druide') && c.id !== 'druide' && !p.grewThisTurn && !CARDS[c.id].awaken) {
      p.grewThisTurn = true; buff(c, 1, 1); log(G, `🌱 Croissance Guidée : ${nm(c)} gagne +1/+1.`);
    }
    const T_ = tg ? (tg.p === pi ? p.board[tg.l] : ob[tg.l]) : null;
    if (CARDS[c.id].play && !T_) return;
    switch (c.id) {
      case 'fossoyeur': {
        const e = emptyLanes(G, pi), bi = bestFromDiscard(G, pi, 2);
        if (e.length && bi >= 0) { const r = p.discard.splice(bi, 1)[0]; r.hp = 1; r.summoned = true; p.board[e[0]] = r; log(G, `⚰️ ${nm(r)} sort de sa tombe.`); }
        break;
      }
      case 'sorciere': weaken(G, o, tg.l, 2); break;
      case 'marionnettiste': {
        const dmg = Math.min(3, effAtk(G, o, tg.l));
        log(G, `🎭 Contrôle Funeste : ${nm(T_)} frappe son propre Maître.`);
        damageMaster(G, o, dmg);
        break;
      }
      case 'maitres': {
        const e = emptyLanes(G, pi);
        ob[tg.l] = null;
        if (e.length) {
          purify(T_); T_.summoned = true; T_.hidden = false; buff(T_, 1, 1);
          p.board[e[0]] = T_; log(G, `🎭 Fils Croisés : ${nm(T_)} change de camp.`);
        } else { T_.hp = -99; G.players[o].board[tg.l] = T_; log(G, `🎭 Fils Croisés : ${nm(T_)} est brisé.`); resolveDeaths(G); }
        break;
      }
      case 'dragon': strongest(G, o, 2).forEach((k) => freeze(G, o, k)); break;
      case 'reine': case 'cimes': {
        [0, 1, 2].forEach((k) => freeze(G, o, k));
        if (c.id === 'cimes') damageMaster(G, o, ob.filter((x) => x && x.frozen).length);
        break;
      }
      case 'cherubin': buff(T_, 1, 1); log(G, `👼 ${nm(T_)} gagne +1/+1.`); break;
      case 'oracle': {
        const top = [];
        for (let k = 0; k < 2 && p.deck.length; k++) top.push(p.deck.pop());
        top.sort((x, y) => CARDS[y.id].cost - CARDS[x.id].cost);
        if (top.length) { p.hand.push(top[0]); log(G, `🔮 Présage Solaire : ${who(G, pi)} prend une carte.`); }
        if (top[1]) p.deck.unshift(top[1]);
        break;
      }
      case 'seraphin': purify(T_); buff(T_, 1, 0); log(G, `🕊️ ${nm(T_)} est béni (+1 ATQ).`); break;
      case 'deesse': {
        const others = p.board.filter((x) => x && x !== c);
        others.forEach((x) => heal(x, 3));
        others.forEach((x) => { x.boost += 1; });
        break;
      }
      case 'archange': {
        const n = CARDS[T_.id].f === 'T' ? T.archDark : 2;
        log(G, `☀️ Lumière Purificatrice : ${n} dégâts à ${nm(T_)}.`);
        damageCreature(G, o, tg.l, n); resolveDeaths(G); break;
      }
      case 'trinite': {
        p.board.forEach((x) => { if (x) purify(x); });
        const e = emptyLanes(G, pi), bi = bestFromDiscard(G, pi, 9);
        if (e.length && bi >= 0) { const r = p.discard.splice(bi, 1)[0]; r.summoned = true; p.board[e[0]] = r; log(G, `🌅 Seconde Aurore : ${nm(r)} revient.`); }
        { const n = Math.min(T.judgeMax, p.board.filter(Boolean).length); log(G, `⚖️ Jugement de l’Aube !`); damageMaster(G, o, n); }
        break;
      }
      case 'apprenti': buff(T_, 1, 0); log(G, `🔨 ${nm(T_)} gagne +1 ATQ.`); break;
      case 'forgeron': { const g = T_.id === 'golem'; buff(T_, g ? 2 : 1, 2); log(G, `🔨 ${nm(T_)} gagne +${g ? 2 : 1}/+2.`); break; }
      case 'runes': {
        const xs = [0, 1, 2].filter((k) => k !== l && p.board[k]).sort((a, b) => p.board[b].hp + p.board[b].atk - p.board[a].hp - p.board[a].atk).slice(0, 2);
        xs.forEach((k) => { p.board[k].ward = true; log(G, `🔰 ${nm(p.board[k])} reçoit un Sceau.`); });
        break;
      }
      case 'sirene': T_.charm = dur(G, o); log(G, `🧜 ${nm(T_)} est Envoûté.`); break;
      case 'pirate': p.energy++; G.players[o].drain = 1; log(G, `🏴‍☠️ Butin Englouti : +1 Énergie.`); break;
      case 'roimers': strongest(G, o, 2).forEach((k) => weaken(G, o, k, 2)); break;
      case 'leviathan':
        log(G, `🌊 Onde de Ruine !`);
        G.players.forEach((pp, qi) => pp.board.forEach((x, k) => { if (x && x !== c) damageCreature(G, qi, k, 2); }));
        resolveDeaths(G); break;
      case 'monstres':
        log(G, `🌊 Raz-de-Néant !`);
        [0, 1, 2].forEach((k) => damageCreature(G, o, k, 2));
        resolveDeaths(G);
        [0, 1, 2].forEach((k) => { if (ob[k]) weaken(G, o, k, 2); });
        break;
      case 'fee': heal(T_, 2); buff(T_, 0, 1); log(G, `🧚 ${nm(T_)} récupère 2 PV.`); break;
      case 'dryade': case 'vie': {
        const e = emptyLanes(G, pi).slice(0, 2);
        e.forEach((k) => { const s = summonToken(G, pi, k, 'pousse'); s.summoned = true; });
        if (e.length) log(G, `🌱 ${e.length} Pousse(s) sortent de terre.`);
        break;
      }
      case 'elfe': log(G, `🏹 Flèche des Lisières sur ${nm(T_)}.`); damageCreature(G, o, tg.l, 2); resolveDeaths(G); break;
    }
  }

  // ---------------------------------------------------------------------------
  // IA : choisit l'action qui maximise l'évaluation après son combat
  // et après le combat de l'adversaire au tour suivant.
  // ---------------------------------------------------------------------------
  const BONUS = { noel: 2, archange: 2, roinains: 2, mineur: 2, golem: 1, paladin: 1, arbre: 1.5, druide: 1, reine: 1, roimers: 1,
    faucheuse: 1, gardien: 1, marionnettiste: 1, vie: 2, kraken: 1 };
  function creatureValue(G, pi, l) {
    const c = G.players[pi].board[l];
    let v = effAtk(G, pi, l) * 1.0 + Math.max(0, c.hp) * 0.7 + (c.ward ? 1.5 : 0) - (c.frozen ? 1 : 0) - (c.charm ? 1 : 0);
    return v + (BONUS[c.id] || 0);
  }

  function evaluate(G, pi) {
    const me = G.players[pi], op = G.players[opp(pi)];
    if (me.hp <= 0) return -1000 + me.hp;
    if (op.hp <= 0) return 1000 - op.hp;
    let s = (me.hp - op.hp) * 1.2;
    if (op.hp <= 6) s += (6 - op.hp) * 1.5;
    if (me.hp <= 6) s -= (6 - me.hp) * 1.5;
    me.board.forEach((c, l) => { if (c) s += creatureValue(G, pi, l); });
    op.board.forEach((c, l) => { if (c) s -= creatureValue(G, opp(pi), l); });
    s += me.pending.length * 4 - op.pending.length * 4;
    s += me.hand.length * 1.2 - op.hand.length * 0.8;
    s += me.fils * 0.5 - op.fils * 0.3;
    return s;
  }

  function lookahead(G, pi, a, samples) {
    let total = 0;
    for (let k = 0; k < samples; k++) {
      const g = cloneG(G);
      if (a) applyAction(g, pi, a);
      if (!g.over) endTurn(g);           // mon combat + début du tour adverse
      if (!g.over) combat(g);            // l'adversaire attaque sans rien jouer
      total += evaluate(g, pi);
    }
    return total / samples;
  }

  function aiChooseAction(G, samples) {
    samples = samples || 2;
    const pi = G.active;
    const acts = legalActions(G, pi, true);
    let best = null, bestScore = lookahead(G, pi, null, samples) + 0.05;
    for (const a of acts) {
      const s = lookahead(G, pi, a, samples);
      if (s > bestScore) { bestScore = s; best = a; }
    }
    return best;
  }

  function aiPlayTurn(G, samples) {
    for (let i = 0; i < 15 && !G.over; i++) {
      const a = aiChooseAction(G, samples);
      if (!a) break;
      applyAction(G, G.active, a);
    }
  }

  // Partie complète IA contre IA (pour les statistiques).
  function simulateGame(deckA, deckB, first, samples) {
    const G = newGame(deckA, deckB, first);
    G.silent = true;
    while (!G.over) { aiPlayTurn(G, samples); endTurn(G); }
    return {
      winner: winner(G), first, turns: Math.max(G.players[0].turns, G.players[1].turns),
      rideau: G.players.some((p) => p.turns >= T.rideau),
      hp: G.players.map((p) => p.hp), stats: G.stats,
    };
  }

  const Engine = {
    CARDS, FACTIONS, DECKS: FACTIONS, LANES, MAX_FILS, T,
    newGame, legalActions, applyAction, endTurn, winner, previewCombat, aiChooseAction, aiPlayTurn, simulateGame, cloneG, effAtk,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Engine;
  else root.Engine = Engine;
})(typeof window !== 'undefined' ? window : globalThis);
