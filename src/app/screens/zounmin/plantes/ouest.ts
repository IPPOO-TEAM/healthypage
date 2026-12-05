import type { MedPlant } from './base';
import { pics } from './images';

/* ==========================================================================
   Afrique de l’Ouest et Sahel — 15 fiches
   ========================================================================== */

export const OUEST: MedPlant[] = [
  /* ------------------------------------------------------------ Karité */
  {
    slug: 'karite',
    name: 'Karité',
    latin: 'Vitellaria paradoxa',
    authority: 'C.F.Gaertn.',
    family: 'Sapotaceae',
    tone: 'karite',
    regions: ['Afrique de l’Ouest', 'Afrique centrale'],
    tagline: 'L’arbre des parcs agroforestiers, dont le beurre est façonné par des générations de femmes.',
    vernacular: ['Karité', 'Shea', 'Ori (yoruba)', 'Kadanya (bambara)'],
    intro:
      'Arbre emblématique des savanes soudaniennes, le karité est préservé par les agriculteurs au milieu de leurs champs. Ses amandes donnent un beurre utilisé en cuisine, en cosmétique et dans les soins traditionnels du corps. Sa transformation, longue et collective, est l’une des grandes sources de revenus des femmes rurales d’Afrique de l’Ouest.',
    identity: [
      { label: 'Nom scientifique', value: 'Vitellaria paradoxa C.F.Gaertn.' },
      { label: 'Famille', value: 'Sapotaceae' },
      { label: 'Port', value: 'Arbre de 10 à 15 m, écorce crevassée' },
      { label: 'Parties utilisées', value: 'Amandes (beurre), pulpe des fruits, écorce, feuilles' },
      { label: 'Répartition', value: 'Du Sénégal à l’Ouganda, ceinture soudanienne' },
      { label: 'Première récolte', value: 'Après 15 à 20 ans de croissance' },
      { label: 'Statut', value: 'Vulnérable (Liste rouge UICN)' },
    ],
    history: [
      'Au XIVᵉ siècle, le voyageur Ibn Battuta décrit déjà, dans l’empire du Mali, un arbre dont on tire une graisse servant à cuisiner, à s’éclairer et à soigner la peau. Ce beurre, conservé dans des calebasses, circule depuis des siècles sur les routes commerciales du Sahel.',
      'Le savoir-faire de sa transformation — collecte, décorticage, torréfaction, barattage à la main — se transmet de mère en fille. On l’appelle souvent « l’or des femmes » : coopératives et groupements féminins en ont fait un pilier de l’économie rurale, du Burkina Faso au Bénin.',
    ],
    milestones: [
      { when: 'XIVᵉ siècle', text: 'Ibn Battuta décrit le beurre de karité au royaume du Mali.' },
      { when: '2000', text: 'L’Union européenne autorise le beurre de karité parmi les matières grasses végétales du chocolat.' },
      { when: 'Aujourd’hui', text: 'Des coopératives féminines exportent un beurre certifié, tandis que l’arbre est classé vulnérable.' },
    ],
    benefits: [
      { level: 'composition', title: 'Un beurre riche en insaponifiables', text: 'Le beurre associe acides stéarique et oléique à une fraction insaponifiable élevée (alcools triterpéniques, esters cinnamiques).' },
      { level: 'clinique', title: 'Hydratation de la peau', text: 'De petites études chez l’être humain suggèrent un effet émollient et protecteur de la barrière cutanée ; les preuves restent limitées.' },
      { level: 'labo', title: 'Pistes anti-inflammatoires', text: 'Des extraits triterpéniques montrent des effets anti-inflammatoires en laboratoire, à confirmer par des essais rigoureux.' },
      { level: 'officiel', title: 'Usage alimentaire reconnu', text: 'Le beurre de karité figure parmi les graisses végétales autorisées dans le chocolat par la directive européenne 2000/36/CE.' },
      { level: 'ecologie', title: 'Pilier des parcs agroforestiers', text: 'Conservé dans les champs, l’arbre protège les sols, abrite les pollinisateurs et diversifie les revenus agricoles.' },
    ],
    uses: [
      { tag: 'Cuisine', title: 'Matière grasse du quotidien', text: 'Dans les zones rurales du Sahel, le beurre sert à frire, à assaisonner les sauces et à préparer les bouillies.' },
      { tag: 'Soins du corps', title: 'Massage et protection', text: 'Il est appliqué sur la peau sèche, les talons crevassés et pour masser les nourrissons, selon des pratiques familiales anciennes.' },
      { tag: 'Alimentation', title: 'Fruits de soudure', text: 'La pulpe sucrée des fruits mûrs est consommée en début de saison des pluies, période où les greniers se vident.' },
      { tag: 'Économie', title: 'Revenus féminins', text: 'La collecte des noix et la fabrication du beurre procurent un revenu à des millions de femmes.' },
    ],
    preparations: [
      { method: 'Transformation', title: 'Du fruit au beurre', parts: 'Amandes séchées', text: 'Les noix sont bouillies, séchées, décortiquées, concassées puis torréfiées. La pâte obtenue est barattée à la main avec de l’eau jusqu’à ce que la matière grasse se sépare ; elle est ensuite lavée, fondue et filtrée.' },
      { method: 'Cuisine', title: 'Sauce au beurre de karité', parts: 'Beurre alimentaire', text: 'Une cuillerée de beurre fondu sert de base à une sauce aux feuilles ou au gombo, que l’on fait mijoter avec oignons, piment et soumbala.', culinary: true },
      { method: 'Usage externe', title: 'Baume du soir', parts: 'Beurre brut non parfumé', text: 'Une noisette de beurre est réchauffée entre les mains puis appliquée en massage léger sur les zones sèches.' },
    ],
    research: [
      'Le beurre de karité se distingue par une fraction insaponifiable importante : lupéol, α- et β-amyrine, butyrospermol et esters de l’acide cinnamique, étudiés pour leurs effets sur la peau et l’inflammation.',
      'Les essais cliniques disponibles sont de petite taille et portent surtout sur l’hydratation cutanée. Les travaux agronomiques s’intéressent à la régénération des parcs, menacés par le vieillissement des arbres.',
    ],
    compounds: ['Acide stéarique', 'Acide oléique', 'Lupéol', 'α-amyrine', 'Esters cinnamiques'],
    culture: [
      { title: 'Régénération', text: 'Les jeunes plants spontanés sont protégés dans les champs ; le greffage raccourcit l’attente avant la première récolte.' },
      { title: 'Collecte', text: 'Les fruits tombés au sol sont ramassés en saison des pluies, de mai à août.' },
      { title: 'Qualité', text: 'Un séchage rapide des noix évite les moisissures et l’altération du beurre.' },
      { title: 'Durabilité', text: 'Limiter la coupe pour le bois de feu et la fabrication du charbon est essentiel à la survie des parcs.' },
    ],
    precautions: [
      'Le beurre brut s’emploie en usage externe sur une peau saine ; il ne remplace pas un soin médical pour une plaie, une brûlure ou une maladie de peau.',
      'Bien que les réactions soient rares, testez d’abord sur une petite zone en cas de peau réactive ou d’allergie aux fruits à coque.',
      'Les préparations d’écorce décrites dans les pharmacopées traditionnelles ne doivent pas être utilisées sans avis d’un professionnel de santé.',
    ],
    zounmin:
      'Arbre phare des parcs agroforestiers, le karité illustre la démarche ZOUN-MIN : protéger les arbres existants, documenter les savoir-faire des transformatrices et valoriser un produit de qualité.',
    ...pics('karite'),
  },

  /* ------------------------------------------------------------ Néré */
  {
    slug: 'nere',
    name: 'Néré',
    latin: 'Parkia biglobosa',
    authority: '(Jacq.) R.Br. ex G.Don',
    family: 'Fabaceae',
    tone: 'ocre',
    regions: ['Afrique de l’Ouest'],
    tagline: 'L’arbre aux pompons rouges, dont les graines fermentées deviennent soumbala, afitin ou iru.',
    vernacular: ['Néré', 'Soumbala (condiment)', 'Afitin (fon)', 'Iru (yoruba)', 'Dawadawa (haoussa)'],
    intro:
      'Grand arbre des savanes, le néré porte des inflorescences rouges en boule puis de longues gousses. Ses graines, fermentées, donnent un condiment au goût puissant qui parfume les sauces de toute l’Afrique de l’Ouest. La pulpe jaune des gousses, son écorce et ses feuilles figurent aussi dans les pharmacopées locales.',
    identity: [
      { label: 'Nom scientifique', value: 'Parkia biglobosa (Jacq.) R.Br. ex G.Don' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbre de 7 à 20 m, cime étalée' },
      { label: 'Parties utilisées', value: 'Graines, pulpe des gousses, écorce, feuilles' },
      { label: 'Répartition', value: 'Du Sénégal à l’Ouganda' },
      { label: 'Pollinisation', value: 'Chauves-souris frugivores' },
    ],
    history: [
      'Dans l’empire mandingue, le soumbala tenait déjà une place centrale dans la cuisine : il apportait aux sauces protéines, goût et conservation. Au Bénin, on le connaît sous le nom d’afitin, au Nigeria sous celui d’iru.',
      'Sa fabrication, maîtrisée par les femmes, repose sur une fermentation naturelle qui transforme des graines dures en une pâte savoureuse. Longtemps concurrencé par les bouillons industriels, le soumbala connaît aujourd’hui un regain d’intérêt.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Condiment central des cuisines mandingue, haoussa, yoruba et fon.' },
      { when: 'XXᵉ siècle', text: 'Les cubes de bouillon industriels le concurrencent sur les marchés urbains.' },
      { when: 'Aujourd’hui', text: 'Groupements féminins et chercheurs améliorent l’hygiène de la fermentation et le conditionnement.' },
    ],
    benefits: [
      { level: 'composition', title: 'Un condiment protéiné', text: 'Les graines fermentées sont riches en protéines et en lipides ; la fermentation améliore leur digestibilité.' },
      { level: 'composition', title: 'Une pulpe énergétique', text: 'La farine jaune des gousses apporte des glucides et de la vitamine C.' },
      { level: 'labo', title: 'Activité antibactérienne', text: 'Des extraits d’écorce montrent une activité antibactérienne in vitro, sans démonstration clinique.' },
      { level: 'tradition', title: 'Soins de la bouche et de la peau', text: 'L’écorce est traditionnellement employée en bain de bouche et pour laver les plaies superficielles.' },
      { level: 'ecologie', title: 'Nourricier des chauves-souris', text: 'Ses fleurs nocturnes nourrissent les chauves-souris qui assurent sa pollinisation.' },
    ],
    uses: [
      { tag: 'Cuisine', title: 'Exhausteur de goût', text: 'Une boulette de soumbala suffit à parfumer une sauce gombo, arachide ou feuilles.' },
      { tag: 'Alimentation', title: 'Farine de pulpe', text: 'La pulpe sucrée est mangée crue ou délayée dans l’eau, notamment par les enfants.' },
      { tag: 'Économie', title: 'Un savoir-faire féminin', text: 'La production et la vente du soumbala sont une activité génératrice de revenus pour les femmes.' },
      { tag: 'Agroforesterie', title: 'Arbre des champs', text: 'Comme le karité, il est conservé dans les parcs cultivés pour son ombre et ses fruits.' },
    ],
    preparations: [
      { method: 'Fermentation', title: 'Fabriquer le soumbala', parts: 'Graines', text: 'Les graines sont longuement bouillies, décortiquées, à nouveau cuites puis laissées fermenter deux à trois jours au chaud, enveloppées dans des feuilles ou des sacs propres. La pâte est ensuite façonnée en boules et séchée.' },
      { method: 'Cuisine', title: 'Sauce aux feuilles au soumbala', parts: 'Soumbala', text: 'Écraser une petite boule de soumbala avec ail et piment, l’ajouter à une sauce de feuilles (oseille, baobab ou amarante) en fin de cuisson et laisser mijoter dix minutes.', culinary: true },
    ],
    research: [
      'La fermentation du néré est surtout conduite par des bactéries du genre Bacillus, qui dégradent les protéines et libèrent les composés aromatiques typiques du condiment.',
      'Les études pharmacologiques portent sur l’écorce et les feuilles (activités antibactériennes, hypoglycémiantes chez l’animal) et restent préliminaires.',
    ],
    compounds: ['Protéines', 'Acides aminés libres', 'Tanins', 'Flavonoïdes', 'Saponines'],
    culture: [
      { title: 'Semis', text: 'Les graines, très dures, germent mieux après scarification ou trempage dans l’eau chaude.' },
      { title: 'Récolte', text: 'Les gousses mûrissent en saison sèche, de mars à mai.' },
      { title: 'Hygiène', text: 'Une fermentation propre, dans des contenants lavés, limite les contaminations.' },
    ],
    precautions: [
      'Le soumbala est un condiment souvent salé : il se consomme en petite quantité, notamment en cas d’hypertension.',
      'Les décoctions d’écorce relèvent de la pharmacopée traditionnelle et ne doivent pas remplacer un traitement médical.',
    ],
    zounmin:
      'Le néré est au cœur du travail ZOUN-MIN sur les plantes alimentaires : conservation des arbres dans les parcelles et documentation des savoir-faire de fermentation, notamment autour de l’afitin béninois.',
    ...pics('nere'),
  },

  /* ------------------------------------------------------------ Tamarinier */
  {
    slug: 'tamarinier',
    name: 'Tamarinier',
    latin: 'Tamarindus indica',
    authority: 'L.',
    family: 'Fabaceae',
    tone: 'terre',
    regions: ['Afrique de l’Ouest', 'Afrique de l’Est'],
    tagline: 'Un arbre d’ombre des places de village, dont la pulpe acidulée désaltère et rafraîchit.',
    vernacular: ['Tamarinier', 'Dakhar (wolof)', 'Tsamiya (haoussa)', 'Tomi (bambara)'],
    intro:
      'Malgré son nom latin, qui signifie « datte de l’Inde », le tamarinier est originaire d’Afrique tropicale. Ses gousses brunes renferment une pulpe acidulée utilisée en boissons, en sauces et dans les remèdes familiaux. L’arbre, majestueux et très longévif, ombrage souvent les places de village.',
    identity: [
      { label: 'Nom scientifique', value: 'Tamarindus indica L.' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbre de 15 à 25 m, très longévif' },
      { label: 'Parties utilisées', value: 'Pulpe des gousses, feuilles, écorce' },
      { label: 'Origine', value: 'Afrique tropicale, cultivé dans toute la zone tropicale' },
      { label: 'Goût', value: 'Acide et sucré' },
    ],
    history: [
      'Diffusé très tôt vers l’Asie par les routes commerciales, le tamarinier y est devenu si familier que les Arabes l’ont nommé tamr hindi, « datte de l’Inde ». En Afrique de l’Ouest, il reste associé aux lieux de rassemblement et de palabre.',
      'Selon une tradition souvent citée, le nom de la ville de Dakar viendrait de dakhar, le nom wolof du tamarinier, qui poussait en abondance sur la presqu’île du Cap-Vert.',
    ],
    milestones: [
      { when: 'Antiquité', text: 'Le tamarin circule d’Afrique vers l’Arabie et l’Inde.' },
      { when: 'Moyen Âge', text: 'Les médecins arabes décrivent la pulpe comme un laxatif doux.' },
      { when: 'Aujourd’hui', text: 'Boisson populaire du Sahel, la pulpe entre dans de nombreuses cuisines du monde.' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en acide tartrique', text: 'La pulpe contient des sucres, de l’acide tartrique, des fibres, du potassium et du magnésium.' },
      { level: 'tradition', title: 'Transit et désaltération', text: 'La pulpe est traditionnellement utilisée comme laxatif doux et comme boisson rafraîchissante.' },
      { level: 'clinique', title: 'Effet laxatif léger', text: 'Quelques études cliniques modestes soutiennent un effet laxatif doux de la pulpe, cohérent avec sa teneur en acides organiques et en fibres.' },
      { level: 'labo', title: 'Pistes antioxydantes', text: 'Les extraits de graines et d’écorce montrent une activité antioxydante en laboratoire.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'Jus de tamarin', text: 'Délayée, filtrée et sucrée, la pulpe donne une boisson acidulée servie fraîche lors des fêtes.' },
      { tag: 'Cuisine', title: 'Acidité des sauces', text: 'Elle relève sauces, marinades et plats de poisson.' },
      { tag: 'Lieu de vie', title: 'L’arbre à palabre', text: 'Son ombre dense accueille réunions, marchés et jeux d’enfants.' },
    ],
    preparations: [
      { method: 'Macération', title: 'Jus de tamarin', parts: 'Pulpe', text: 'Faire tremper la pulpe une heure dans l’eau tiède, la malaxer à la main puis filtrer. Sucrer, parfumer d’un peu de menthe ou de gingembre et servir très frais.', culinary: true },
      { method: 'Cuisine', title: 'Sauce aigre-douce', parts: 'Pulpe filtrée', text: 'Ajouter quelques cuillerées de jus de tamarin épais à une sauce tomate ou à une marinade de poisson.', culinary: true },
    ],
    research: [
      'La pulpe de tamarin est l’une des sources végétales les plus riches en acide tartrique. Ses polysaccharides de graines (xyloglucanes) sont utilisés dans l’industrie alimentaire et pharmaceutique.',
      'Les effets étudiés chez l’être humain restent limités (transit, quelques travaux sur les lipides) ; la plupart des données proviennent du laboratoire.',
    ],
    compounds: ['Acide tartrique', 'Xyloglucanes', 'Polyphénols', 'Potassium', 'Magnésium'],
    culture: [
      { title: 'Croissance', text: 'Lente mais très résistante à la sécheresse ; l’arbre peut vivre plusieurs siècles.' },
      { title: 'Récolte', text: 'Les gousses mûres, brunes et cassantes, sont cueillies en saison sèche.' },
      { title: 'Conservation', text: 'La pulpe décortiquée se garde longtemps à l’abri de l’humidité.' },
    ],
    precautions: [
      'Consommée en grande quantité, la pulpe peut provoquer des troubles digestifs.',
      'Des interactions ont été décrites avec l’aspirine et certains anticoagulants : demandez conseil en cas de traitement.',
      'En cas de diabète, tenez compte de la teneur élevée en sucres des boissons sucrées.',
    ],
    zounmin:
      'Arbre d’ombre et de nourriture, le tamarinier figure dans les espaces de plantes alimentaires de ZOUN-MIN, où il sert de support pédagogique sur les boissons traditionnelles.',
    ...pics('tamarinier'),
  },

  /* ------------------------------------------------------------ Dattier du désert */
  {
    slug: 'dattier-du-desert',
    name: 'Dattier du désert',
    latin: 'Balanites aegyptiaca',
    authority: '(L.) Delile',
    family: 'Zygophyllaceae',
    tone: 'argile',
    regions: ['Afrique de l’Ouest', 'Afrique de l’Est', 'Afrique du Nord'],
    tagline: 'Un arbre épineux du Sahel, nourricier en saison sèche, déjà présent dans les tombes égyptiennes.',
    vernacular: ['Dattier du désert', 'Soump (wolof)', 'Aduwa (haoussa)', 'Hidjlidj (arabe)'],
    intro:
      'Petit arbre épineux d’une grande résistance, le balanites pousse du Sénégal à l’Égypte et jusqu’au Proche-Orient. Ses fruits sucrés, ses amandes oléagineuses et ses jeunes feuilles nourrissent les populations sahéliennes, tandis que sa pulpe riche en saponines servait autrefois de savon.',
    identity: [
      { label: 'Nom scientifique', value: 'Balanites aegyptiaca (L.) Delile' },
      { label: 'Famille', value: 'Zygophyllaceae' },
      { label: 'Port', value: 'Arbre épineux de 6 à 10 m' },
      { label: 'Parties utilisées', value: 'Fruits, amandes (huile), feuilles, écorce' },
      { label: 'Répartition', value: 'Sahel, Afrique de l’Est, Égypte, Proche-Orient' },
      { label: 'Atout', value: 'Très résistant à la sécheresse' },
    ],
    history: [
      'Des fruits de balanites ont été retrouvés dans des tombes égyptiennes de l’époque pharaonique, signe de l’ancienneté de leur consommation. L’arbre est resté une ressource de soudure pour les peuples pasteurs du Sahel.',
      'Sa pulpe moussante servait à laver le linge, et son bois dur à fabriquer manches d’outils et ustensiles. Il est aujourd’hui l’une des espèces plantées dans le cadre de la Grande Muraille verte.',
    ],
    milestones: [
      { when: 'Égypte ancienne', text: 'Fruits déposés dans les tombes comme offrandes alimentaires.' },
      { when: 'Tradition', text: 'Aliment de soudure, savon végétal et plante médicinale des pasteurs.' },
      { when: 'Aujourd’hui', text: 'Espèce de la Grande Muraille verte contre la désertification.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une amande oléagineuse', text: 'L’amande contient environ 40 % d’huile, riche en acides oléique et linoléique, et des protéines.' },
      { level: 'composition', title: 'Riche en saponines', text: 'La pulpe et l’écorce renferment des saponines stéroïdiques, à l’origine de leur pouvoir moussant.' },
      { level: 'labo', title: 'Glycémie : résultats animaux', text: 'Des extraits de fruits réduisent la glycémie chez l’animal ; aucune conclusion n’est possible chez l’être humain.' },
      { level: 'labo', title: 'Contre les escargots vecteurs', text: 'Des extraits se montrent toxiques pour les escargots hôtes de la bilharziose, une piste de lutte étudiée depuis les années 1970.' },
      { level: 'ecologie', title: 'Arbre de la Grande Muraille verte', text: 'Sa sobriété en eau en fait une espèce clé de la restauration des terres sahéliennes.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Fruits de saison sèche', text: 'La pulpe sucrée et légèrement amère est sucée ou mise à tremper pour préparer une boisson.' },
      { tag: 'Cuisine', title: 'Jeunes feuilles et huile', text: 'Les feuilles sont cuisinées en sauce ; l’huile des amandes sert en cuisine et en soins.' },
      { tag: 'Tradition', title: 'Savon végétal', text: 'La pulpe moussante était employée pour la toilette et la lessive.' },
    ],
    preparations: [
      { method: 'Macération', title: 'Boisson de fruits', parts: 'Fruits mûrs', text: 'Les fruits décortiqués sont mis à tremper dans l’eau, malaxés puis filtrés pour obtenir une boisson sucrée naturellement.', culinary: true },
      { method: 'Pression', title: 'Huile d’amandes', parts: 'Amandes', text: 'Les noyaux, très durs, sont cassés pour en extraire les amandes, qui sont grillées puis pressées.' },
    ],
    research: [
      'Les saponines du balanites (dérivés de la diosgénine) font l’objet de travaux pharmacologiques et industriels. Les études sur la glycémie, l’inflammation ou les parasites restent au stade animal ou in vitro.',
      'Les agronomes s’intéressent à l’espèce pour la restauration des terres dégradées et la production d’huile en zone aride.',
    ],
    compounds: ['Saponines stéroïdiques', 'Diosgénine', 'Acide oléique', 'Acide linoléique', 'Flavonoïdes'],
    culture: [
      { title: 'Plantation', text: 'Se multiplie par semis de noyaux après trempage ; tolère sols pauvres et longues sécheresses.' },
      { title: 'Récolte', text: 'Les fruits mûrissent en saison sèche et se conservent plusieurs mois.' },
      { title: 'Protection', text: 'Les jeunes plants doivent être protégés du bétail.' },
    ],
    precautions: [
      'Les saponines sont irritantes pour le tube digestif à forte dose : les préparations d’écorce et de racine ne doivent pas être consommées sans avis.',
      'Évitez tout usage médicinal pendant la grossesse et chez l’enfant, faute de données de sécurité.',
    ],
    zounmin:
      'Arbre des terres sèches, le dattier du désert intéresse ZOUN-MIN pour la restauration des sols et la valorisation alimentaire des fruits et de l’huile.',
    ...pics('dattier-du-desert'),
  },

  /* ------------------------------------------------------------ Caïlcédrat */
  {
    slug: 'cailcedrat',
    name: 'Caïlcédrat',
    latin: 'Khaya senegalensis',
    authority: '(Desr.) A.Juss.',
    family: 'Meliaceae',
    tone: 'mousse',
    regions: ['Afrique de l’Ouest', 'Afrique centrale'],
    tagline: 'L’acajou du Sénégal, arbre d’alignement des grandes avenues, connu pour l’amertume de son écorce.',
    vernacular: ['Caïlcédrat', 'Acajou du Sénégal', 'Jala (bambara)', 'Mahogany (anglais)'],
    intro:
      'Grand arbre au feuillage persistant, le caïlcédrat borde les avenues de Dakar, Bamako ou Ouagadougou. Son écorce, d’une amertume extrême, occupe une place importante dans les pharmacopées sahéliennes, notamment contre les fièvres. Son bois rouge, très recherché, l’a rendu vulnérable.',
    identity: [
      { label: 'Nom scientifique', value: 'Khaya senegalensis (Desr.) A.Juss.' },
      { label: 'Famille', value: 'Meliaceae' },
      { label: 'Port', value: 'Arbre de 15 à 30 m, cime dense' },
      { label: 'Parties utilisées', value: 'Écorce, feuilles, graines (huile)' },
      { label: 'Répartition', value: 'Du Sénégal au Soudan et à l’Ouganda' },
      { label: 'Statut', value: 'Vulnérable (Liste rouge UICN)' },
    ],
    history: [
      'Planté dès l’époque coloniale comme arbre d’ombrage le long des avenues, le caïlcédrat fait partie du paysage urbain sahélien. Son nom viendrait d’une déformation de « cèdre ».',
      'Dans les villages, l’écorce est réputée « la plus amère de la brousse » ; on la vend en lanières sur les marchés pour préparer des décoctions traditionnelles.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Écorce amère employée contre les fièvres et les troubles digestifs.' },
      { when: 'XXᵉ siècle', text: 'Arbre d’alignement des grandes villes sahéliennes.' },
      { when: 'Aujourd’hui', text: 'Classé vulnérable en raison de l’exploitation de son bois.' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en limonoïdes', text: 'L’écorce renferme des limonoïdes, composés amers caractéristiques de la famille des Méliacées.' },
      { level: 'labo', title: 'Activité antiplasmodiale', text: 'Des extraits d’écorce montrent une activité contre le parasite du paludisme in vitro, sans démonstration clinique.' },
      { level: 'labo', title: 'Pistes anti-inflammatoires', text: 'Des effets anti-inflammatoires et antalgiques ont été observés chez l’animal.' },
      { level: 'tradition', title: 'Fièvres et digestion', text: 'Les pharmacopées sahéliennes l’emploient contre les fièvres, les douleurs digestives et certaines affections de la peau.' },
      { level: 'ecologie', title: 'Arbre d’ombrage urbain', text: 'Il rafraîchit les villes sahéliennes et résiste à la sécheresse.' },
    ],
    uses: [
      { tag: 'Ville', title: 'Arbre d’alignement', text: 'Son ombre dense rafraîchit avenues et cours d’école.' },
      { tag: 'Pharmacopée', title: 'Écorce des marchés', text: 'Vendue en lanières, l’écorce est l’un des remèdes amers les plus connus du Sahel.' },
      { tag: 'Artisanat', title: 'Bois précieux', text: 'Son bois rouge est apprécié en menuiserie, ce qui menace les populations sauvages.' },
    ],
    preparations: [
      { method: 'Décoction', title: 'Décoction d’écorce (documentaire)', parts: 'Écorce séchée', text: 'Dans la tradition, des morceaux d’écorce sont bouillis longuement ; la décoction, très amère, est prise par petites quantités. Cette préparation est décrite ici à titre documentaire.' },
    ],
    research: [
      'Les limonoïdes du caïlcédrat (méthylangolensate, khayanolides…) sont étudiés pour leurs activités antiparasitaires, anti-inflammatoires et antiproliférantes, essentiellement en laboratoire.',
      'Des études chez l’animal signalent une toxicité aux doses élevées, notamment hépatique et rénale : l’usage traditionnel ne garantit pas l’innocuité.',
    ],
    compounds: ['Limonoïdes', 'Méthylangolensate', 'Tanins', 'Catéchines', 'Saponines'],
    culture: [
      { title: 'Multiplication', text: 'Semis de graines fraîches ; croissance rapide en pépinière.' },
      { title: 'Récolte durable', text: 'Prélever l’écorce sur des bandes étroites, jamais en anneau, pour ne pas tuer l’arbre.' },
      { title: 'Conservation', text: 'Les plantations limitent la pression sur les arbres sauvages.' },
    ],
    precautions: [
      'Le paludisme est une urgence médicale : en cas de fièvre, consultez sans délai. Aucune décoction ne remplace un test et un traitement adapté.',
      'Des doses élevées se sont montrées toxiques chez l’animal ; évitez tout usage prolongé.',
      'À proscrire pendant la grossesse, l’allaitement et chez l’enfant.',
    ],
    zounmin:
      'ZOUN-MIN s’intéresse au caïlcédrat sous l’angle de la conservation : production de plants en pépinière et sensibilisation à une récolte d’écorce qui épargne l’arbre.',
    ...pics('cailcedrat'),
  },

  /* ------------------------------------------------------------ Guiera */
  {
    slug: 'guiera',
    name: 'Guiera',
    latin: 'Guiera senegalensis',
    authority: 'J.F.Gmel.',
    family: 'Combretaceae',
    tone: 'sauge',
    regions: ['Afrique de l’Ouest'],
    tagline: 'L’arbuste gris-vert des jachères sahéliennes, remède familier contre la toux.',
    vernacular: ['Nguer (wolof)', 'Sabara (haoussa)'],
    intro:
      'Arbuste au feuillage gris-vert, le guiera colonise les champs en repos et les sols sableux du Sahel. Très présent dans la vie quotidienne, il est l’une des plantes les plus citées des pharmacopées sénégalaises, notamment pour les affections respiratoires et digestives.',
    identity: [
      { label: 'Nom scientifique', value: 'Guiera senegalensis J.F.Gmel.' },
      { label: 'Famille', value: 'Combretaceae' },
      { label: 'Port', value: 'Arbuste de 1 à 3 m' },
      { label: 'Parties utilisées', value: 'Feuilles, galles, racines' },
      { label: 'Répartition', value: 'Du Sénégal au Soudan' },
      { label: 'Milieu', value: 'Jachères, sols sableux' },
    ],
    history: [
      'Dans les villages du Sénégal et du Mali, le guiera est partout : en bordure des champs, autour des concessions, dans les jachères. Ses feuilles séchées se vendent au marché et se préparent en infusion pour les enfants comme pour les adultes.',
      'Ses rameaux servent aussi de bois de feu et de fourrage d’appoint, ce qui en fait une plante polyvalente des systèmes agricoles sahéliens.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Infusion contre la toux et remède digestif au Sénégal, au Mali et au Niger.' },
      { when: 'Années 2000', text: 'Des chercheurs montrent qu’il remonte l’eau du sous-sol au profit des cultures voisines.' },
      { when: 'Aujourd’hui', text: 'Conservé dans les champs au titre de la régénération naturelle assistée.' },
    ],
    benefits: [
      { level: 'composition', title: 'Tanins et alcaloïdes', text: 'Les feuilles contiennent des tanins, des flavonoïdes et des alcaloïdes de type harmane.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Des extraits montrent des activités antibactériennes et antiplasmodiales in vitro.' },
      { level: 'tradition', title: 'Toux et digestion', text: 'L’infusion de feuilles est traditionnellement utilisée contre la toux, les rhumes et les troubles digestifs.' },
      { level: 'ecologie', title: 'Un ascenseur à eau', text: 'Ses racines redistribuent la nuit l’eau profonde vers les couches superficielles du sol, au bénéfice des cultures voisines.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Infusion familiale', text: 'Les feuilles séchées sont infusées et partagées en famille en saison froide.' },
      { tag: 'Agriculture', title: 'Compagnon des cultures', text: 'Conservé et taillé dans les champs, il améliore l’humidité et la matière organique du sol.' },
      { tag: 'Quotidien', title: 'Bois et fourrage', text: 'Ses rameaux fournissent du petit bois et un fourrage d’appoint.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Infusion de feuilles (documentaire)', parts: 'Feuilles séchées', text: 'Dans la tradition, une pincée de feuilles est infusée dans l’eau chaude ; la boisson est souvent sucrée. Cette pratique est décrite à titre documentaire.' },
      { method: 'Agronomie', title: 'Taille des arbustes', parts: 'Rameaux', text: 'Les rameaux taillés en début de saison des pluies sont laissés au sol comme paillage.' },
    ],
    research: [
      'Les travaux phytochimiques ont identifié des tanins galliques, des flavonoïdes et des alcaloïdes β-carbolines (harmane, tétrahydroharmine) dans les feuilles et les galles.',
      'Les agronomes ont mis en évidence la « redistribution hydraulique » de ses racines, qui contribue à la résilience des cultures de mil en année sèche.',
    ],
    compounds: ['Tanins galliques', 'Harmane', 'Flavonoïdes', 'Acide gallique'],
    culture: [
      { title: 'Spontané', text: 'Il repousse naturellement dans les jachères ; il suffit de conserver et tailler les souches.' },
      { title: 'Cueillette', text: 'Les feuilles sont récoltées en saison sèche et séchées à l’ombre.' },
    ],
    precautions: [
      'Les feuilles contiennent des alcaloïdes : évitez un usage prolongé ou à forte dose.',
      'Faute de données de sécurité, évitez l’usage chez le jeune enfant, pendant la grossesse et l’allaitement sans avis médical.',
      'Une toux persistante, une fièvre ou une gêne respiratoire nécessitent une consultation.',
    ],
    zounmin:
      'Le guiera illustre le lien entre plantes médicinales et agroécologie que défend ZOUN-MIN : un arbuste à conserver dans les champs autant qu’un savoir à documenter.',
    ...pics('guiera'),
  },

  /* ------------------------------------------------------------ Gommier */
  {
    slug: 'gommier',
    name: 'Gommier',
    latin: 'Senegalia senegal',
    authority: '(L.) Britton',
    family: 'Fabaceae',
    tone: 'lin',
    regions: ['Afrique de l’Ouest', 'Afrique de l’Est'],
    tagline: 'L’acacia du Sahel qui produit la gomme arabique, échangée depuis l’Antiquité.',
    vernacular: ['Gommier', 'Acacia du Sénégal', 'Verek (wolof)', 'Hashab (arabe)'],
    intro:
      'Petit arbre épineux de la ceinture sahélienne, le gommier exsude une résine transparente qui durcit au soleil : la gomme arabique. Échangée depuis l’Égypte ancienne, elle est aujourd’hui un additif alimentaire mondialement utilisé et une fibre étudiée pour ses effets sur le microbiote.',
    identity: [
      { label: 'Nom scientifique', value: 'Senegalia senegal (L.) Britton (syn. Acacia senegal)' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbuste ou petit arbre épineux de 2 à 6 m' },
      { label: 'Parties utilisées', value: 'Gomme (exsudat), écorce, feuilles' },
      { label: 'Production', value: 'Soudan, Tchad, Nigeria, Sénégal' },
      { label: 'Code alimentaire', value: 'E414' },
    ],
    history: [
      'Les Égyptiens de l’Antiquité utilisaient déjà la gomme d’acacia pour lier les pigments, fabriquer l’encre et préparer les momies. Au Moyen Âge, elle arrive en Europe par les ports arabes, d’où son nom de « gomme arabique ».',
      'Aux XVIIᵉ et XVIIIᵉ siècles, la « traite de la gomme » le long du fleuve Sénégal fait l’objet de rivalités entre puissances européennes. Le Soudan est aujourd’hui le premier producteur mondial.',
    ],
    milestones: [
      { when: 'Égypte ancienne', text: 'Liant pour encres, pigments et embaumement.' },
      { when: 'XVIIIᵉ siècle', text: '« Guerres de la gomme » sur le fleuve Sénégal.' },
      { when: 'Aujourd’hui', text: 'Additif E414 et espèce phare de la Grande Muraille verte.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une fibre soluble', text: 'La gomme est composée d’arabinogalactanes, des polysaccharides solubles riches en fibres.' },
      { level: 'clinique', title: 'Effet prébiotique', text: 'De petits essais chez l’être humain suggèrent qu’elle favorise certaines bactéries bénéfiques de l’intestin.' },
      { level: 'officiel', title: 'Additif autorisé', text: 'La gomme arabique est autorisée comme additif alimentaire (E414) et évaluée par les comités d’experts internationaux.' },
      { level: 'tradition', title: 'Adoucissant', text: 'Mâchée ou dissoute dans l’eau, elle est utilisée pour adoucir la gorge et calmer les troubles digestifs.' },
      { level: 'ecologie', title: 'Fixateur d’azote', text: 'Comme d’autres légumineuses, il enrichit le sol et freine l’avancée du désert.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Un additif discret', text: 'Elle stabilise boissons, confiseries et sirops dans le monde entier.' },
      { tag: 'Tradition', title: 'Pour la gorge', text: 'Des morceaux de gomme sont sucés pour apaiser la gorge.' },
      { tag: 'Économie', title: 'Revenu des éleveurs', text: 'La saignée et la collecte de la gomme complètent les revenus en saison sèche.' },
    ],
    preparations: [
      { method: 'Récolte', title: 'La saignée', parts: 'Écorce des branches', text: 'En saison sèche, de fines entailles sont pratiquées sur les branches ; les larmes de gomme sont récoltées quelques semaines plus tard.' },
      { method: 'Cuisine', title: 'Sirop de gomme', parts: 'Gomme en morceaux', text: 'Dissoudre la gomme dans l’eau chaude puis l’ajouter à un sirop de sucre : on obtient un sirop onctueux pour parfumer les boissons.', culinary: true },
    ],
    research: [
      'Les arabinogalactanes de la gomme ne sont pas digérés dans l’intestin grêle et sont fermentés dans le côlon, ce qui explique leur effet prébiotique étudié en clinique.',
      'Les recherches agronomiques portent sur la productivité des peuplements et leur rôle dans la restauration des terres arides.',
    ],
    compounds: ['Arabinogalactanes', 'Glycoprotéines', 'Calcium', 'Magnésium'],
    culture: [
      { title: 'Plantation', text: 'Semis ou plants en pépinière, en zone de 300 à 600 mm de pluie par an.' },
      { title: 'Saignée', text: 'Pratiquée sur des arbres de plus de cinq ans, avec des outils propres.' },
    ],
    precautions: [
      'Prenez les fibres avec suffisamment d’eau et introduisez-les progressivement pour éviter ballonnements et gaz.',
      'Les poussières de gomme peuvent provoquer des allergies respiratoires chez les personnes exposées.',
      'La gomme peut modifier l’absorption de certains médicaments : espacez les prises de deux heures.',
    ],
    zounmin:
      'Le gommier relie ZOUN-MIN aux enjeux de restauration des terres : plantation d’espèces sahéliennes utiles et valorisation de produits naturels de qualité.',
    ...pics('gommier'),
  },

  /* ------------------------------------------------------------ Maniguette */
  {
    slug: 'maniguette',
    name: 'Maniguette',
    latin: 'Aframomum melegueta',
    authority: 'K.Schum.',
    family: 'Zingiberaceae',
    tone: 'kola',
    regions: ['Afrique de l’Ouest'],
    tagline: 'Les « graines de paradis » qui donnèrent leur nom à la Côte du Poivre.',
    vernacular: ['Maniguette', 'Graines de paradis', 'Poivre de Guinée', 'Atare (yoruba)'],
    intro:
      'Proche parente du gingembre, la maniguette produit des capsules rouges renfermant de petites graines brunes au goût poivré et citronné. Épice des cuisines ouest-africaines, elle tient aussi une place importante dans les rituels, offerte avec la kola lors des cérémonies.',
    identity: [
      { label: 'Nom scientifique', value: 'Aframomum melegueta K.Schum.' },
      { label: 'Famille', value: 'Zingiberaceae' },
      { label: 'Port', value: 'Plante herbacée vivace de 1 à 2 m, à rhizome' },
      { label: 'Parties utilisées', value: 'Graines, feuilles, rhizome' },
      { label: 'Répartition', value: 'Forêts côtières, de la Sierra Leone au Cameroun' },
      { label: 'Saveur', value: 'Poivrée, chaude, notes d’agrumes' },
    ],
    history: [
      'Au Moyen Âge, les caravanes transsahariennes puis les navigateurs portugais apportent en Europe ces graines précieuses, vendues comme « graines de paradis ». Le littoral du Liberia actuel fut baptisé « Côte du Poivre » ou « Côte de la Maniguette ».',
      'En pays yoruba et fon, l’atare est mâchée lors des prières et des cérémonies, aux côtés de la kola, pour accompagner les paroles importantes.',
    ],
    milestones: [
      { when: 'XIIIᵉ siècle', text: 'Les graines arrivent en Europe par les routes transsahariennes.' },
      { when: 'XVᵉ siècle', text: 'Les Portugais commercent sur la « Côte de la Maniguette ».' },
      { when: 'Aujourd’hui', text: 'Épice redécouverte par la gastronomie et étudiée pour ses composés piquants.' },
    ],
    benefits: [
      { level: 'composition', title: 'Des composés piquants', text: 'Les graines contiennent du 6-paradol, du 6-gingérol et du 6-shogaol, responsables de leur saveur chaude.' },
      { level: 'clinique', title: 'Dépense énergétique', text: 'Une petite étude chez l’être humain a observé une légère hausse de la dépense énergétique après un extrait de graines ; un résultat à confirmer.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Des extraits montrent une activité antibactérienne et antioxydante en laboratoire.' },
      { level: 'tradition', title: 'Digestion et rituel', text: 'Mâchée, elle est traditionnellement utilisée pour réchauffer et faciliter la digestion.' },
    ],
    uses: [
      { tag: 'Cuisine', title: 'Épice des soupes', text: 'Elle relève soupes poivrées, ragoûts et marinades.' },
      { tag: 'Rituel', title: 'Offrande avec la kola', text: 'Elle accompagne bénédictions, cérémonies de nomination et prières.' },
      { tag: 'Commerce', title: 'Épice d’exportation', text: 'Recherchée par les chefs, elle entre aussi dans certaines bières et liqueurs.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Moulue au dernier moment', parts: 'Graines', text: 'Écraser quelques graines au mortier juste avant de les ajouter en fin de cuisson d’une soupe de poisson ou d’un ragoût : leur parfum est volatil.', culinary: true },
      { method: 'Cuisine', title: 'Mélange d’épices', parts: 'Graines grillées', text: 'Griller légèrement les graines à sec, puis les moudre avec poivre de Sélim et gingembre séché.', culinary: true },
    ],
    research: [
      'Les composés de type paradol et gingérol de la maniguette sont étudiés pour leur action sur le métabolisme énergétique et l’inflammation.',
      'Les études chez l’être humain sont rares et de petite taille ; la plupart des données proviennent du laboratoire.',
    ],
    compounds: ['6-paradol', '6-gingérol', '6-shogaol', 'Humulène', 'Caryophyllène'],
    culture: [
      { title: 'Milieu', text: 'Pousse à mi-ombre en sous-bois humide ou en association avec des cultures pérennes.' },
      { title: 'Récolte', text: 'Les capsules rouges sont récoltées à maturité puis séchées au soleil.' },
    ],
    precautions: [
      'Épice puissante : en grande quantité, elle peut irriter la bouche et l’estomac.',
      'Évitez les doses médicinales et les extraits pendant la grossesse et l’allaitement.',
    ],
    zounmin:
      'Épice forestière à forte valeur culturelle, la maniguette fait partie des espèces aromatiques documentées par ZOUN-MIN, en lien avec les usages rituels béninois.',
    ...pics('maniguette'),
  },

  /* ------------------------------------------------------------ Poivre de Sélim */
  {
    slug: 'poivre-de-selim',
    name: 'Poivre de Sélim',
    latin: 'Xylopia aethiopica',
    authority: '(Dunal) A.Rich.',
    family: 'Annonaceae',
    tone: 'baobab',
    regions: ['Afrique de l’Ouest', 'Afrique centrale'],
    tagline: 'Des gousses noires et parfumées, épice des soupes et des soins traditionnels des jeunes mères.',
    vernacular: ['Poivre de Sélim', 'Kani', 'Djar (wolof)', 'Uda (igbo)', 'Erinje (yoruba)'],
    intro:
      'Grand arbre des forêts humides, le Xylopia aethiopica produit des grappes de gousses fines qui noircissent en séchant. Fumées et écrasées, elles donnent une épice résineuse et musquée, incontournable des soupes poivrées du Nigeria et du Ghana.',
    identity: [
      { label: 'Nom scientifique', value: 'Xylopia aethiopica (Dunal) A.Rich.' },
      { label: 'Famille', value: 'Annonaceae' },
      { label: 'Port', value: 'Arbre de 15 à 30 m, tronc droit' },
      { label: 'Parties utilisées', value: 'Fruits secs, écorce, racines' },
      { label: 'Répartition', value: 'Forêts d’Afrique de l’Ouest et centrale' },
      { label: 'Saveur', value: 'Résineuse, musquée, légèrement amère' },
    ],
    history: [
      'Exporté vers l’Europe dès le Moyen Âge sous le nom de « poivre d’Éthiopie », le kani était alors un substitut du poivre noir. En Afrique de l’Ouest, il est resté une épice du quotidien.',
      'Au Nigeria et au Ghana, il entre dans les soupes servies aux femmes après l’accouchement, une tradition familiale encore vivace.',
    ],
    milestones: [
      { when: 'Moyen Âge', text: 'Vendu en Europe comme « poivre d’Éthiopie ».' },
      { when: 'Tradition', text: 'Épice des soupes post-partum en pays igbo et akan.' },
      { when: 'Aujourd’hui', text: 'Épice d’exportation pour la diaspora et la gastronomie.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une huile essentielle riche', text: 'Les fruits contiennent une huile essentielle à base de β-pinène, sabinène et 1,8-cinéole.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Extraits et huile essentielle montrent des activités antibactériennes et antifongiques in vitro.' },
      { level: 'tradition', title: 'Soins post-partum', text: 'Il est traditionnellement associé aux soins des jeunes mères et aux remèdes contre la toux.' },
    ],
    uses: [
      { tag: 'Cuisine', title: 'Pepper soup', text: 'Il parfume la célèbre soupe poivrée nigériane et les sauces de poisson.' },
      { tag: 'Boisson', title: 'Café touba', text: 'Au Sénégal, sous le nom de djar, il aromatise le café touba.' },
      { tag: 'Tradition', title: 'Fumigations', text: 'Les gousses sont brûlées ou mises à bouillir pour parfumer l’air.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Pepper soup', parts: 'Gousses fumées', text: 'Griller légèrement deux ou trois gousses, retirer les graines amères si on le souhaite, puis les écraser avec des graines de maniguette ; ajouter à un bouillon de poisson ou de viande avec oignon et piment.', culinary: true },
    ],
    research: [
      'Les recherches portent sur la composition de l’huile essentielle, variable selon les régions, et sur ses activités antimicrobiennes.',
      'Des études animales signalent des effets sur l’utérus et la fertilité, qui justifient la prudence pendant la grossesse.',
    ],
    compounds: ['β-pinène', 'Sabinène', '1,8-cinéole', 'Acide xylopique', 'Diterpènes'],
    culture: [
      { title: 'Milieu', text: 'Forêts humides et galeries forestières ; supporte les jachères forestières.' },
      { title: 'Récolte', text: 'Les grappes sont cueillies avant ouverture puis séchées ou fumées.' },
    ],
    precautions: [
      'Évitez les usages médicinaux et les doses importantes pendant la grossesse.',
      'L’huile essentielle est concentrée : elle ne doit pas être ingérée.',
    ],
    zounmin:
      'Le poivre de Sélim est documenté par ZOUN-MIN parmi les épices forestières, pour ses usages culinaires et les savoirs liés aux soins familiaux.',
    ...pics('poivre-de-selim'),
  },

  /* ------------------------------------------------------------ Cola amer */
  {
    slug: 'cola-amer',
    name: 'Cola amer',
    latin: 'Garcinia kola',
    authority: 'Heckel',
    family: 'Clusiaceae',
    tone: 'rooibos',
    regions: ['Afrique de l’Ouest', 'Afrique centrale'],
    tagline: 'La « kola amère » que l’on offre aux hôtes et que l’on mâche lentement.',
    vernacular: ['Cola amer', 'Petit cola', 'Bitter kola', 'Orogbo (yoruba)', 'Aki ilu (igbo)'],
    intro:
      'Arbre des forêts humides, le Garcinia kola produit des graines brunes à la saveur amère et astringente. Sans lien botanique avec la noix de kola, il partage avec elle un rôle social fort : on l’offre aux visiteurs, on le mâche lors des cérémonies et on le vend à chaque coin de rue.',
    identity: [
      { label: 'Nom scientifique', value: 'Garcinia kola Heckel' },
      { label: 'Famille', value: 'Clusiaceae' },
      { label: 'Port', value: 'Arbre de 12 à 25 m' },
      { label: 'Parties utilisées', value: 'Graines, écorce, racines (bâtonnets)' },
      { label: 'Répartition', value: 'Du Sénégal à la RD Congo' },
      { label: 'Statut', value: 'Vulnérable (Liste rouge UICN)' },
    ],
    history: [
      'En pays yoruba, l’orogbo est offert aux hôtes et lors des cérémonies ; il symbolise la longévité. Il est aussi utilisé dans les consultations divinatoires.',
      'Très recherchées, les graines et l’écorce ont fait l’objet d’une récolte intense, qui a raréfié l’arbre dans plusieurs pays.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Graine d’hospitalité et de cérémonie en pays yoruba et igbo.' },
      { when: 'Années 2000', text: 'Essais cliniques nigérians sur l’arthrose du genou.' },
      { when: 'Aujourd’hui', text: 'Espèce vulnérable ; programmes de domestication en cours.' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en biflavonoïdes', text: 'Les graines contiennent un complexe de biflavonoïdes appelé kolaviron, ainsi que des benzophénones.' },
      { level: 'labo', title: 'Protection du foie chez l’animal', text: 'Le kolaviron protège le foie de plusieurs toxiques dans des modèles animaux.' },
      { level: 'clinique', title: 'Arthrose : un essai encourageant', text: 'Un essai clinique nigérian a rapporté une réduction de la douleur du genou ; ce résultat isolé doit être confirmé.' },
      { level: 'tradition', title: 'Gorge et toux', text: 'La graine mâchée est traditionnellement utilisée contre la toux, les maux de gorge et la fatigue.' },
    ],
    uses: [
      { tag: 'Hospitalité', title: 'Offrir l’orogbo', text: 'On le présente aux visiteurs, seul ou avec la noix de kola.' },
      { tag: 'Quotidien', title: 'Mâché lentement', text: 'Vendu à l’unité, il se mâche pour son amertume tonique.' },
      { tag: 'Hygiène', title: 'Bâtonnets à mâcher', text: 'Les racines et rameaux servent de bâtonnets frotte-dents.' },
    ],
    preparations: [
      { method: 'Mastication', title: 'La graine mâchée', parts: 'Graine fraîche ou sèche', text: 'La graine est décortiquée puis mâchée par petits morceaux ; son amertume s’adoucit progressivement.' },
    ],
    research: [
      'Le kolaviron et la garcinia-biflavanone sont étudiés pour leurs effets antioxydants, hépatoprotecteurs et anti-inflammatoires, principalement chez l’animal.',
      'Les essais cliniques restent rares et de petite taille ; des interactions avec le métabolisme des médicaments sont suspectées.',
    ],
    compounds: ['Kolaviron', 'Garcinia-biflavanones', 'Benzophénones', 'Caféine (traces)'],
    culture: [
      { title: 'Domestication', text: 'La germination est lente et irrégulière ; des techniques de bouturage et de greffage sont étudiées.' },
      { title: 'Récolte durable', text: 'Ne jamais écorcer l’arbre en anneau ; privilégier les fruits tombés.' },
    ],
    precautions: [
      'Consommez-le avec modération ; il peut provoquer des troubles digestifs et de l’insomnie chez les personnes sensibles.',
      'En cas de traitement médicamenteux au long cours, demandez conseil : des interactions sont possibles.',
      'Évitez l’usage régulier pendant la grossesse et l’allaitement.',
    ],
    zounmin:
      'Espèce vulnérable très sollicitée, le cola amer fait partie des arbres que ZOUN-MIN souhaite multiplier en pépinière pour soulager les populations sauvages.',
    ...pics('cola-amer'),
  },

  /* ------------------------------------------------------------ Pêcher africain */
  {
    slug: 'pecher-africain',
    name: 'Pêcher africain',
    latin: 'Sarcocephalus latifolius',
    authority: '(Sm.) E.A.Bruce',
    family: 'Rubiaceae',
    tone: 'bissap',
    regions: ['Afrique de l’Ouest', 'Afrique centrale'],
    tagline: 'Un arbuste aux fleurs en boule parfumées et aux fruits rouges comestibles.',
    vernacular: ['Pêcher africain', 'Badi', 'Egbesi (yoruba)', 'Tafashiya (haoussa)', 'Nauclea'],
    intro:
      'Arbuste des savanes, le Sarcocephalus latifolius (anciennement Nauclea latifolia) porte des boules de fleurs blanches très parfumées puis des fruits rouges charnus, sucrés et acidulés. Ses racines et son écorce, amères, sont parmi les remèdes les plus utilisés des pharmacopées ouest-africaines.',
    identity: [
      { label: 'Nom scientifique', value: 'Sarcocephalus latifolius (Sm.) E.A.Bruce (syn. Nauclea latifolia)' },
      { label: 'Famille', value: 'Rubiaceae' },
      { label: 'Port', value: 'Arbuste ou petit arbre de 3 à 10 m' },
      { label: 'Parties utilisées', value: 'Fruits, racines, écorce, feuilles' },
      { label: 'Répartition', value: 'Du Sénégal au Soudan du Sud' },
      { label: 'Fruit', value: 'Charnu, rouge, en forme de boule' },
    ],
    history: [
      'Les enfants de la savane connaissent bien ses fruits rouges, cueillis en saison des pluies. Les adultes, eux, connaissent ses racines amères, vendues en bâtons sur les marchés.',
      'Les tradipraticiens l’emploient contre les fièvres, les douleurs digestives et certaines affections de la peau ; il est l’une des plantes les plus citées dans les enquêtes ethnobotaniques au Nigeria et au Bénin.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Fruits consommés frais, racines employées contre les fièvres.' },
      { when: 'Recherche', text: 'Isolement d’alcaloïdes indoliques comme la strictosamide.' },
    ],
    benefits: [
      { level: 'composition', title: 'Des alcaloïdes indoliques', text: 'Racines et écorce contiennent strictosamide, naucléamides et autres alcaloïdes.' },
      { level: 'labo', title: 'Activité antiplasmodiale', text: 'Des extraits sont actifs contre Plasmodium in vitro et chez l’animal.' },
      { level: 'labo', title: 'Pistes antalgiques', text: 'Des effets antalgiques et anti-inflammatoires ont été observés chez l’animal.' },
      { level: 'tradition', title: 'Fièvres et digestion', text: 'Les pharmacopées l’emploient contre les fièvres, les douleurs abdominales et la constipation.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Fruits de saison', text: 'Les fruits mûrs, rouges et tendres, se mangent crus.' },
      { tag: 'Pharmacopée', title: 'Bâtons de racines', text: 'Vendus au marché pour préparer des décoctions amères.' },
    ],
    preparations: [
      { method: 'Dégustation', title: 'Fruits frais', parts: 'Fruits bien mûrs', text: 'Choisir des fruits rouge vif et souples ; les ouvrir et manger la pulpe, au goût sucré et légèrement acidulé.', culinary: true },
      { method: 'Décoction', title: 'Décoction de racines (documentaire)', parts: 'Racines', text: 'Dans la tradition, les racines sont bouillies longuement ; la boisson amère est prise par petites quantités. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Les recherches portent sur les alcaloïdes indoloquinolizidiniques et leurs activités antiparasitaires, antalgiques et hypoglycémiantes chez l’animal.',
      'Aucune étude clinique rigoureuse n’a encore confirmé ces effets chez l’être humain.',
    ],
    compounds: ['Strictosamide', 'Naucléamides', 'Angustine', 'Saponines'],
    culture: [
      { title: 'Milieu', text: 'Savanes et jachères ; tolère les sols pauvres.' },
      { title: 'Récolte durable', text: 'Prélever des racines latérales sans déraciner l’arbuste.' },
    ],
    precautions: [
      'Le paludisme est une urgence médicale : consultez en cas de fièvre.',
      'Les préparations de racines contiennent des alcaloïdes : évitez-les pendant la grossesse, l’allaitement et chez l’enfant.',
    ],
    zounmin:
      'Le pêcher africain associe usage alimentaire et usage médicinal : ZOUN-MIN le documente pour valoriser ses fruits et informer sur les précautions liées à ses racines.',
    ...pics('pecher-africain'),
  },

  /* ------------------------------------------------------------ Fagara */
  {
    slug: 'fagara',
    name: 'Fagara',
    latin: 'Zanthoxylum zanthoxyloides',
    authority: '(Lam.) Zepern. & Timler',
    family: 'Rutaceae',
    tone: 'argile',
    regions: ['Afrique de l’Ouest'],
    tagline: 'L’arbuste épineux dont les racines font les meilleurs bâtonnets frotte-dents.',
    vernacular: ['Fagara', 'Bâton frotte-dents', 'Orin ata (yoruba)', 'Chewing stick'],
    intro:
      'Arbuste épineux des savanes côtières, le fagara est surtout connu pour ses racines piquantes et aromatiques, mâchées comme bâtonnets frotte-dents. Il est aussi l’une des plantes africaines étudiées très tôt pour la drépanocytose.',
    identity: [
      { label: 'Nom scientifique', value: 'Zanthoxylum zanthoxyloides (Lam.) Zepern. & Timler' },
      { label: 'Famille', value: 'Rutaceae' },
      { label: 'Port', value: 'Arbuste ou petit arbre épineux de 3 à 12 m' },
      { label: 'Parties utilisées', value: 'Racines, écorce, fruits' },
      { label: 'Répartition', value: 'Du Sénégal au Cameroun' },
      { label: 'Saveur', value: 'Piquante, anesthésiante' },
    ],
    history: [
      'Dans les marchés de Lagos, Cotonou ou Accra, les fagots de bâtonnets frotte-dents sont omniprésents. Mâchés le matin, ils nettoient les dents et laissent une sensation fraîche et légèrement engourdissante.',
      'Dans les années 1970, des chercheurs nigérians ont mis en évidence l’activité anti-falciforme des extraits de racines en laboratoire, ouvrant un champ de recherche sur la drépanocytose.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Bâtonnets frotte-dents vendus sur tous les marchés côtiers.' },
      { when: 'Années 1970', text: 'Premiers travaux sur l’activité anti-falciforme au Nigeria.' },
    ],
    benefits: [
      { level: 'composition', title: 'Alcaloïdes et amides piquants', text: 'Les racines contiennent des alcaloïdes benzophénanthridiniques et des amides responsables de la sensation d’engourdissement.' },
      { level: 'labo', title: 'Activité antibactérienne buccale', text: 'Des extraits inhibent des bactéries de la plaque dentaire in vitro.' },
      { level: 'labo', title: 'Drépanocytose : une piste ancienne', text: 'Des acides phénoliques extraits des racines limitent la falciformation des globules rouges en laboratoire.' },
      { level: 'tradition', title: 'Hygiène bucco-dentaire', text: 'Le bâtonnet mâché est utilisé quotidiennement pour l’hygiène dentaire.' },
    ],
    uses: [
      { tag: 'Hygiène', title: 'Bâtonnet frotte-dents', text: 'L’extrémité mâchée forme une brosse naturelle.' },
      { tag: 'Cuisine', title: 'Épice', text: 'Les fruits, au goût de poivre du Sichuan, parfument certains plats.' },
    ],
    preparations: [
      { method: 'Usage', title: 'Le bâtonnet du matin', parts: 'Racine ou tige fraîche', text: 'Mâcher l’extrémité jusqu’à obtenir des fibres souples, frotter les dents puis couper la partie usée chaque jour.' },
    ],
    research: [
      'Les travaux sur la drépanocytose ont identifié des acides divanilloylquiniques actifs sur les globules rouges en laboratoire ; aucune efficacité clinique n’est démontrée.',
      'Plusieurs études comparent les bâtonnets frotte-dents à la brosse à dents pour la réduction de la plaque.',
    ],
    compounds: ['Chélérythrine', 'Fagaronine', 'Acides divanilloylquiniques', 'Amides'],
    culture: [
      { title: 'Surexploitation', text: 'La récolte des racines tue souvent l’arbuste ; la culture et l’usage des tiges sont à encourager.' },
      { title: 'Multiplication', text: 'Semis et drageons ; croissance lente.' },
    ],
    precautions: [
      'Le bâtonnet ne remplace ni le dentifrice fluoré ni le suivi dentaire.',
      'La drépanocytose est une maladie grave qui nécessite un suivi médical spécialisé.',
      'Les préparations à ingérer sont à éviter pendant la grossesse et chez l’enfant.',
    ],
    zounmin:
      'Le fagara est documenté par ZOUN-MIN pour ses usages quotidiens et pour sensibiliser à une récolte qui préserve la plante.',
    ...pics('fagara'),
  },

  /* ------------------------------------------------------------ Prunier noir */
  {
    slug: 'prunier-noir',
    name: 'Prunier noir',
    latin: 'Vitex doniana',
    authority: 'Sweet',
    family: 'Lamiaceae',
    tone: 'indigo',
    regions: ['Afrique de l’Ouest', 'Afrique centrale', 'Afrique de l’Est'],
    tagline: 'Un arbre des savanes aux petites prunes noires, dont les jeunes feuilles se cuisinent.',
    vernacular: ['Prunier noir', 'Prunier des savanes', 'Dinya (haoussa)', 'Oori-nla (yoruba)', 'Graine bouchon (La Réunion)'],
    intro:
      'Arbre à cime arrondie des savanes humides, le prunier noir porte des feuilles composées en main et de petits fruits noirs à la pulpe farineuse et sucrée. Ses fruits sont une friandise de saison, ses jeunes feuilles un légume, et son écorce entre dans les remèdes familiaux.',
    identity: [
      { label: 'Nom scientifique', value: 'Vitex doniana Sweet' },
      { label: 'Famille', value: 'Lamiaceae' },
      { label: 'Port', value: 'Arbre de 8 à 18 m, cime arrondie' },
      { label: 'Parties utilisées', value: 'Fruits, jeunes feuilles, écorce' },
      { label: 'Répartition', value: 'Du Sénégal au Kenya et à l’Angola' },
      { label: 'Fruit', value: 'Drupe noire de 2 à 3 cm' },
    ],
    history: [
      'Au Nigeria, au Bénin ou au Ghana, les enfants guettent la maturité des prunes noires en fin de saison sèche. Les fruits sont aussi transformés en confiture ou en boisson.',
      'À La Réunion, où l’arbre a été introduit, ses noyaux sont appelés « graines bouchons ». Dans de nombreuses régions, les jeunes feuilles sont cuisinées comme légume-feuille.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Fruits de saison, feuilles cuisinées et écorce médicinale.' },
      { when: 'Aujourd’hui', text: 'Étudié comme fruit sauvage d’intérêt nutritionnel.' },
    ],
    benefits: [
      { level: 'composition', title: 'Un fruit nourrissant', text: 'La pulpe apporte des sucres, des fibres, du potassium et des vitamines du groupe B.' },
      { level: 'labo', title: 'Activité antidiarrhéique', text: 'Des extraits d’écorce et de feuilles réduisent la diarrhée chez l’animal.' },
      { level: 'tradition', title: 'Troubles digestifs', text: 'L’écorce et les feuilles sont traditionnellement employées contre la diarrhée et la dysenterie.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Prunes de saison', text: 'Mangées fraîches ou transformées en confiture.' },
      { tag: 'Cuisine', title: 'Légume-feuille', text: 'Les jeunes feuilles se cuisinent en sauce.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Confiture de prunes noires', parts: 'Fruits mûrs', text: 'Cuire les fruits dénoyautés avec un peu d’eau et de sucre jusqu’à obtenir une pâte épaisse, à conserver au frais.', culinary: true },
    ],
    research: [
      'Les fruits sont étudiés pour leur valeur nutritionnelle ; l’écorce contient des ecdystéroïdes et des flavonoïdes.',
      'Les effets antidiarrhéiques et antioxydants restent démontrés uniquement chez l’animal.',
    ],
    compounds: ['20-hydroxyecdysone', 'Flavonoïdes', 'Iridoïdes', 'Tanins'],
    culture: [
      { title: 'Multiplication', text: 'Semis de noyaux, dont la germination est lente ; drageons possibles.' },
      { title: 'Récolte', text: 'Les fruits tombent noirs et mûrs en fin de saison sèche.' },
    ],
    precautions: [
      'Les fruits se consomment comme aliment ; les décoctions d’écorce ne doivent pas être utilisées pendant la grossesse ni chez l’enfant sans avis.',
      'Une diarrhée persistante ou accompagnée de fièvre nécessite une consultation, surtout chez l’enfant.',
    ],
    zounmin:
      'Fruitier sauvage et légume-feuille, le prunier noir fait partie des espèces alimentaires que ZOUN-MIN souhaite conserver dans ses parcelles.',
    ...pics('prunier-noir'),
  },

  /* ------------------------------------------------------------ Détar */
  {
    slug: 'detar',
    name: 'Détar',
    latin: 'Detarium microcarpum',
    authority: 'Guill. & Perr.',
    family: 'Fabaceae',
    tone: 'lichen',
    regions: ['Afrique de l’Ouest', 'Afrique centrale'],
    tagline: 'Un petit arbre des savanes aux fruits farineux, et dont les graines épaississent les soupes.',
    vernacular: ['Détar', 'Petit détar', 'Taura (haoussa)', 'Ofor (igbo)'],
    intro:
      'Petit arbre résistant au feu, le détar produit des fruits ronds à la coque mince, dont la pulpe farineuse, acidulée et sucrée, se mange en saison sèche. Au Nigeria, ses graines moulues épaississent les soupes. Écorce et racines figurent dans les pharmacopées sahéliennes.',
    identity: [
      { label: 'Nom scientifique', value: 'Detarium microcarpum Guill. & Perr.' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbre de 5 à 10 m, tolérant aux feux de brousse' },
      { label: 'Parties utilisées', value: 'Fruits, graines, écorce, racines' },
      { label: 'Répartition', value: 'Savanes soudaniennes, du Sénégal au Soudan' },
      { label: 'Fruit', value: 'Rond, pulpe farineuse riche en vitamine C' },
    ],
    history: [
      'Dans les savanes du Mali, du Burkina Faso et du Nigeria, les fruits du détar sont ramassés en saison sèche et vendus sur les marchés. Leur pulpe se suce ou se délaye dans l’eau.',
      'En pays igbo, les graines d’ofor sont moulues pour donner une poudre qui épaissit les soupes, à la manière de l’egusi.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Fruit de cueillette et épaississant des soupes.' },
      { when: 'Années 1990', text: 'Des études sur l’effet de la farine de graines sur la glycémie.' },
    ],
    benefits: [
      { level: 'composition', title: 'Pulpe riche en vitamine C', text: 'La pulpe farineuse contient des sucres, des fibres et de la vitamine C.' },
      { level: 'clinique', title: 'Glycémie après le repas', text: 'De petites études chez l’être humain suggèrent que la farine de graines, riche en polysaccharides, atténue la hausse de la glycémie après le repas.' },
      { level: 'tradition', title: 'Écorce et racines', text: 'Elles sont traditionnellement utilisées contre la diarrhée et les douleurs.' },
      { level: 'ecologie', title: 'Résistant au feu', text: 'Il repart après les feux de brousse et stabilise les sols des savanes.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Fruits de saison sèche', text: 'Leur pulpe se suce ou se délaye pour une boisson.' },
      { tag: 'Cuisine', title: 'Épaississant', text: 'La poudre de graines lie les soupes nigérianes.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Soupe épaissie à l’ofor', parts: 'Graines grillées et moulues', text: 'Délayer la poudre de graines dans un peu de bouillon, puis l’incorporer à une soupe de légumes-feuilles en remuant jusqu’à épaississement.', culinary: true },
    ],
    research: [
      'Les graines contiennent des polysaccharides (xyloglucanes) qui ralentissent l’absorption des sucres.',
      'Les études sur l’écorce (antimicrobienne, antioxydante) restent au stade du laboratoire.',
    ],
    compounds: ['Xyloglucanes', 'Vitamine C', 'Tanins', 'Diterpènes'],
    culture: [
      { title: 'Régénération', text: 'Repousse par drageons après les feux ; peu exigeant.' },
      { title: 'Récolte', text: 'Fruits ramassés au sol en saison sèche.' },
    ],
    precautions: [
      'Ne pas confondre avec certaines formes amères de Detarium senegalense, dont les fruits peuvent être toxiques.',
      'Les préparations d’écorce et de racines sont à éviter pendant la grossesse.',
      'En cas de diabète, l’alimentation ne remplace pas le traitement prescrit.',
    ],
    zounmin:
      'Fruitier des savanes résistant au feu, le détar intéresse ZOUN-MIN pour la diversité alimentaire et la restauration des terres.',
    ...pics('detar'),
  },

  /* ------------------------------------------------------------ Annone du Sénégal */
  {
    slug: 'annone',
    name: 'Annone du Sénégal',
    latin: 'Annona senegalensis',
    authority: 'Pers.',
    family: 'Annonaceae',
    tone: 'moringa',
    regions: ['Afrique de l’Ouest', 'Afrique centrale', 'Afrique de l’Est', 'Afrique australe'],
    tagline: 'La pomme cannelle sauvage des savanes, au fruit parfumé et aux feuilles très utilisées.',
    vernacular: ['Annone du Sénégal', 'Pomme cannelle sauvage', 'Sunsun (bambara)', 'Gwandar daji (haoussa)'],
    intro:
      'Petit arbre des savanes, l’annone du Sénégal produit des fruits verts puis orangés à la pulpe blanche, sucrée et parfumée. Ses feuilles, son écorce et ses racines entrent dans de nombreux remèdes traditionnels, mais la plante renferme aussi des composés dont la toxicité impose la prudence.',
    identity: [
      { label: 'Nom scientifique', value: 'Annona senegalensis Pers.' },
      { label: 'Famille', value: 'Annonaceae' },
      { label: 'Port', value: 'Arbuste ou petit arbre de 2 à 6 m' },
      { label: 'Parties utilisées', value: 'Fruits, feuilles, écorce, racines' },
      { label: 'Répartition', value: 'Savanes de toute l’Afrique tropicale' },
      { label: 'Fruit', value: 'Charnu, parfumé, orangé à maturité' },
    ],
    history: [
      'Dans les savanes, ses fruits sont une friandise de début de saison des pluies. Les feuilles, parfumées, sont employées en infusion ou en bain dans de nombreuses familles.',
      'Les enquêtes ethnobotaniques la citent parmi les plantes les plus utilisées, contre la diarrhée, les plaies ou les morsures, souvent en association avec d’autres plantes.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Fruits de saison et remède polyvalent des savanes.' },
      { when: 'Recherche', text: 'Identification d’acétogénines, composés actifs mais potentiellement neurotoxiques.' },
    ],
    benefits: [
      { level: 'composition', title: 'Acétogénines et alcaloïdes', text: 'Feuilles, graines et racines contiennent des acétogénines et des alcaloïdes.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Des extraits montrent des activités antibactériennes et antiparasitaires in vitro.' },
      { level: 'tradition', title: 'Remède polyvalent', text: 'Les feuilles et racines sont traditionnellement utilisées contre la diarrhée, les plaies et les morsures.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Fruits parfumés', text: 'La pulpe blanche se mange crue à maturité.' },
      { tag: 'Pharmacopée', title: 'Feuilles', text: 'Utilisées en infusion ou en bain dans la tradition.' },
    ],
    preparations: [
      { method: 'Dégustation', title: 'Fruit frais', parts: 'Fruit mûr', text: 'Ouvrir le fruit orangé et souple, manger la pulpe en écartant soigneusement les graines.', culinary: true },
    ],
    research: [
      'Les acétogénines des Annonacées sont étudiées pour leurs effets antiparasitaires et antiprolifératifs, mais certaines, comme l’annonacine, sont neurotoxiques.',
      'Une consommation régulière de plantes de cette famille a été associée à des syndromes parkinsoniens atypiques aux Antilles.',
    ],
    compounds: ['Acétogénines', 'Annonacine', 'Alcaloïdes', 'Kauranes (diterpènes)'],
    culture: [
      { title: 'Milieu', text: 'Savanes et jachères ; repousse après les feux.' },
    ],
    precautions: [
      'Ne consommez pas les graines, qui sont toxiques.',
      'Évitez l’usage régulier et prolongé des feuilles, de l’écorce et des racines en raison du risque neurotoxique.',
      'À proscrire pendant la grossesse, l’allaitement et chez l’enfant.',
    ],
    zounmin:
      'L’annone du Sénégal est documentée par ZOUN-MIN pour ses fruits et pour informer sur les limites de ses usages médicinaux.',
    ...pics('annone'),
  },
];
