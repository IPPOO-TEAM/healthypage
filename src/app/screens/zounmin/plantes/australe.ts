import type { MedPlant } from './base';
import { pics } from './images';

/* ==========================================================================
   Afrique australe — 10 fiches
   ========================================================================== */

export const AUSTRALE: MedPlant[] = [
  /* ------------------------------------------------------------ Marula */
  {
    slug: 'marula',
    name: 'Marula',
    latin: 'Sclerocarya birrea',
    authority: '(A.Rich.) Hochst.',
    family: 'Anacardiaceae',
    tone: 'ocre',
    regions: ['Afrique australe', 'Afrique de l’Est', 'Afrique de l’Ouest'],
    tagline: 'L’arbre des fêtes de la récolte, dont les fruits sont quatre fois plus riches en vitamine C que l’orange.',
    vernacular: ['Marula', 'Umganu (swati)', 'Morula (tswana)', 'Birr (wolof)'],
    intro:
      'Grand arbre des savanes, du Sahel à l’Afrique du Sud, le marula produit en abondance des fruits jaunes au parfum intense. Mangés frais, transformés en bière ou en liqueur, ils sont célébrés chaque année ; l’huile de ses amandes est appréciée en cuisine et en cosmétique.',
    identity: [
      { label: 'Nom scientifique', value: 'Sclerocarya birrea (A.Rich.) Hochst.' },
      { label: 'Famille', value: 'Anacardiaceae' },
      { label: 'Port', value: 'Arbre de 9 à 18 m, cime large' },
      { label: 'Parties utilisées', value: 'Fruits, amandes (huile), écorce, feuilles' },
      { label: 'Répartition', value: 'Du Sénégal à l’Éthiopie et à l’Afrique du Sud' },
      { label: 'Vitamine C', value: 'Environ 4 fois plus que l’orange' },
    ],
    history: [
      'En Eswatini, la fête de l’umganu célèbre chaque année la bière de marula, offerte à la reine mère. Dans tout le sud de l’Afrique, la récolte des fruits rassemble familles et voisins.',
      'L’arbre est aussi lié à la fertilité et au mariage dans plusieurs cultures. Son huile, extraite à la main par les femmes, est désormais exportée pour la cosmétique.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Fête de l’umganu en Eswatini et bières de récolte.' },
      { when: 'Années 1980', text: 'Lancement d’une liqueur de marula industrielle en Afrique du Sud.' },
      { when: 'Aujourd’hui', text: 'Filières d’huile équitables gérées par des coopératives féminines.' },
    ],
    benefits: [
      { level: 'composition', title: 'Fruits riches en vitamine C', text: 'La pulpe contient environ 4 fois plus de vitamine C que l’orange.' },
      { level: 'composition', title: 'Une huile stable', text: 'L’huile des amandes, riche en acide oléique et en antioxydants, rancit lentement.' },
      { level: 'labo', title: 'Écorce : pistes métaboliques', text: 'Des extraits d’écorce font baisser la glycémie chez l’animal ; aucune donnée solide chez l’être humain.' },
      { level: 'tradition', title: 'Troubles digestifs', text: 'L’écorce est traditionnellement utilisée contre la diarrhée et la dysenterie.' },
      { level: 'ecologie', title: 'Nourricier de la faune', text: 'Ses fruits nourrissent éléphants, antilopes et oiseaux.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Fruits frais', text: 'Sucés pour leur jus acidulé à la fin de la saison chaude.' },
      { tag: 'Boisson', title: 'Bière de marula', text: 'Le jus fermente en quelques jours pour donner une bière légère.' },
      { tag: 'Soins', title: 'Huile de marula', text: 'Utilisée pour la peau et les cheveux.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Jus de marula', parts: 'Fruits mûrs', text: 'Laver les fruits tombés, les inciser et presser la pulpe dans un récipient ; filtrer et boire frais dans la journée, avant fermentation.', culinary: true },
      { method: 'Pression', title: 'Huile des amandes', parts: 'Noyaux séchés', text: 'Les noyaux sont cassés pour libérer les petites amandes, qui sont ensuite pressées à froid.' },
    ],
    research: [
      'Les fruits de marula sont étudiés pour leur richesse en vitamine C et en polyphénols ; l’huile pour sa stabilité et ses usages cosmétiques.',
      'Les études sur l’écorce (glycémie, inflammation, diarrhée) restent au stade animal.',
    ],
    compounds: ['Vitamine C', 'Acide oléique', 'Procyanidines', 'Épicatéchine', 'Tanins'],
    culture: [
      { title: 'Arbres mâles et femelles', text: 'Seuls les arbres femelles portent des fruits ; on les multiplie par bouture de grosses branches.' },
      { title: 'Récolte', text: 'Les fruits tombent encore verts et mûrissent au sol en quelques jours.' },
    ],
    precautions: [
      'Famille de la mangue et de la noix de cajou : prudence en cas d’allergie à ces fruits.',
      'Les préparations d’écorce ne doivent pas être utilisées sans avis médical, en particulier pendant la grossesse.',
    ],
    zounmin:
      'Le marula intéresse ZOUN-MIN pour ses fruits très nutritifs et son modèle de filière d’huile portée par des femmes rurales.',
    ...pics('marula'),
  },

  /* ------------------------------------------------------------ Buchu */
  {
    slug: 'buchu',
    name: 'Buchu',
    latin: 'Agathosma betulina',
    authority: '(P.J.Bergius) Pillans',
    family: 'Rutaceae',
    tone: 'aloes',
    regions: ['Afrique australe'],
    tagline: 'L’arbuste parfumé du fynbos, remède khoïkhoï devenu produit d’exportation au XIXᵉ siècle.',
    vernacular: ['Buchu', 'Boegoe (afrikaans)', 'Bucco'],
    intro:
      'Petit arbuste aux feuilles rondes et ponctuées de glandes aromatiques, le buchu pousse dans les montagnes du Cederberg, comme le rooibos. Les Khoïkhoï l’utilisaient pour parfumer le corps et soigner divers maux ; il est devenu au XIXᵉ siècle l’un des premiers remèdes sud-africains exportés vers l’Europe.',
    identity: [
      { label: 'Nom scientifique', value: 'Agathosma betulina (P.J.Bergius) Pillans' },
      { label: 'Famille', value: 'Rutaceae' },
      { label: 'Port', value: 'Arbuste de 0,5 à 2 m' },
      { label: 'Parties utilisées', value: 'Feuilles' },
      { label: 'Répartition', value: 'Fynbos du Cap occidental (Cederberg)' },
      { label: 'Parfum', value: 'Cassis, menthe' },
    ],
    history: [
      'Les Khoïkhoï mélangeaient la poudre de feuilles de buchu à de la graisse pour s’en parfumer le corps et l’employaient contre les troubles digestifs et urinaires.',
      'Au début du XIXᵉ siècle, les colons l’exportent en Europe ; il entre dans la pharmacopée britannique en 1821 comme remède des voies urinaires.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Parfum et remède des Khoïkhoï.' },
      { when: '1821', text: 'Inscrit à la pharmacopée britannique.' },
      { when: 'Aujourd’hui', text: 'Cultivé pour l’huile essentielle et les arômes.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une huile essentielle singulière', text: 'Elle contient de l’isomenthone, du diosphénol et des composés soufrés au parfum de cassis.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Des extraits montrent des activités antimicrobiennes et anti-inflammatoires modestes in vitro.' },
      { level: 'tradition', title: 'Voies urinaires', text: 'Il est traditionnellement utilisé comme diurétique et contre les troubles urinaires.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Infusion', text: 'Les feuilles sont infusées ou macérées dans une eau-de-vie.' },
      { tag: 'Industrie', title: 'Arômes', text: 'Son huile essentielle sert à aromatiser boissons et confiseries.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Infusion de feuilles (documentaire)', parts: 'Feuilles séchées', text: 'Dans la tradition, une pincée de feuilles est infusée dans l’eau chaude. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Les études confirment des activités antimicrobiennes modestes, mais aucun essai clinique n’a démontré d’efficacité contre les infections urinaires.',
      'Une espèce voisine, Agathosma crenulata, contient beaucoup de pulégone, composé toxique pour le foie.',
    ],
    compounds: ['Isomenthone', 'Diosphénol', 'Limonène', '8-mercapto-p-menthan-3-one'],
    culture: [
      { title: 'Culture', text: 'Cultivé en altitude, en sols acides et bien drainés.' },
      { title: 'Cueillette', text: 'La cueillette sauvage est réglementée en Afrique du Sud.' },
    ],
    precautions: [
      'À proscrire pendant la grossesse (risque de contractions) et en cas de maladie rénale.',
      'Une infection urinaire nécessite une consultation : le buchu ne la soigne pas.',
      'L’huile essentielle ne doit pas être ingérée.',
    ],
    zounmin:
      'Le buchu est documenté par ZOUN-MIN pour l’histoire des échanges entre savoirs khoïkhoï et pharmacie européenne.',
    ...pics('buchu'),
  },

  /* ------------------------------------------------------------ Honeybush */
  {
    slug: 'honeybush',
    name: 'Honeybush',
    latin: 'Cyclopia spp.',
    authority: 'Vent.',
    family: 'Fabaceae',
    tone: 'karite',
    regions: ['Afrique australe'],
    tagline: 'La tisane au parfum de miel des montagnes du Cap, cousine du rooibos.',
    vernacular: ['Honeybush', 'Heuningbos (afrikaans)'],
    intro:
      'Le nom de honeybush désigne plusieurs arbustes du genre Cyclopia, aux fleurs jaunes parfumées de miel. Leurs rameaux donnent une infusion douce, naturellement sucrée et sans caféine. Moins connu que le rooibos, le honeybush est récolté surtout à l’état sauvage dans les montagnes du Cap.',
    identity: [
      { label: 'Nom scientifique', value: 'Cyclopia spp. (C. intermedia, C. genistoides, C. subternata…)' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbuste de 1 à 3 m' },
      { label: 'Parties utilisées', value: 'Feuilles, tiges et fleurs fermentées' },
      { label: 'Répartition', value: 'Fynbos des provinces du Cap (une vingtaine d’espèces)' },
      { label: 'Caféine', value: 'Aucune' },
    ],
    history: [
      'Les Khoïkhoï et les premiers colons buvaient déjà l’infusion de honeybush. Au XIXᵉ siècle, elle était connue comme « tisane de brousse » dans les fermes du Cap.',
      'Une filière commerciale s’est développée dans les années 1990 ; des programmes de culture visent à réduire la pression sur les populations sauvages.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Tisane des Khoïkhoï et des fermes du Cap.' },
      { when: 'Années 1990', text: 'Naissance d’une filière commerciale.' },
      { when: 'Aujourd’hui', text: 'Programmes de culture et d’amélioration variétale.' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en polyphénols', text: 'Mangiférine, hespéridine et autres polyphénols ; aucune caféine.' },
      { level: 'labo', title: 'Antioxydant', text: 'Des extraits montrent des effets antioxydants et métaboliques chez l’animal.' },
      { level: 'tradition', title: 'Toux et apaisement', text: 'L’infusion est traditionnellement prise contre la toux et pour se détendre.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'Tisane du soir', text: 'Douce et sans caféine, elle se boit chaude ou glacée.' },
      { tag: 'Économie', title: 'Filière rurale', text: 'La récolte procure des revenus aux communautés du Cap.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Le honeybush', parts: 'Feuilles fermentées', text: 'Infuser une cuillerée de honeybush dans une tasse d’eau bouillante cinq à dix minutes ; il peut aussi mijoter quelques minutes pour un goût plus intense.', culinary: true },
    ],
    research: [
      'La mangiférine du honeybush est étudiée pour ses effets antioxydants et sur la glycémie, surtout chez l’animal.',
      'Les études chez l’être humain sont encore rares.',
    ],
    compounds: ['Mangiférine', 'Hespéridine', 'Isomangiférine', 'Ériocitrine'],
    culture: [
      { title: 'Feu et régénération', text: 'Plante du fynbos adaptée aux feux, qui repart de sa souche.' },
      { title: 'Fermentation', text: 'Les rameaux hachés sont humidifiés et chauffés pour développer leur arôme miellé.' },
    ],
    precautions: [
      'Infusion généralement bien tolérée ; consommez-la avec modération.',
      'Faute de données, évitez les extraits concentrés pendant la grossesse.',
    ],
    zounmin:
      'Le honeybush est documenté par ZOUN-MIN aux côtés du rooibos, comme exemple de boisson traditionnelle en voie de domestication.',
    ...pics('honeybush'),
  },

  /* ------------------------------------------------------------ Sutherlandia */
  {
    slug: 'sutherlandia',
    name: 'Sutherlandia',
    latin: 'Lessertia frutescens',
    authority: '(L.) Goldblatt & J.C.Manning',
    family: 'Fabaceae',
    tone: 'bissap',
    regions: ['Afrique australe'],
    tagline: 'Le « buisson du cancer » aux gousses gonflées, longtemps présenté comme un tonique.',
    vernacular: ['Sutherlandia', 'Kankerbos (afrikaans)', 'Insiswa (zoulou)', 'Unwele (xhosa)'],
    intro:
      'Arbuste aux fleurs rouge vif et aux gousses vésiculeuses, le sutherlandia pousse dans les régions sèches d’Afrique australe. Utilisé traditionnellement comme tonique, il a été très promu au début des années 2000, ce qui a conduit à des essais cliniques et à des mises en garde.',
    identity: [
      { label: 'Nom scientifique', value: 'Lessertia frutescens (L.) Goldblatt & J.C.Manning (syn. Sutherlandia frutescens)' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbuste de 0,5 à 1,5 m, feuillage argenté' },
      { label: 'Parties utilisées', value: 'Feuilles, tiges' },
      { label: 'Répartition', value: 'Afrique du Sud, Namibie, Botswana, Lesotho' },
      { label: 'Fruit', value: 'Gousse gonflée comme une vessie' },
    ],
    history: [
      'Les Khoïkhoï, les San et les Nama employaient la plante comme tonique et contre diverses affections. Son surnom de « kankerbos » vient d’usages anciens contre des maladies graves, sans fondement démontré.',
      'Au début des années 2000, elle a été promue pour les personnes vivant avec le VIH. Un essai clinique publié en 2015 n’a montré aucun effet sur la charge virale.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Tonique des Khoïkhoï, des San et des Nama.' },
      { when: 'Années 2000', text: 'Promotion controversée auprès des personnes vivant avec le VIH.' },
      { when: '2015', text: 'Un essai clinique ne montre pas d’effet sur la charge virale.' },
    ],
    benefits: [
      { level: 'composition', title: 'Acides aminés et triterpènes', text: 'La plante contient de la L-canavanine, du pinitol, du GABA et des sutherlandiosides.' },
      { level: 'clinique', title: 'VIH : pas d’effet démontré', text: 'Un essai clinique n’a montré aucun effet sur la charge virale chez des personnes vivant avec le VIH.' },
      { level: 'labo', title: 'Pistes anti-inflammatoires', text: 'Des extraits montrent des effets anti-inflammatoires en laboratoire.' },
      { level: 'tradition', title: 'Tonique', text: 'Il est traditionnellement utilisé comme fortifiant et contre la fatigue.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Tonique', text: 'Infusé ou en comprimés vendus localement.' },
      { tag: 'Jardin', title: 'Ornement', text: 'Ses fleurs rouges et ses gousses décoratives ornent les jardins secs.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Infusion (documentaire)', parts: 'Feuilles séchées', text: 'Dans la tradition, les feuilles sont infusées ; la boisson est très amère. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Les recherches ont porté sur le VIH, le diabète et l’inflammation ; aucun bénéfice clinique n’est démontré.',
      'Des études suggèrent que la plante peut modifier le métabolisme de certains antirétroviraux.',
    ],
    compounds: ['L-canavanine', 'Pinitol', 'GABA', 'Sutherlandiosides'],
    culture: [
      { title: 'Culture', text: 'Semis facile ; plante de courte vie, adaptée aux sols secs.' },
    ],
    precautions: [
      'Ne remplace jamais un traitement antirétroviral ou anticancéreux.',
      'Risque d’interactions avec les antirétroviraux et d’autres médicaments : demandez conseil.',
      'À proscrire pendant la grossesse et l’allaitement.',
    ],
    zounmin:
      'Le sutherlandia illustre pour ZOUN-MIN l’importance d’évaluer scientifiquement les promesses faites autour des plantes traditionnelles.',
    ...pics('sutherlandia'),
  },

  /* ------------------------------------------------------------ Hypoxis */
  {
    slug: 'pomme-de-terre-africaine',
    name: 'Pomme de terre africaine',
    latin: 'Hypoxis hemerocallidea',
    authority: 'Fisch., C.A.Mey. & Avé-Lall.',
    family: 'Hypoxidaceae',
    tone: 'moringa',
    regions: ['Afrique australe'],
    tagline: 'Une étoile jaune des prairies, au cœur d’une controverse de santé publique.',
    vernacular: ['Pomme de terre africaine', 'Inkomfe (zoulou)', 'Sterretjie (afrikaans)'],
    intro:
      'Plante des prairies d’Afrique australe aux fleurs jaunes en étoile, l’Hypoxis hemerocallidea possède un gros tubercule noir à chair jaune. Utilisé traditionnellement comme tonique, il a été promu au début des années 2000 comme alternative aux traitements du VIH, une politique vivement critiquée.',
    identity: [
      { label: 'Nom scientifique', value: 'Hypoxis hemerocallidea Fisch., C.A.Mey. & Avé-Lall.' },
      { label: 'Famille', value: 'Hypoxidaceae' },
      { label: 'Port', value: 'Plante vivace à tubercule, feuilles en éventail' },
      { label: 'Parties utilisées', value: 'Tubercule (cormus)' },
      { label: 'Répartition', value: 'Prairies d’Afrique du Sud, Lesotho, Eswatini, Zimbabwe' },
      { label: 'Menace', value: 'Surexploitation des tubercules' },
    ],
    history: [
      'Les guérisseurs zoulous et xhosa utilisent l’inkomfe comme tonique et contre des troubles urinaires. Le tubercule se vend sur les marchés de plantes médicinales de Durban et de Johannesburg.',
      'Au début des années 2000, sa promotion par des responsables politiques comme alternative aux antirétroviraux a été condamnée par la communauté médicale : elle a contribué à retarder l’accès aux traitements efficaces.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Tonique des pharmacopées zoulou et xhosa.' },
      { when: 'Années 1990', text: 'Un essai sur l’hypoxoside est interrompu en raison d’effets indésirables.' },
      { when: 'Années 2000', text: 'Promotion politique controversée face au VIH.' },
    ],
    benefits: [
      { level: 'composition', title: 'Hypoxoside', text: 'Le tubercule contient de l’hypoxoside, transformé dans l’intestin en rooperol.' },
      { level: 'labo', title: 'Pistes en laboratoire', text: 'Le rooperol montre des activités antioxydantes et anti-inflammatoires in vitro.' },
      { level: 'clinique', title: 'Aucun bénéfice démontré', text: 'Les essais n’ont pas démontré de bénéfice contre le VIH et ont signalé des effets indésirables.' },
      { level: 'tradition', title: 'Tonique', text: 'Il est traditionnellement utilisé comme fortifiant.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Marchés de muthi', text: 'Tubercules vendus entiers ou en tranches.' },
      { tag: 'Jardin', title: 'Fleur des prairies', text: 'Ses fleurs jaunes égayent les prairies après les feux.' },
    ],
    preparations: [
      { method: 'Avertissement', title: 'Pas d’usage sans encadrement', parts: '—', text: 'En raison des effets indésirables signalés et de l’absence de bénéfice démontré, aucune préparation n’est proposée ici.' },
    ],
    research: [
      'Les recherches sur l’hypoxoside et le rooperol ont exploré le cancer, le VIH et l’inflammation, sans résultats cliniques probants.',
      'Des interactions avec les médicaments métabolisés par le foie ont été mises en évidence en laboratoire.',
    ],
    compounds: ['Hypoxoside', 'Rooperol', 'Stérols', 'Stérolines'],
    culture: [
      { title: 'Conservation', text: 'La récolte des tubercules tue la plante ; la culture est encouragée.' },
    ],
    precautions: [
      'Ne remplace jamais un traitement contre le VIH ou toute autre maladie grave.',
      'Risque d’interactions médicamenteuses ; à proscrire pendant la grossesse et l’allaitement.',
    ],
    zounmin:
      'La pomme de terre africaine rappelle pour ZOUN-MIN les dangers d’une promotion non fondée des plantes face à des maladies graves.',
    ...pics('pomme-de-terre-africaine'),
  },

  /* ------------------------------------------------------------ Hoodia */
  {
    slug: 'hoodia',
    name: 'Hoodia',
    latin: 'Hoodia gordonii',
    authority: '(Masson) Sweet ex Decne.',
    family: 'Apocynaceae',
    tone: 'argile',
    regions: ['Afrique australe'],
    tagline: 'La plante grasse des San, au centre d’un accord historique de partage des bénéfices.',
    vernacular: ['Hoodia', 'Ghaap (nama, afrikaans)'],
    intro:
      'Plante succulente épineuse du Kalahari et du Namaqualand, le hoodia porte de grandes fleurs couleur chair. Les chasseurs san le mâchaient pour supporter la faim et la soif lors des longues expéditions. Son exploitation commerciale a débouché sur un accord pionnier avec les San.',
    identity: [
      { label: 'Nom scientifique', value: 'Hoodia gordonii (Masson) Sweet ex Decne.' },
      { label: 'Famille', value: 'Apocynaceae' },
      { label: 'Port', value: 'Plante succulente à tiges épineuses, jusqu’à 1 m' },
      { label: 'Parties utilisées', value: 'Tiges' },
      { label: 'Répartition', value: 'Namibie, Afrique du Sud, Botswana' },
      { label: 'Statut', value: 'Commerce réglementé (CITES, annexe II)' },
    ],
    history: [
      'Les San connaissaient depuis toujours les propriétés de la plante. En 1997, un institut de recherche sud-africain brevète un composé extrait du hoodia, sans les avoir consultés.',
      'Après une mobilisation, un accord de partage des bénéfices est signé en 2003 avec le Conseil san : un précédent mondial dans la protection des savoirs traditionnels.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Coupe-faim des chasseurs san.' },
      { when: '2003', text: 'Accord de partage des bénéfices avec le Conseil san.' },
      { when: '2004', text: 'Inscription à l’annexe II de la CITES.' },
    ],
    benefits: [
      { level: 'composition', title: 'Glycosides stéroïdiques', text: 'Les tiges contiennent des glycosides de type prégnane, dont le composé P57.' },
      { level: 'clinique', title: 'Perte de poids : échec', text: 'Un essai clinique n’a montré aucune perte de poids et a relevé une hausse de la pression artérielle et du rythme cardiaque.' },
      { level: 'officiel', title: 'Espèce protégée', text: 'Son commerce international est encadré par la CITES.' },
      { level: 'tradition', title: 'Faim et soif', text: 'Les San le mâchaient lors des chasses dans le désert.' },
    ],
    uses: [
      { tag: 'Tradition', title: 'Plante du désert', text: 'Mâchée lors des longues marches de chasse.' },
      { tag: 'Éthique', title: 'Accord pionnier', text: 'Exemple étudié dans le monde entier pour le partage des bénéfices.' },
    ],
    preparations: [
      { method: 'Avertissement', title: 'Pas de préparation recommandée', parts: '—', text: 'Les compléments vendus comme coupe-faim n’ont pas démontré d’efficacité, sont souvent frelatés et présentent des risques cardiovasculaires.' },
    ],
    research: [
      'Les recherches industrielles ont été abandonnées après des essais décevants et des effets indésirables.',
      'Le cas du hoodia est devenu une référence pour le Protocole de Nagoya sur l’accès aux ressources génétiques.',
    ],
    compounds: ['Glycosides prégnanes', 'P57', 'Gordonosides'],
    culture: [
      { title: 'Culture', text: 'Culture délicate et lente, sous permis en Afrique du Sud et en Namibie.' },
    ],
    precautions: [
      'N’utilisez pas de compléments de hoodia pour maigrir : aucune efficacité démontrée et des effets cardiovasculaires possibles.',
      'De nombreux produits du commerce ne contiennent pas réellement de hoodia.',
    ],
    zounmin:
      'Le hoodia est pour ZOUN-MIN un cas d’école sur la reconnaissance des savoirs des peuples autochtones et le partage équitable des bénéfices.',
    ...pics('hoodia'),
  },

  /* ------------------------------------------------------------ Gingembre sauvage */
  {
    slug: 'gingembre-sauvage',
    name: 'Gingembre sauvage africain',
    latin: 'Siphonochilus aethiopicus',
    authority: '(Schweinf.) B.L.Burtt',
    family: 'Zingiberaceae',
    tone: 'rooibos',
    regions: ['Afrique australe', 'Afrique de l’Est'],
    tagline: 'Un gingembre indigène si recherché qu’il a disparu de la nature dans certaines régions.',
    vernacular: ['Gingembre sauvage africain', 'Indungulo (zoulou)', 'Wildegemmer (afrikaans)'],
    intro:
      'Plante à rhizome aux fleurs roses éphémères, le gingembre sauvage africain est l’une des plantes médicinales les plus prisées d’Afrique australe. Sa surexploitation l’a fait disparaître de la nature dans plusieurs provinces sud-africaines ; il est aujourd’hui cultivé.',
    identity: [
      { label: 'Nom scientifique', value: 'Siphonochilus aethiopicus (Schweinf.) B.L.Burtt' },
      { label: 'Famille', value: 'Zingiberaceae' },
      { label: 'Port', value: 'Plante herbacée de 40 à 60 cm, dormante en hiver' },
      { label: 'Parties utilisées', value: 'Rhizomes et racines' },
      { label: 'Répartition', value: 'De l’Afrique de l’Est à l’Afrique du Sud' },
      { label: 'Statut', value: 'En danger critique dans la nature en Afrique du Sud' },
    ],
    history: [
      'Les guérisseurs zoulous emploient l’indungulo contre les rhumes, la grippe, l’asthme et les douleurs menstruelles. Les rhizomes sont mâchés frais ou séchés.',
      'La forte demande a vidé les populations sauvages du KwaZulu-Natal. Des programmes de culture ont été lancés pour approvisionner les marchés sans menacer l’espèce.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Remède zoulou des rhumes et de l’asthme.' },
      { when: 'Fin du XXᵉ siècle', text: 'Disparition dans la nature au KwaZulu-Natal.' },
      { when: 'Aujourd’hui', text: 'Culture et micropropagation pour sauver l’espèce.' },
    ],
    benefits: [
      { level: 'composition', title: 'Siphonochilone', text: 'Le rhizome contient un furanoterpénoïde caractéristique, la siphonochilone.' },
      { level: 'labo', title: 'Anti-inflammatoire et antimicrobien', text: 'Des extraits montrent des activités anti-inflammatoires et antimicrobiennes in vitro.' },
      { level: 'tradition', title: 'Rhumes et asthme', text: 'Il est traditionnellement mâché contre les rhumes, la toux et l’asthme.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Rhizome mâché', text: 'Vendu sur les marchés de muthi, souvent à prix élevé.' },
      { tag: 'Conservation', title: 'Plante cultivée', text: 'Des pépinières le produisent pour soulager la nature.' },
    ],
    preparations: [
      { method: 'Mastication', title: 'Rhizome frais (documentaire)', parts: 'Rhizome cultivé', text: 'Dans la tradition, un petit morceau de rhizome est mâché. Préparation décrite à titre documentaire ; privilégier les plantes cultivées.' },
    ],
    research: [
      'La siphonochilone est étudiée pour ses effets anti-inflammatoires et bronchodilatateurs en laboratoire.',
      'Aucun essai clinique n’a été publié.',
    ],
    compounds: ['Siphonochilone', 'Furanoterpénoïdes', 'Huile essentielle'],
    culture: [
      { title: 'Culture', text: 'Rhizomes plantés au printemps, à mi-ombre ; dormance hivernale.' },
      { title: 'Approvisionnement', text: 'N’acheter que des rhizomes issus de culture.' },
    ],
    precautions: [
      'Faute de données de sécurité, évitez-le pendant la grossesse et l’allaitement.',
      'L’asthme nécessite un suivi médical et un traitement adapté.',
    ],
    zounmin:
      'Le gingembre sauvage africain illustre pour ZOUN-MIN le rôle des pépinières dans la sauvegarde d’espèces médicinales menacées.',
    ...pics('gingembre-sauvage'),
  },

  /* ------------------------------------------------------------ Warburgia */
  {
    slug: 'warburgia',
    name: 'Arbre à écorce poivrée',
    latin: 'Warburgia salutaris',
    authority: '(G.Bertol.) Chiov.',
    family: 'Canellaceae',
    tone: 'foret',
    regions: ['Afrique australe'],
    tagline: 'Une écorce brûlante, prisée contre les refroidissements, qui a mis l’arbre en danger.',
    vernacular: ['Arbre à écorce poivrée', 'Isibhaha (zoulou)', 'Pepper-bark tree'],
    intro:
      'Arbre des forêts du nord-est de l’Afrique du Sud, du Mozambique et du Zimbabwe, le Warburgia salutaris possède une écorce au goût piquant de poivre. Très recherchée en médecine traditionnelle, elle est récoltée au point de mettre l’espèce en danger.',
    identity: [
      { label: 'Nom scientifique', value: 'Warburgia salutaris (G.Bertol.) Chiov.' },
      { label: 'Famille', value: 'Canellaceae' },
      { label: 'Port', value: 'Arbre de 5 à 10 m' },
      { label: 'Parties utilisées', value: 'Écorce, feuilles' },
      { label: 'Répartition', value: 'Afrique du Sud, Eswatini, Mozambique, Zimbabwe' },
      { label: 'Statut', value: 'En danger (Liste rouge UICN)' },
    ],
    history: [
      'Son nom zoulou, isibhaha, est associé à l’une des écorces les plus chères des marchés de muthi. Elle est mâchée ou réduite en poudre contre les rhumes, la toux et les affections de la bouche.',
      'L’écorçage intensif a tué de nombreux arbres. Des recherches ont montré que les feuilles, récoltables sans tuer l’arbre, contiennent des composés similaires.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Écorce contre les refroidissements chez les Zoulous et les Swazis.' },
      { when: 'Fin du XXᵉ siècle', text: 'L’espèce devient rare à l’état sauvage.' },
      { when: 'Aujourd’hui', text: 'Plantations et usage des feuilles encouragés.' },
    ],
    benefits: [
      { level: 'composition', title: 'Sesquiterpènes piquants', text: 'Écorce et feuilles contiennent du warburganal, du polygodial et du muzigadial.' },
      { level: 'labo', title: 'Activité antifongique', text: 'Ces composés sont actifs contre Candida et diverses bactéries in vitro.' },
      { level: 'tradition', title: 'Refroidissements', text: 'L’écorce est traditionnellement utilisée contre les rhumes, la toux et le muguet buccal.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Écorce de marché', text: 'Vendue en morceaux ou en poudre.' },
      { tag: 'Conservation', title: 'Feuilles en substitution', text: 'Les feuilles de plantation remplacent l’écorce sauvage.' },
    ],
    preparations: [
      { method: 'Mastication', title: 'Écorce ou feuille (documentaire)', parts: 'Feuilles de plantation', text: 'Dans la tradition, un petit morceau est mâché ; son goût est brûlant. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Le polygodial et le warburganal sont étudiés pour leurs activités antifongiques et antiparasitaires.',
      'Les comparaisons entre écorce et feuilles appuient l’usage des feuilles comme alternative durable.',
    ],
    compounds: ['Warburganal', 'Polygodial', 'Muzigadial', 'Drimanes'],
    culture: [
      { title: 'Plantation', text: 'Se multiplie par graines ou boutures ; croissance assez rapide.' },
      { title: 'Récolte', text: 'Préférer les feuilles ; ne jamais écorcer en anneau.' },
    ],
    precautions: [
      'Très irritant pour la bouche et l’estomac à forte dose.',
      'À proscrire pendant la grossesse et l’allaitement.',
      'N’achetez pas d’écorce sauvage : l’espèce est en danger.',
    ],
    zounmin:
      'L’arbre à écorce poivrée illustre pour ZOUN-MIN la substitution des parties récoltées pour sauver une espèce menacée.',
    ...pics('warburgia'),
  },

  /* ------------------------------------------------------------ Leonotis */
  {
    slug: 'leonotis',
    name: 'Oreille de lion',
    latin: 'Leonotis leonurus',
    authority: '(L.) R.Br.',
    family: 'Lamiaceae',
    tone: 'kola',
    regions: ['Afrique australe'],
    tagline: 'Des fleurs orange en étages, butinées par les souimangas, et un remède khoïkhoï contre la toux.',
    vernacular: ['Oreille de lion', 'Wild dagga (anglais)', 'Wildedagga (afrikaans)', 'Utshwala-bezinyoni (zoulou)'],
    intro:
      'Arbuste aux fleurs tubulaires orange vif disposées en étages, l’oreille de lion illumine les paysages du Cap. Les Khoïkhoï l’utilisaient contre la toux, la fièvre et les morsures. Malgré son surnom de « wild dagga », elle n’a rien à voir avec le cannabis.',
    identity: [
      { label: 'Nom scientifique', value: 'Leonotis leonurus (L.) R.Br.' },
      { label: 'Famille', value: 'Lamiaceae' },
      { label: 'Port', value: 'Arbuste de 1 à 2 m' },
      { label: 'Parties utilisées', value: 'Feuilles, fleurs' },
      { label: 'Répartition', value: 'Afrique du Sud' },
      { label: 'Pollinisateurs', value: 'Souimangas (oiseaux nectarivores)' },
    ],
    history: [
      'Les Khoïkhoï et les colons du Cap employaient l’oreille de lion en infusion contre la toux, les rhumes et la fièvre, et en application sur les piqûres et morsures.',
      'Son surnom de « wild dagga » vient d’un usage fumé ancien ; ses effets n’ont rien de comparable au cannabis.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Remède khoïkhoï contre la toux et la fièvre.' },
      { when: 'Aujourd’hui', text: 'Plante ornementale appréciée pour la biodiversité.' },
    ],
    benefits: [
      { level: 'composition', title: 'Marrubiine', text: 'Les feuilles contiennent un diterpène, la marrubiine, et des flavonoïdes.' },
      { level: 'labo', title: 'Effets chez l’animal', text: 'Des extraits montrent des effets anti-inflammatoires et sur la pression artérielle chez l’animal.' },
      { level: 'tradition', title: 'Toux et fièvre', text: 'Elle est traditionnellement utilisée en infusion contre la toux et la fièvre.' },
      { level: 'ecologie', title: 'Nectar pour les oiseaux', text: 'Ses fleurs nourrissent les souimangas et les abeilles.' },
    ],
    uses: [
      { tag: 'Jardin', title: 'Biodiversité', text: 'Plantée pour attirer oiseaux et pollinisateurs.' },
      { tag: 'Pharmacopée', title: 'Infusion', text: 'Feuilles infusées dans la tradition du Cap.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Infusion de feuilles (documentaire)', parts: 'Feuilles séchées', text: 'Dans la tradition, quelques feuilles sont infusées ; la boisson est amère. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Les études pharmacologiques restent préliminaires ; des doses élevées se sont montrées toxiques chez l’animal.',
      'Aucun essai clinique n’a évalué ses usages traditionnels.',
    ],
    compounds: ['Marrubiine', 'Léonurine', 'Flavonoïdes', 'Diterpènes labdanes'],
    culture: [
      { title: 'Culture', text: 'Pousse au soleil, résiste à la sécheresse ; se taille après la floraison.' },
    ],
    precautions: [
      'Ne pas fumer : la combustion de plantes est nocive pour les poumons.',
      'À proscrire pendant la grossesse, l’allaitement et chez l’enfant ; des doses élevées sont toxiques chez l’animal.',
    ],
    zounmin:
      'L’oreille de lion est documentée par ZOUN-MIN pour ses usages historiques et son intérêt pour la biodiversité des jardins.',
    ...pics('leonotis'),
  },

  /* ------------------------------------------------------------ Thé de fièvre */
  {
    slug: 'the-de-fievre',
    name: 'Thé de fièvre',
    latin: 'Lippia javanica',
    authority: '(Burm.f.) Spreng.',
    family: 'Verbenaceae',
    tone: 'menthe',
    regions: ['Afrique australe', 'Afrique de l’Est'],
    tagline: 'Un arbuste citronné infusé contre les refroidissements et brûlé pour éloigner les moustiques.',
    vernacular: ['Thé de fièvre', 'Fever tea', 'Umsuzwane (zoulou)', 'Mumara (venda)', 'Zinziniba (tswana)'],
    intro:
      'Arbuste aromatique au parfum citronné, le Lippia javanica pousse dans les prairies et les savanes d’Afrique australe et orientale. Ses feuilles sont infusées contre les rhumes et la fièvre, et ses rameaux brûlés pour chasser les moustiques. Il est aujourd’hui commercialisé comme tisane en Afrique du Sud.',
    identity: [
      { label: 'Nom scientifique', value: 'Lippia javanica (Burm.f.) Spreng.' },
      { label: 'Famille', value: 'Verbenaceae' },
      { label: 'Port', value: 'Arbuste aromatique de 1 à 2 m' },
      { label: 'Parties utilisées', value: 'Feuilles, rameaux' },
      { label: 'Répartition', value: 'De l’Afrique de l’Est à l’Afrique du Sud' },
      { label: 'Parfum', value: 'Citronné, légèrement camphré' },
    ],
    history: [
      'Dans les villages zoulous, venda ou tswana, une infusion d’umsuzwane accompagne les refroidissements. Les rameaux sont aussi brûlés ou suspendus dans les maisons pour éloigner les moustiques.',
      'Des programmes de recherche sud-africains ont accompagné sa commercialisation sous forme de tisane, en lien avec les communautés productrices.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Infusion contre les refroidissements et répulsif anti-moustiques.' },
      { when: 'Aujourd’hui', text: 'Tisane commercialisée en Afrique du Sud.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une huile essentielle variable', text: 'Selon les populations, elle contient myrcénone, carvone, linalol ou ipsénone.' },
      { level: 'labo', title: 'Répulsif et antimicrobien', text: 'Des extraits montrent des effets répulsifs sur les moustiques et des activités antimicrobiennes en laboratoire.' },
      { level: 'tradition', title: 'Rhumes et fièvre', text: 'L’infusion est traditionnellement prise contre la toux, les rhumes et la fièvre.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'Tisane citronnée', text: 'Infusée chaude, souvent sucrée au miel.' },
      { tag: 'Maison', title: 'Contre les moustiques', text: 'Rameaux brûlés ou suspendus dans les habitations.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Tisane de feuilles', parts: 'Feuilles séchées', text: 'Infuser une cuillerée de feuilles dans une tasse d’eau frémissante cinq minutes, filtrer et sucrer au miel.', culinary: true },
    ],
    research: [
      'Les recherches portent sur la variabilité de l’huile essentielle et sur ses propriétés répulsives et antimicrobiennes.',
      'Aucun essai clinique n’a évalué l’efficacité de l’infusion chez l’être humain.',
    ],
    compounds: ['Myrcénone', 'Carvone', 'Linalol', 'Ipsénone', 'Verbascoside'],
    culture: [
      { title: 'Culture', text: 'Se bouture facilement ; résiste à la sécheresse.' },
    ],
    precautions: [
      'L’huile essentielle ne doit pas être ingérée.',
      'Évitez l’usage régulier pendant la grossesse et chez le jeune enfant.',
      'Le répulsif traditionnel ne remplace pas la moustiquaire imprégnée ni le dépistage du paludisme en cas de fièvre.',
    ],
    zounmin:
      'Le thé de fièvre est documenté par ZOUN-MIN comme exemple de plante traditionnelle valorisée en tisane avec les communautés.',
    ...pics('the-de-fievre'),
  },
];
