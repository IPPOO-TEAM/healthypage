import type { MedPlant } from './base';
import { pics } from './images';

/* ==========================================================================
   Afrique centrale · Afrique de l’Est et Corne de l’Afrique — 5 fiches
   ========================================================================== */

export const CENTRE_EST: MedPlant[] = [
  /* ------------------------------------------------------------ Kigelia */
  {
    slug: 'kigelia',
    name: 'Kigelia',
    latin: 'Kigelia africana',
    authority: '(Lam.) Benth.',
    family: 'Bignoniaceae',
    tone: 'mousse',
    regions: ['Afrique de l’Est', 'Afrique centrale', 'Afrique australe', 'Afrique de l’Ouest'],
    tagline: 'L’« arbre à saucisses », dont les fruits géants pendent au bout de longues cordes.',
    vernacular: ['Kigelia', 'Arbre à saucisses', 'Muratina (kikuyu)', 'Umvunguta (zoulou)'],
    intro:
      'Avec ses fruits pouvant dépasser 60 cm et peser plusieurs kilos, le kigelia est l’un des arbres les plus spectaculaires d’Afrique. Ses fleurs rouge sombre s’ouvrent la nuit pour les chauves-souris. Ses fruits, immangeables crus, sont utilisés en soins de la peau et dans la fabrication de bières traditionnelles.',
    identity: [
      { label: 'Nom scientifique', value: 'Kigelia africana (Lam.) Benth.' },
      { label: 'Famille', value: 'Bignoniaceae' },
      { label: 'Port', value: 'Arbre de 10 à 20 m, cime arrondie' },
      { label: 'Parties utilisées', value: 'Fruits, écorce, feuilles' },
      { label: 'Répartition', value: 'Toute l’Afrique tropicale, du Sénégal à l’Afrique du Sud' },
      { label: 'Fruit', value: 'Jusqu’à 60 cm et 7 kg' },
    ],
    history: [
      'Arbre sacré pour de nombreux peuples, le kigelia est souvent planté près des lieux de réunion. Au Kenya, ses fruits séchés servent à faire fermenter la muratina, une bière traditionnelle kikuyu.',
      'Les pharmacopées d’Afrique australe et orientale utilisent les fruits en application sur la peau, une pratique qui a inspiré de nombreux produits cosmétiques.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Arbre sacré, fruits utilisés pour la bière et les soins de la peau.' },
      { when: 'Années 1990', text: 'Les extraits de fruits entrent dans des produits cosmétiques.' },
    ],
    benefits: [
      { level: 'composition', title: 'Naphtoquinones et iridoïdes', text: 'Fruits et écorce contiennent lapachol, kigélinone, iridoïdes et flavonoïdes.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Des extraits montrent des activités antibactériennes et antifongiques in vitro.' },
      { level: 'tradition', title: 'Soins de la peau', text: 'Le fruit est traditionnellement appliqué sur la peau pour diverses affections.' },
      { level: 'ecologie', title: 'Fleurs pour chauves-souris', text: 'Ses fleurs nocturnes, riches en nectar, sont pollinisées par les chauves-souris.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'Bière muratina', text: 'Le fruit séché est ajouté au miel et à l’eau pour lancer la fermentation.' },
      { tag: 'Soins', title: 'Cosmétique', text: 'Ses extraits entrent dans des crèmes pour la peau.' },
      { tag: 'Culture', title: 'Arbre de réunion', text: 'Son ombre accueille les palabres dans de nombreux villages.' },
    ],
    preparations: [
      { method: 'Usage externe', title: 'Pulpe de fruit (documentaire)', parts: 'Fruit mûr séché', text: 'Dans la tradition, la pulpe séchée est réduite en poudre et mélangée à une huile pour être appliquée sur la peau. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Les naphtoquinones du kigelia sont étudiées pour leurs activités antimicrobiennes et antiprolifératives en laboratoire.',
      'Aucun essai clinique solide n’a évalué les usages cutanés traditionnels.',
    ],
    compounds: ['Lapachol', 'Kigélinone', 'Verminoside', 'Flavonoïdes'],
    culture: [
      { title: 'Multiplication', text: 'Semis de graines extraites de fruits mûrs ; croissance assez rapide.' },
      { title: 'Précaution', text: 'Ne pas planter au-dessus des lieux de passage : les fruits tombent lourdement.' },
    ],
    precautions: [
      'Le fruit cru est purgatif et toxique : il ne doit pas être mangé.',
      'En usage externe, testez sur une petite zone ; une plaie ou une lésion suspecte nécessite une consultation.',
    ],
    zounmin:
      'Arbre sacré et pollinisé par les chauves-souris, le kigelia intéresse ZOUN-MIN pour ses usages culturels et son rôle dans la biodiversité.',
    ...pics('kigelia'),
  },

  /* ------------------------------------------------------------ Armoise africaine */
  {
    slug: 'armoise-africaine',
    name: 'Armoise africaine',
    latin: 'Artemisia afra',
    authority: 'Jacq. ex Willd.',
    family: 'Asteraceae',
    tone: 'sauge',
    regions: ['Afrique australe', 'Afrique de l’Est'],
    tagline: 'L’umhlonyane des montagnes, inhalé contre les rhumes — et à ne pas confondre avec l’armoise annuelle.',
    vernacular: ['Armoise africaine', 'Umhlonyane (xhosa, zoulou)', 'Lengana (sotho)', 'Wilde als (afrikaans)'],
    intro:
      'Arbuste au feuillage gris et plumeux, très aromatique, l’armoise africaine pousse des montagnes d’Éthiopie jusqu’au Cap. C’est l’une des plantes les plus utilisées des pharmacopées d’Afrique australe, notamment contre les rhumes et la toux.',
    identity: [
      { label: 'Nom scientifique', value: 'Artemisia afra Jacq. ex Willd.' },
      { label: 'Famille', value: 'Asteraceae' },
      { label: 'Port', value: 'Arbuste aromatique de 0,6 à 2 m' },
      { label: 'Parties utilisées', value: 'Feuilles, rameaux' },
      { label: 'Répartition', value: 'Montagnes de l’Éthiopie à l’Afrique du Sud' },
      { label: 'Artémisinine', value: 'Absente ou à l’état de traces' },
    ],
    history: [
      'Les guérisseurs xhosa, zoulous et sotho utilisent l’umhlonyane depuis des générations : feuilles en infusion, en inhalation ou glissées dans les narines contre le nez bouché.',
      'Pendant la pandémie de Covid-19, l’armoise africaine a parfois été confondue avec l’armoise annuelle d’Asie. Aucune des deux n’a démontré d’efficacité contre la maladie.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Remède des rhumes chez les Xhosa, Zoulous et Sotho.' },
      { when: 'Aujourd’hui', text: 'Inscrite dans les ouvrages de référence sud-africains sur les plantes médicinales.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une huile essentielle aromatique', text: 'Elle contient 1,8-cinéole, camphre, α- et β-thuyone.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Extraits et huile essentielle montrent des activités antibactériennes in vitro.' },
      { level: 'tradition', title: 'Rhumes et toux', text: 'Infusion et inhalation sont traditionnellement employées contre les refroidissements.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Inhalation', text: 'Les feuilles bouillies sont respirées sous une couverture.' },
      { tag: 'Maison', title: 'Répulsif', text: 'Les rameaux éloignent les mites dans les armoires.' },
    ],
    preparations: [
      { method: 'Inhalation', title: 'Bain de vapeur (documentaire)', parts: 'Feuilles fraîches', text: 'Dans la tradition, une poignée de feuilles est plongée dans l’eau bouillante et la vapeur inhalée quelques minutes. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Contrairement à Artemisia annua, l’armoise africaine ne contient pas d’artémisinine en quantité significative : elle ne doit pas être utilisée contre le paludisme.',
      'La présence de thuyones impose des précautions sur les doses et la durée.',
    ],
    compounds: ['1,8-cinéole', 'Camphre', 'α-thuyone', 'β-thuyone', 'Flavonoïdes'],
    culture: [
      { title: 'Culture', text: 'Se bouture facilement ; aime le soleil et les sols drainés.' },
      { title: 'Taille', text: 'Une taille régulière garde l’arbuste compact.' },
    ],
    precautions: [
      'Les thuyones sont neurotoxiques à forte dose : usage occasionnel uniquement.',
      'Elle ne soigne ni le paludisme ni la Covid-19.',
      'À proscrire pendant la grossesse, l’allaitement, chez l’enfant et en cas d’épilepsie.',
    ],
    zounmin:
      'L’armoise africaine est documentée par ZOUN-MIN pour clarifier les confusions entre espèces et rappeler les limites des usages traditionnels.',
    ...pics('armoise-africaine'),
  },

  /* ------------------------------------------------------------ Arbre à encens */
  {
    slug: 'encens',
    name: 'Arbre à encens',
    latin: 'Boswellia sacra',
    authority: 'Flueck.',
    family: 'Burseraceae',
    tone: 'lin',
    regions: ['Afrique de l’Est'],
    tagline: 'L’arbre à oliban de la Corne de l’Afrique, dont la résine parfume les cérémonies depuis l’Antiquité.',
    vernacular: ['Arbre à encens', 'Oliban', 'Moxor (somali)', 'Luban (arabe)', 'Frankincense'],
    intro:
      'Petit arbre tortueux des falaises calcaires et des plateaux arides du nord de la Somalie et du Dhofar, le Boswellia sacra produit une résine laiteuse qui durcit en larmes dorées : l’oliban. Brûlé dans les maisons, les églises et les mosquées, l’encens est l’une des plus anciennes ressources échangées depuis la Corne de l’Afrique.',
    identity: [
      { label: 'Nom scientifique', value: 'Boswellia sacra Flueck. (syn. B. carteri)' },
      { label: 'Famille', value: 'Burseraceae' },
      { label: 'Port', value: 'Arbre de 2 à 8 m, écorce papyracée qui s’exfolie' },
      { label: 'Parties utilisées', value: 'Résine (oliban)' },
      { label: 'Répartition', value: 'Nord de la Somalie, Dhofar (Oman), Yémen' },
      { label: 'Statut', value: 'Quasi menacé (Liste rouge UICN)' },
    ],
    history: [
      'Les Égyptiens allaient chercher l’encens au pays de Pount, que de nombreux historiens situent dans la Corne de l’Afrique. Les routes de l’encens reliaient ensuite les côtes somaliennes et arabes à la Méditerranée.',
      'Dans le nord de la Somalie, la saignée des arbres reste une activité familiale transmise de génération en génération. En Éthiopie, l’encens d’une espèce voisine, Boswellia papyrifera, accompagne la cérémonie du café et les offices orthodoxes.',
    ],
    milestones: [
      { when: 'Antiquité', text: 'Encens rapporté du pays de Pount vers l’Égypte.' },
      { when: 'Ier siècle', text: 'Le Périple de la mer Érythrée décrit le commerce de l’encens des côtes somaliennes.' },
      { when: 'Aujourd’hui', text: 'La demande mondiale pèse sur des peuplements qui se régénèrent mal.' },
    ],
    benefits: [
      { level: 'composition', title: 'Acides boswelliques', text: 'La résine contient des acides boswelliques, une huile essentielle et des gommes.' },
      { level: 'clinique', title: 'Arthrose : surtout l’espèce indienne', text: 'Des essais cliniques sur des extraits de Boswellia, principalement l’espèce indienne B. serrata, suggèrent une diminution des douleurs d’arthrose.' },
      { level: 'labo', title: 'Anti-inflammatoire', text: 'Les acides boswelliques inhibent des enzymes de l’inflammation en laboratoire.' },
      { level: 'ecologie', title: 'Des peuplements fragiles', text: 'Saignées excessives, pâturage et sécheresse limitent la régénération des arbres.' },
    ],
    uses: [
      { tag: 'Rituel', title: 'Fumigations', text: 'Quelques grains brûlent sur des braises pour parfumer la maison et accueillir les hôtes.' },
      { tag: 'Religion', title: 'Lieux de culte', text: 'L’oliban est brûlé dans les églises et lors des célébrations.' },
      { tag: 'Économie', title: 'Exportation', text: 'La résine est exportée pour la parfumerie et les usages religieux.' },
    ],
    preparations: [
      { method: 'Fumigation', title: 'Encens sur charbon', parts: 'Grains de résine', text: 'Déposer quelques grains sur un charbon ardent dans un brûle-parfum, dans une pièce aérée.' },
    ],
    research: [
      'Les acides boswelliques, dont l’AKBA, inhibent la 5-lipoxygénase ; ils sont étudiés pour l’arthrose et les maladies inflammatoires.',
      'Les écologues alertent sur le manque de jeunes arbres dans de nombreux peuplements d’arbres à encens de la région.',
    ],
    compounds: ['Acides boswelliques', 'AKBA', 'α-pinène', 'Incensole'],
    culture: [
      { title: 'Saignée raisonnée', text: 'Limiter le nombre d’entailles et laisser les arbres se reposer entre deux saisons.' },
      { title: 'Régénération', text: 'Protéger les jeunes pousses du bétail.' },
    ],
    precautions: [
      'Les compléments peuvent provoquer des troubles digestifs ; évitez-les pendant la grossesse.',
      'La fumée d’encens dans une pièce fermée irrite les voies respiratoires : aérez.',
    ],
    zounmin:
      'L’arbre à encens illustre pour ZOUN-MIN l’enjeu de la durabilité des ressources résineuses face à une demande mondiale croissante.',
    ...pics('encens'),
  },

  /* ------------------------------------------------------------ Kosso */
  {
    slug: 'kosso',
    name: 'Kosso',
    latin: 'Hagenia abyssinica',
    authority: '(Bruce ex Steud.) J.F.Gmel.',
    family: 'Rosaceae',
    tone: 'terre',
    regions: ['Afrique de l’Est'],
    tagline: 'L’arbre des hautes montagnes éthiopiennes, remède ancien contre le ver solitaire — et toxique.',
    vernacular: ['Kosso', 'Koso (amharique)', 'Hagenia'],
    intro:
      'Arbre des forêts afro-montagnardes, au-dessus de 2 500 mètres, le kosso porte de grandes grappes de fleurs rouges ou roses. Ses fleurs femelles séchées étaient le remède éthiopien traditionnel contre le ténia, une pratique aujourd’hui remplacée par des médicaments plus sûrs.',
    identity: [
      { label: 'Nom scientifique', value: 'Hagenia abyssinica (Bruce ex Steud.) J.F.Gmel.' },
      { label: 'Famille', value: 'Rosaceae' },
      { label: 'Port', value: 'Arbre de 10 à 20 m' },
      { label: 'Parties utilisées', value: 'Fleurs femelles séchées' },
      { label: 'Répartition', value: 'Montagnes d’Éthiopie, du Kenya, d’Ouganda et du Congo' },
      { label: 'Toxicité', value: 'Élevée' },
    ],
    history: [
      'En Éthiopie, où la consommation de viande crue favorisait le ténia, le kosso était pris périodiquement comme vermifuge. L’explorateur James Bruce le fit connaître en Europe au XVIIIᵉ siècle.',
      'Les effets secondaires, parfois graves, ont conduit à son abandon au profit des antiparasitaires modernes.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Vermifuge éthiopien contre le ténia.' },
      { when: 'XVIIIᵉ siècle', text: 'Décrit en Europe par James Bruce.' },
      { when: 'Aujourd’hui', text: 'Remplacé par des médicaments sûrs ; l’arbre souffre de la déforestation.' },
    ],
    benefits: [
      { level: 'composition', title: 'Dérivés du phloroglucinol', text: 'Les fleurs contiennent des kosotoxines et protokosine, responsables de l’effet vermifuge et de la toxicité.' },
      { level: 'tradition', title: 'Contre le ténia', text: 'Les fleurs séchées étaient utilisées pour expulser le ver solitaire.' },
      { level: 'ecologie', title: 'Forêts d’altitude', text: 'Il structure les forêts afro-montagnardes et protège les sources.' },
    ],
    uses: [
      { tag: 'Histoire', title: 'Vermifuge traditionnel', text: 'Un usage aujourd’hui abandonné en raison de sa toxicité.' },
      { tag: 'Paysage', title: 'Arbre de montagne', text: 'Ses grappes rouges marquent les paysages des hauts plateaux.' },
    ],
    preparations: [
      { method: 'Avertissement', title: 'Aucune préparation domestique', parts: '—', text: 'Le kosso est toxique : il ne doit faire l’objet d’aucune préparation. Les parasitoses intestinales se traitent avec des médicaments prescrits.' },
    ],
    research: [
      'Les dérivés du phloroglucinol du kosso paralysent les vers mais peuvent provoquer vomissements, troubles visuels et fausses couches.',
      'Les recherches actuelles portent surtout sur la conservation de l’espèce.',
    ],
    compounds: ['Kosotoxine', 'Protokosine', 'Kosine', 'Tanins'],
    culture: [
      { title: 'Conservation', text: 'Espèce à replanter dans les programmes de restauration des forêts de montagne.' },
    ],
    precautions: [
      'Plante toxique : ne jamais en préparer ni en consommer.',
      'En cas de parasitose, consultez un professionnel de santé.',
    ],
    zounmin:
      'Le kosso rappelle que « traditionnel » ne signifie pas « sans danger » : ZOUN-MIN le documente pour transmettre l’histoire sans encourager l’usage.',
    ...pics('kosso'),
  },

  /* ------------------------------------------------------------ Miswak */
  {
    slug: 'miswak',
    name: 'Miswak',
    latin: 'Salvadora persica',
    authority: 'L.',
    family: 'Salvadoraceae',
    tone: 'eucalyptus',
    regions: ['Afrique de l’Est', 'Afrique de l’Ouest', 'Afrique du Nord'],
    tagline: 'L’« arbre brosse à dents », dont les rameaux nettoient les dents du Sahel à l’Arabie.',
    vernacular: ['Miswak', 'Siwak', 'Arak (arabe)', 'Arbre brosse à dents'],
    intro:
      'Arbuste des zones arides, du Sahel à la Corne de l’Afrique et à l’Arabie, le Salvadora persica fournit les célèbres bâtonnets miswak. Mâchés puis frottés sur les dents, ils sont utilisés depuis des siècles, en particulier dans le monde musulman.',
    identity: [
      { label: 'Nom scientifique', value: 'Salvadora persica L.' },
      { label: 'Famille', value: 'Salvadoraceae' },
      { label: 'Port', value: 'Arbuste ou petit arbre de 3 à 6 m' },
      { label: 'Parties utilisées', value: 'Racines et rameaux (bâtonnets)' },
      { label: 'Répartition', value: 'Sahel, Afrique de l’Est, Arabie, Inde' },
      { label: 'Saveur', value: 'Piquante, proche du cresson' },
    ],
    history: [
      'Recommandé par la tradition prophétique, le siwak accompagne les ablutions et la prière dans tout le monde musulman. Au Sahel et dans la Corne de l’Afrique, il se vend en fagots sur les marchés.',
      'En 1987, une réunion de l’Organisation mondiale de la santé a reconnu l’intérêt des bâtonnets frotte-dents pour l’hygiène bucco-dentaire, là où la brosse à dents est peu accessible.',
    ],
    milestones: [
      { when: 'VIIᵉ siècle', text: 'Usage recommandé par la tradition prophétique.' },
      { when: '1987', text: 'L’OMS reconnaît l’intérêt des bâtonnets frotte-dents.' },
      { when: 'Aujourd’hui', text: 'Des essais comparent miswak et brosse à dents.' },
    ],
    benefits: [
      { level: 'composition', title: 'Isothiocyanates et minéraux', text: 'Les bâtonnets contiennent de l’isothiocyanate de benzyle, du fluor, de la silice et des chlorures.' },
      { level: 'clinique', title: 'Plaque dentaire', text: 'Des essais cliniques montrent une réduction de la plaque comparable à celle d’une brosse à dents bien utilisée.' },
      { level: 'officiel', title: 'Reconnu par l’OMS', text: 'L’OMS a encouragé l’usage des bâtonnets frotte-dents comme outil d’hygiène bucco-dentaire.' },
      { level: 'tradition', title: 'Hygiène quotidienne', text: 'Le bâtonnet est utilisé plusieurs fois par jour, notamment avant la prière.' },
    ],
    uses: [
      { tag: 'Hygiène', title: 'Brosse naturelle', text: 'L’extrémité mâchée forme des fibres souples.' },
      { tag: 'Pastoralisme', title: 'Fourrage salé', text: 'Ses feuilles, riches en sels, nourrissent les dromadaires.' },
    ],
    preparations: [
      { method: 'Usage', title: 'Utiliser un miswak', parts: 'Bâtonnet', text: 'Retirer un centimètre d’écorce, mâcher l’extrémité jusqu’à ce qu’elle s’effiloche, frotter les dents et les gencives, puis couper la partie usée chaque jour.' },
    ],
    research: [
      'L’isothiocyanate de benzyle est actif contre plusieurs bactéries de la plaque dentaire en laboratoire.',
      'Les études cliniques confirment un effet sur la plaque et la gingivite, à condition d’une technique correcte.',
    ],
    compounds: ['Isothiocyanate de benzyle', 'Salvadorine', 'Fluorures', 'Silice'],
    culture: [
      { title: 'Milieu', text: 'Supporte la sécheresse et les sols salés.' },
      { title: 'Récolte', text: 'Prélever des racines latérales ou des rameaux sans arracher l’arbuste.' },
    ],
    precautions: [
      'Le miswak complète mais ne remplace pas le dentifrice fluoré ni le suivi dentaire.',
      'Changez ou recoupez le bâtonnet régulièrement pour des raisons d’hygiène.',
    ],
    zounmin:
      'Le miswak est documenté par ZOUN-MIN comme exemple de pratique traditionnelle validée par la recherche et reconnue par l’OMS.',
    ...pics('miswak'),
  },
];
