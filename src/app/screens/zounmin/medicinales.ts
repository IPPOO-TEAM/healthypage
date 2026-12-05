import type { Credit, ThemeKey } from './ui';

/* ==========================================================================
   ZOUN-MIN — Médecines douces africaines : plantes traditionnelles
   Règles éditoriales
   • Chaque « atout » porte un niveau de preuve explicite (tradition,
     composition, laboratoire, clinique, reconnaissance officielle, écologie).
   • Les préparations médicinales sont décrites à titre documentaire ; seules
     les préparations culinaires sont détaillées comme des recettes.
   • Chaque image représente réellement l’espèce ; aucune image n’est répétée
     sur une même page ni d’une fiche à l’autre. Crédits Commons affichés.
   ========================================================================== */

export type Pic = { src: string; alt: string; caption: string; credit?: Credit; pos?: string };

export type Level = 'tradition' | 'composition' | 'labo' | 'clinique' | 'officiel' | 'ecologie';
export const LEVELS: Record<Level, { label: string; desc: string; dot: string }> = {
  tradition: { label: 'Usage traditionnel', desc: 'Pratique transmise par les communautés et décrite par la littérature ethnobotanique.', dot: 'bg-[#c9a227]' },
  composition: { label: 'Composition analysée', desc: 'Teneurs en nutriments ou en composés mesurées en laboratoire.', dot: 'bg-[#6f8f3a]' },
  labo: { label: 'Études en laboratoire', desc: 'Résultats in vitro ou sur modèles animaux, non transposables directement à l’être humain.', dot: 'bg-[#3f7f8c]' },
  clinique: { label: 'Essais cliniques', desc: 'Études menées chez l’être humain ; leur qualité et leurs conclusions peuvent varier.', dot: 'bg-[#7a4fa0]' },
  officiel: { label: 'Reconnaissance officielle', desc: 'Monographie, autorisation ou statut délivré par une autorité publique.', dot: 'bg-[#2f4f9a]' },
  ecologie: { label: 'Rôle écologique', desc: 'Contribution de la plante aux écosystèmes et à la biodiversité.', dot: 'bg-[#2f7d5b]' },
};

export type Region = 'Afrique de l’Ouest' | 'Afrique centrale' | 'Afrique de l’Est' | 'Afrique australe';
export const REGIONS: Region[] = ['Afrique de l’Ouest', 'Afrique centrale', 'Afrique de l’Est', 'Afrique australe'];

export type MedPlant = {
  slug: string;
  name: string;
  latin: string;
  authority: string;
  family: string;
  tone: ThemeKey;
  regions: Region[];
  tagline: string;
  vernacular: string[];
  intro: string;
  identity: { label: string; value: string }[];
  history: string[];
  milestones: { when: string; text: string }[];
  quote?: { text: string; author: string };
  benefits: { level: Level; title: string; text: string }[];
  uses: { tag: string; title: string; text: string }[];
  preparations: { method: string; title: string; parts: string; text: string; culinary?: boolean }[];
  research: string[];
  compounds: string[];
  culture: { title: string; text: string }[];
  precautions: string[];
  zounmin: string;
  hero: Pic;
  gallery: Pic[];
};

/* ---------- Sources d’images ---------- */
const un = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const C = 'https://thumb.wikimedia.org/wikipedia/commons/thumb';
const U = 'https://upload.wikimedia.org/wikipedia/commons';
const F = 'https://commons.wikimedia.org/wiki/File:';
/** Vignette Commons (h = chemin de hachage « a/ab », f = nom de fichier encodé). */
export const th = (h: string, f: string, w: 1280 | 1920 = 1920) => `${C}/${h}/${f}/${w}px-${f}`;
const og = (h: string, f: string) => `${U}/${h}/${f}`;
export const cc = (author: string, license: string, file: string): Credit => ({ author, license, url: `${F}${file}`, source: 'Wikimedia Commons' });
const us = (author: string): Credit => ({ author, license: 'Licence Unsplash', source: 'Unsplash' });

/* ---------------------------------------------------------------------------
   LES PLANTES
   --------------------------------------------------------------------------- */

export const MED_PLANTS: MedPlant[] = [
  /* ------------------------------------------------------------------ 01 */
  {
    slug: 'kinkeliba',
    name: 'Kinkéliba',
    latin: 'Combretum micranthum',
    authority: 'G.Don',
    family: 'Combretaceae',
    tone: 'eucalyptus',
    regions: ['Afrique de l’Ouest'],
    tagline: 'Le « thé de brousse » des matins ouest-africains, cueilli dans les savanes et les jachères.',
    vernacular: ['Kinkéliba', '« Thé de brousse »'],
    intro:
      'Arbuste des savanes soudano-sahéliennes, le kinkéliba est surtout connu pour ses feuilles, que l’on fait bouillir au petit matin dans de nombreux foyers d’Afrique de l’Ouest. Vendu en bottes sur les marchés, il occupe une place importante dans les habitudes alimentaires et dans les pharmacopées traditionnelles, ce qui en fait un sujet d’étude privilégié.',
    identity: [
      { label: 'Nom scientifique', value: 'Combretum micranthum G.Don' },
      { label: 'Famille', value: 'Combretaceae' },
      { label: 'Port', value: 'Arbuste sarmenteux de 2 à 5 m' },
      { label: 'Parties utilisées', value: 'Feuilles, jeunes rameaux' },
      { label: 'Répartition', value: 'Du Sénégal au Nigeria et au Tchad' },
      { label: 'Milieu', value: 'Savanes, jachères, sols latéritiques' },
      { label: 'Caféine', value: 'Aucune' },
    ],
    history: [
      'Dans les savanes d’Afrique de l’Ouest, le kinkéliba accompagne le lever du jour depuis des générations. Les feuilles, cueillies en brousse et séchées en bottes, sont bouillies au petit matin pour préparer une boisson chaude que l’on partage en famille, souvent sucrée, parfois parfumée à la menthe.',
      'Surnommé « thé de brousse », il occupe une place à part dans la culture culinaire du Sénégal, du Mali, du Burkina Faso ou du Bénin. On le trouve aujourd’hui sur les marchés des grandes villes et jusque dans la diaspora, où il reste un symbole de la table familiale.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Boisson du matin dans les foyers du Sahel et des savanes soudaniennes.' },
      { when: 'Marchés', text: 'Des bottes de rameaux séchés se vendent de Dakar à Cotonou, source de revenus pour les cueilleuses.' },
      { when: 'Aujourd’hui', text: 'Des équipes de recherche étudient sa composition ; des essais de domestication réduisent la pression sur les populations sauvages.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une boisson sans caféine', text: 'Contrairement au thé ou au café, l’infusion de kinkéliba ne contient pas de caféine, ce qui explique sa place au petit-déjeuner comme en soirée.' },
      { level: 'composition', title: 'Riche en polyphénols', text: 'Les feuilles renferment des flavonoïdes comme la vitexine et l’orientine, ainsi que des tanins.' },
      { level: 'labo', title: 'Activité antioxydante', text: 'Des travaux in vitro mettent en évidence un pouvoir antioxydant notable des extraits de feuilles.' },
      { level: 'labo', title: 'Glycémie : des pistes à confirmer', text: 'Des études sur modèles animaux explorent son influence sur la glycémie. Ces résultats préliminaires ne permettent pas de conclure chez l’être humain.' },
      { level: 'tradition', title: 'Boisson digestive', text: 'Les pharmacopées ouest-africaines rapportent son emploi pour accompagner la digestion et les petits maux du quotidien.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'La boisson du matin', text: 'Servi chaud et sucré, il accompagne le petit-déjeuner familial, avec du pain ou une bouillie de mil.' },
      { tag: 'Hospitalité', title: 'Accueillir ses hôtes', text: 'Offrir une tasse de kinkéliba fait partie des gestes d’accueil dans de nombreuses familles.' },
      { tag: 'Bien-être', title: 'Après les repas copieux', text: 'Il est traditionnellement consommé après les repas pour son effet jugé digestif.' },
      { tag: 'Économie', title: 'Revenus de cueillette', text: 'La cueillette et la vente des bottes procurent un revenu saisonnier, souvent aux femmes.' },
    ],
    preparations: [
      { method: 'Décoction', title: 'Le kinkéliba du matin', parts: 'Feuilles et jeunes rameaux séchés', text: 'Une poignée de feuilles est portée à frémissement dans une casserole d’eau pendant quelques minutes, jusqu’à obtenir une couleur ambrée. La boisson est filtrée, sucrée selon les goûts, parfois parfumée de feuilles de menthe.', culinary: true },
      { method: 'Infusion', title: 'La version douce', parts: 'Feuilles séchées émiettées', text: 'Les feuilles sont simplement infusées dans une eau frémissante pendant cinq à dix minutes, pour une boisson plus légère.', culinary: true },
      { method: 'Séchage', title: 'Préparer les bottes', parts: 'Rameaux feuillés', text: 'Les rameaux, coupés sans arracher la souche, sont liés en bottes et séchés à l’ombre, dans un lieu aéré, avant d’être vendus ou stockés.' },
    ],
    research: [
      'Les feuilles de kinkéliba contiennent des polyphénols, notamment des flavonoïdes C-glycosylés comme la vitexine et l’orientine, ainsi que des tanins et des composés azotés en cours de caractérisation.',
      'Des travaux menés surtout in vitro et sur modèles animaux étudient leurs propriétés antioxydantes et leur influence sur la glycémie. Des études cliniques rigoureuses restent nécessaires avant toute conclusion chez l’être humain.',
    ],
    compounds: ['Vitexine', 'Orientine', 'Polyphénols', 'Tanins', 'Composés azotés'],
    culture: [
      { title: 'Cueillette', text: 'Les rameaux feuillés sont coupés à la main sans arracher la souche, ce qui permet à l’arbuste de repartir.' },
      { title: 'Saison', text: 'La récolte se fait principalement en saison sèche, lorsque les feuilles sont bien développées.' },
      { title: 'Séchage', text: 'Les bottes sèchent à l’ombre ; les feuilles doivent rester brun-vert et sans moisissure.' },
      { title: 'Domestication', text: 'Des essais de plantation visent à réduire la pression de cueillette sur les populations sauvages.' },
    ],
    precautions: [
      'L’infusion se consomme avec modération, comme une boisson du quotidien ; elle ne remplace en aucun cas un traitement.',
      'En cas de traitement contre le diabète, demandez l’avis d’un professionnel de santé, en raison des effets sur la glycémie actuellement étudiés.',
      'Faute de données suffisantes, évitez un usage régulier sans avis médical pendant la grossesse et l’allaitement.',
    ],
    zounmin:
      'Le kinkéliba fait l’objet d’un travail de documentation ethnobotanique : identification des populations, recueil des savoirs des cueilleuses et des tradipraticiens, et étude des conditions d’une récolte durable.',
    hero: { src: th('5/5a', 'KINKELIBA_EN_FLEUR_-_2.jpg'), alt: 'Rameaux de kinkéliba en fleur au Bénin', caption: 'Kinkéliba en fleur, Bénin', credit: cc('Fawaz.tairou', 'CC BY-SA 4.0', 'KINKELIBA_EN_FLEUR_-_2.jpg') },
    gallery: [
      { src: th('8/81', 'KINKELIBA_EN_FLEUR_-_1.jpg', 1280), alt: 'Jeune pied de kinkéliba fleuri devant une maison', caption: 'Jeune pied fleuri près d’une habitation, Bénin', credit: cc('Fawaz.tairou', 'CC BY-SA 4.0', 'KINKELIBA_EN_FLEUR_-_1.jpg'), pos: 'object-[50%_80%]' },
      { src: og('6/68', 'Kinkeliba_bundles_Combretum_micranthum.jpg'), alt: 'Bottes de rameaux de kinkéliba séchés', caption: 'Bottes séchées telles qu’on les trouve au marché', credit: cc('T.K. Naliaka', 'CC BY-SA 4.0', 'Kinkeliba_bundles_Combretum_micranthum.jpg') },
      { src: th('9/96', 'Gousses_de_graines_de_kinkeliba_sur_tapis_au_B%C3%A9nin.jpg', 1280), alt: 'Fruits secs de kinkéliba étalés sur une natte', caption: 'Fruits ailés mis à sécher sur une natte, Bénin', credit: cc('Adoscam', 'CC BY-SA 4.0', 'Gousses_de_graines_de_kinkeliba_sur_tapis_au_B%C3%A9nin.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 02 */
  {
    slug: 'feuille-amere',
    name: 'Feuille amère',
    latin: 'Vernonia amygdalina',
    authority: 'Delile',
    family: 'Asteraceae',
    tone: 'mousse',
    regions: ['Afrique de l’Ouest', 'Afrique centrale', 'Afrique de l’Est'],
    tagline: 'La plus amère des feuilles africaines, entre marmite familiale et pharmacopée.',
    vernacular: ['Bitter leaf (anglais)', 'Ndolé (Cameroun)', 'Onugbu (igbo)', 'Ewuro (yoruba)', 'Shiwaka (haoussa)', 'Syn. Gymnanthemum amygdalinum'],
    intro:
      'Arbuste à croissance rapide, la feuille amère est cultivée dans les cours et les jardins de toute l’Afrique tropicale. Ses feuilles, d’une amertume prononcée, sont consommées comme légume après lavage, entrent dans des plats emblématiques comme le ndolé camerounais, et occupent une place importante dans les pharmacopées traditionnelles.',
    identity: [
      { label: 'Nom scientifique', value: 'Vernonia amygdalina Delile' },
      { label: 'Synonyme', value: 'Gymnanthemum amygdalinum (Delile) Sch.Bip.' },
      { label: 'Famille', value: 'Asteraceae' },
      { label: 'Port', value: 'Arbuste de 2 à 5 m' },
      { label: 'Parties utilisées', value: 'Feuilles, jeunes tiges' },
      { label: 'Répartition', value: 'Afrique tropicale, de la Guinée à l’Éthiopie' },
      { label: 'Multiplication', value: 'Bouturage de tiges' },
    ],
    history: [
      'Présente à l’état spontané dans une grande partie de l’Afrique tropicale, la feuille amère a été adoptée très tôt dans les jardins de case. Sa culture est simple : une tige plantée en début de saison des pluies suffit à donner un arbuste productif pendant des années.',
      'Au Cameroun, ses feuilles donnent leur nom au ndolé, plat emblématique originaire de la région de Douala : longuement lavées, elles sont cuisinées avec des arachides, de la viande, du poisson ou des crevettes. Au Nigeria, la soupe de feuilles amères — ofe onugbu — est un classique de la cuisine igbo.',
      'La plante a aussi intrigué les primatologues : à la fin des années 1980, des chercheurs ont observé dans les monts Mahale, en Tanzanie, des chimpanzés malades mâcher la moelle amère de ses jeunes tiges. Ces observations ont contribué à la naissance de la zoopharmacognosie, l’étude de l’automédication chez les animaux.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Légume-feuille et plante de la pharmacopée familiale dans toute l’Afrique tropicale.' },
      { when: 'Fin des années 1980', text: 'Dans les monts Mahale (Tanzanie), des chimpanzés malades sont observés mâchant ses tiges.' },
      { when: 'Aujourd’hui', text: 'Le ndolé est un plat national au Cameroun ; la plante fait l’objet de nombreux travaux de recherche.' },
    ],
    benefits: [
      { level: 'composition', title: 'Un légume-feuille nutritif', text: 'Les feuilles apportent des protéines, des fibres et des minéraux, ce qui en fait un légume apprécié des cuisines africaines.' },
      { level: 'tradition', title: 'Pilier des pharmacopées', text: 'Elle est traditionnellement employée pour accompagner la digestion et lors des épisodes de fièvre, selon les savoirs familiaux.' },
      { level: 'labo', title: 'Activité antiplasmodiale', text: 'Des extraits ont montré en laboratoire une activité contre le parasite du paludisme. Ces travaux ne remplacent en aucun cas un traitement antipaludique validé.' },
      { level: 'labo', title: 'Glycémie : des pistes à confirmer', text: 'Des études sur modèles animaux explorent son influence sur la glycémie, sans conclusion établie chez l’être humain.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Ndolé et soupes', text: 'Lavées et pressées pour en réduire l’amertume, les feuilles sont la base du ndolé camerounais et de la soupe ofe onugbu au Nigeria.' },
      { tag: 'Hygiène', title: 'Bâtonnets frotte-dents', text: 'Les jeunes tiges sont mâchées et utilisées comme bâtonnets pour l’hygiène bucco-dentaire dans plusieurs régions.' },
      { tag: 'Pharmacopée', title: 'La plante de la cour', text: 'Plantée près de la maison, elle fait partie des plantes que l’on cueille au quotidien selon les savoirs transmis par les aînés.' },
      { tag: 'Brasserie', title: 'Une amertume recherchée', text: 'Ses feuilles ont été étudiées comme substitut du houblon pour apporter de l’amertume à certaines bières.' },
    ],
    preparations: [
      { method: 'Lavage', title: 'Désamériser les feuilles', parts: 'Feuilles fraîches', text: 'Les feuilles sont froissées et lavées à plusieurs eaux, en les pressant fortement entre les mains, jusqu’à obtenir l’amertume souhaitée. C’est l’étape clé du ndolé.', culinary: true },
      { method: 'Cuisson', title: 'Le ndolé', parts: 'Feuilles lavées, arachides, viande ou crevettes', text: 'Les feuilles désamérisées sont mijotées avec une pâte d’arachides, des oignons et de la viande, du poisson ou des crevettes, puis servies avec du plantain ou du bâton de manioc.', culinary: true },
      { method: 'Jus de feuilles', title: 'Préparation traditionnelle', parts: 'Feuilles fraîches broyées', text: 'Dans la tradition, les feuilles sont broyées avec un peu d’eau et le jus est filtré. Cette préparation, très amère, est décrite à titre documentaire et ne doit pas être utilisée pour se soigner sans avis médical.' },
    ],
    research: [
      'La feuille amère doit son goût à des lactones sesquiterpéniques (vernolide, vernodaline) et à des glucosides stéroïdiens (vernoniosides). Elle contient aussi des flavonoïdes et des composés phénoliques.',
      'Ses extraits font l’objet de nombreux travaux in vitro et sur modèles animaux : activités antiplasmodiale, antimicrobienne et antioxydante, effets sur la glycémie. Les données chez l’être humain restent limitées et ne permettent pas de recommander un usage thérapeutique.',
    ],
    compounds: ['Vernolide', 'Vernodaline', 'Vernoniosides', 'Flavonoïdes', 'Protéines', 'Fibres'],
    culture: [
      { title: 'Bouturage', text: 'Des tiges de 20 à 30 cm sont plantées en début de saison des pluies ; la reprise est rapide.' },
      { title: 'Entretien', text: 'Peu exigeante, elle apprécie un sol riche en matière organique et un arrosage en saison sèche.' },
      { title: 'Récolte', text: 'Les jeunes feuilles sont cueillies régulièrement ; une taille fréquente maintient l’arbuste à hauteur d’homme.' },
      { title: 'Conservation', text: 'Lavées, les feuilles se congèlent ou se sèchent à l’ombre pour un usage hors saison.' },
    ],
    precautions: [
      'Elle ne remplace en aucun cas un traitement contre le paludisme : en cas de fièvre, consultez rapidement un professionnel de santé.',
      'Les préparations concentrées sont déconseillées pendant la grossesse et l’allaitement, faute de données suffisantes.',
      'En cas de traitement contre le diabète, demandez un avis médical avant une consommation régulière de jus ou d’extraits.',
      'Une consommation excessive de préparations crues peut irriter l’estomac.',
    ],
    zounmin:
      'La feuille amère est cultivée dans les jardins pédagogiques ZOUN-MIN. Les travaux portent sur la documentation des recettes, les variétés locales et le dialogue entre savoirs culinaires, pharmacopée familiale et recherche.',
    hero: { src: th('0/08', 'Vernonia_amygdalina_01.jpg'), alt: 'Rameaux de feuille amère portant des capitules de fleurs blanches', caption: 'Feuille amère en fleur', credit: cc('Forestowlet', 'CC0', 'Vernonia_amygdalina_01.jpg') },
    gallery: [
      { src: th('3/3d', 'Vernoni_%28Vernonia_amygdalina%29_01.jpg', 1280), alt: 'Pied de feuille amère aux grandes feuilles vertes', caption: 'Pied de feuille amère cultivé près d’une habitation', credit: cc('Severin Tanguy Yikirega Bayala', 'CC BY-SA 4.0', 'Vernoni_(Vernonia_amygdalina)_01.jpg') },
      { src: th('d/d4', 'Vernonia_amygdalina_06.jpg', 1280), alt: 'Capitules de petites fleurs blanches et brunes', caption: 'Capitules floraux', credit: cc('Forestowlet', 'CC0', 'Vernonia_amygdalina_06.jpg') },
      { src: th('a/ad', 'Bitter_Leaf_Soup_%28Vernonia_amygdalina%29.jpg', 1280), alt: 'Bol de soupe verte aux feuilles amères garnie d’arachides', caption: 'Soupe de feuilles amères', credit: cc('Aseedtolife', 'CC BY-SA 4.0', 'Bitter_Leaf_Soup_(Vernonia_amygdalina).jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 03 */
  {
    slug: 'basilic-africain',
    name: 'Basilic africain',
    latin: 'Ocimum gratissimum',
    authority: 'L.',
    family: 'Lamiaceae',
    tone: 'sauge',
    regions: ['Afrique de l’Ouest', 'Afrique centrale', 'Afrique de l’Est'],
    tagline: 'L’herbe parfumée des soupes poivrées, aux notes de clou de girofle.',
    vernacular: ['Scent leaf (anglais, Nigeria)', 'Efirin (yoruba)', 'Nchanwu (igbo)', 'Daidoya (haoussa)', 'Basilic de Ceylan'],
    intro:
      'Grand basilic vivace au parfum puissant, le basilic africain pousse dans les jardins de case de toute l’Afrique tropicale. Ses feuilles relèvent les soupes poivrées et les sauces, se préparent en infusion et occupent une place de choix dans les pharmacopées familiales. Son huile essentielle, riche en eugénol ou en thymol selon les variétés, est largement étudiée.',
    identity: [
      { label: 'Nom scientifique', value: 'Ocimum gratissimum L.' },
      { label: 'Famille', value: 'Lamiaceae' },
      { label: 'Port', value: 'Sous-arbrisseau vivace de 1 à 2 m, base ligneuse' },
      { label: 'Parties utilisées', value: 'Feuilles, sommités fleuries' },
      { label: 'Répartition', value: 'Afrique tropicale, Madagascar, Asie du Sud' },
      { label: 'Parfum', value: 'Clou de girofle, thym ou citron selon les chémotypes' },
      { label: 'Multiplication', value: 'Semis ou bouturage' },
    ],
    history: [
      'Le basilic africain fait partie des plantes que l’on trouve presque toujours près des maisons, en Afrique de l’Ouest comme en Afrique centrale. On le cueille au moment de cuisiner, on le froisse pour parfumer une pièce, on en offre des boutures aux voisins : c’est une plante de la vie quotidienne.',
      'Au Nigeria, il est indissociable de la pepper soup, soupe épicée servie lors des fêtes et des périodes de convalescence. Dans de nombreux pays, ses feuilles entrent aussi dans les préparations familiales transmises par les aînés.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Aromate des soupes et des sauces, cultivé dans les jardins de case.' },
      { when: 'Pharmacopées', text: 'Recensé dans de nombreux inventaires ethnobotaniques d’Afrique de l’Ouest et centrale.' },
      { when: 'Aujourd’hui', text: 'Son huile essentielle est étudiée comme conservateur naturel et agent antimicrobien.' },
    ],
    benefits: [
      { level: 'tradition', title: 'Un aromate incontournable', text: 'Ses feuilles fraîches parfument soupes, sauces, ragoûts et plats de poisson.' },
      { level: 'composition', title: 'Une huile essentielle riche', text: 'Selon les chémotypes, l’huile essentielle est dominée par l’eugénol, le thymol ou le géraniol.' },
      { level: 'labo', title: 'Activité antimicrobienne', text: 'L’huile essentielle et les extraits montrent en laboratoire une activité contre plusieurs bactéries et champignons, d’où les recherches sur la conservation des aliments.' },
      { level: 'tradition', title: 'Plante de bien-être familial', text: 'Ses feuilles sont traditionnellement infusées lors des refroidissements et pour accompagner la digestion.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Pepper soup et sauces', text: 'Ajoutées en fin de cuisson, les feuilles apportent leur parfum épicé aux soupes et aux sauces.' },
      { tag: 'Maison', title: 'Parfum et répulsif', text: 'Froissées ou plantées autour des habitations, ses feuilles parfument l’air et sont réputées éloigner certains insectes.' },
      { tag: 'Bien-être', title: 'Infusion du soir', text: 'Infusées, les feuilles donnent une boisson aromatique consommée dans de nombreuses familles.' },
      { tag: 'Jardin', title: 'Plante mellifère', text: 'Facile à cultiver, il structure le jardin de case et attire les insectes pollinisateurs.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'En fin de cuisson', parts: 'Feuilles fraîches', text: 'Les feuilles sont lavées, grossièrement ciselées et ajoutées dans les dernières minutes de cuisson pour préserver leur parfum.', culinary: true },
      { method: 'Infusion', title: 'Infusion de feuilles', parts: 'Feuilles fraîches ou séchées', text: 'Quelques feuilles infusent cinq minutes dans une eau frémissante, pour une boisson aromatique d’usage familial.', culinary: true },
      { method: 'Séchage', title: 'Conserver les feuilles', parts: 'Rameaux feuillés', text: 'Les rameaux sont séchés à l’ombre puis effeuillés ; les feuilles se gardent en bocal, à l’abri de la lumière.' },
    ],
    research: [
      'Le basilic africain se distingue par la diversité de ses chémotypes : selon les populations, son huile essentielle est dominée par l’eugénol, au parfum de clou de girofle, par le thymol ou par le géraniol.',
      'De nombreuses études in vitro décrivent les activités antimicrobiennes et antioxydantes de ses extraits et de son huile essentielle, ouvrant des pistes pour la conservation des aliments. Les données cliniques restent très limitées.',
    ],
    compounds: ['Eugénol', 'Thymol', 'Géraniol', '1,8-cinéole', 'Acide rosmarinique', 'Flavonoïdes'],
    culture: [
      { title: 'Semis', text: 'Semis en pépinière ou en place au début des pluies ; la levée est rapide au chaud.' },
      { title: 'Bouturage', text: 'Les tiges non fleuries s’enracinent facilement dans un sol humide.' },
      { title: 'Récolte', text: 'Pincer régulièrement les sommités favorise la ramification et retarde la floraison.' },
      { title: 'Entretien', text: 'Plein soleil ou mi-ombre, arrosage modéré ; recéper après quelques années.' },
    ],
    precautions: [
      'L’huile essentielle, riche en eugénol ou en thymol, ne doit jamais être ingérée pure et peut irriter la peau et les muqueuses.',
      'Évitez les préparations concentrées pendant la grossesse, l’allaitement et chez le jeune enfant.',
      'L’usage culinaire des feuilles ne présente pas de risque particulier aux quantités habituelles.',
    ],
    zounmin:
      'Le basilic africain est cultivé dans les forêts aromatiques et les jardins pédagogiques ZOUN-MIN, où les chémotypes locaux sont collectés, identifiés et comparés.',
    hero: { src: th('1/15', 'Ocimum_gratissimum_%2821913853081%29.jpg'), alt: 'Rameaux fleuris de basilic africain', caption: 'Basilic africain en fleurs', credit: cc('Rison Thumboor', 'CC BY 2.0', 'Ocimum_gratissimum_(21913853081).jpg') },
    gallery: [
      { src: th('0/0b', 'Manjericao_Ocimum_gratissimum.JPG', 1280), alt: 'Épi floral blanc de basilic africain', caption: 'Épi de petites fleurs blanches', credit: { author: 'Onjacktallcuca', license: 'Domaine public', url: `${F}Manjericao_Ocimum_gratissimum.JPG`, source: 'Wikimedia Commons' } },
      { src: th('7/72', 'Ocimum_gratissimum_%E0%B4%95%E0%B4%BE%E0%B4%9F%E0%B5%8D%E0%B4%9F%E0%B5%81%E0%B4%A4%E0%B5%81%E0%B4%B3%E0%B4%B8%E0%B4%BF%E0%B4%AF%E0%B4%BF%E0%B4%B2%E0%B4%95%E0%B4%B3%E0%B5%8D%E2%80%8D.JPG', 1280), alt: 'Feuilles dentées et parfumées du basilic africain', caption: 'Feuilles dentées et très parfumées', credit: cc('Pradeepkannamkulath', 'CC BY-SA 4.0', 'Ocimum_gratissimum_%E0%B4%95%E0%B4%BE%E0%B4%9F%E0%B5%8D%E0%B4%9F%E0%B5%81%E0%B4%A4%E0%B5%81%E0%B4%B3%E0%B4%B8%E0%B4%BF%E0%B4%AF%E0%B4%BF%E0%B4%B2%E0%B4%95%E0%B4%B3%E0%B5%8D%E2%80%8D.JPG') },
      { src: th('b/b7', 'Ocimum_gratissimum_AJTJ.jpg', 1280), alt: 'Peuplement dense de basilic africain', caption: 'Peuplement en pleine floraison', credit: cc('A. J. T. Johnsingh', 'CC BY-SA 4.0', 'Ocimum_gratissimum_AJTJ.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 04 */
  {
    slug: 'moringa',
    name: 'Moringa',
    latin: 'Moringa oleifera',
    authority: 'Lam.',
    family: 'Moringaceae',
    tone: 'moringa',
    regions: ['Afrique de l’Ouest', 'Afrique de l’Est'],
    tagline: 'L’« arbre de vie » aux feuilles nourricières, adopté dans toute l’Afrique tropicale.',
    vernacular: ['Nébéday (wolof, Sénégal)', '« Arbre de vie »', 'Drumstick tree (anglais)'],
    intro:
      'Petit arbre à croissance rapide, le moringa s’est imposé dans les jardins de case, les haies et les programmes nutritionnels d’Afrique. Ses feuilles, ses fleurs et ses jeunes gousses entrent dans de nombreuses préparations culinaires, et la recherche s’intéresse de près à leur composition nutritionnelle.',
    identity: [
      { label: 'Nom scientifique', value: 'Moringa oleifera Lam.' },
      { label: 'Famille', value: 'Moringaceae' },
      { label: 'Port', value: 'Petit arbre caducifolié de 5 à 10 m' },
      { label: 'Parties utilisées', value: 'Feuilles, fleurs, jeunes gousses, graines' },
      { label: 'Origine', value: 'Contreforts de l’Himalaya (nord de l’Inde)' },
      { label: 'En Afrique', value: 'Cultivé et naturalisé dans toute la zone tropicale' },
      { label: 'Milieu', value: 'Climats chauds, sols drainants ; tolère la sécheresse' },
    ],
    history: [
      'Originaire des contreforts de l’Himalaya, le moringa a probablement gagné l’Afrique de l’Est par les échanges de l’océan Indien, avant de se répandre dans toute la zone tropicale. Il s’est parfaitement intégré aux paysages africains : haies vives, jardins de case, bordures de champs.',
      'À la fin des années 1990, des programmes de nutrition menés au Sénégal ont popularisé la poudre de feuilles dans l’alimentation des enfants et des mères allaitantes. Depuis, l’arbre est planté et valorisé dans de nombreux pays du continent, au point d’être surnommé « l’arbre de vie ».',
    ],
    milestones: [
      { when: 'Origine', text: 'Contreforts de l’Himalaya, dans le nord de l’Inde.' },
      { when: 'Plusieurs siècles', text: 'Diffusion probable vers l’Afrique de l’Est par les routes commerciales de l’océan Indien.' },
      { when: 'Fin des années 1990', text: 'Des programmes nutritionnels au Sénégal popularisent la poudre de feuilles.' },
      { when: 'Aujourd’hui', text: 'Planté dans toute l’Afrique tropicale, de la haie familiale à la parcelle de production.' },
    ],
    benefits: [
      { level: 'composition', title: 'Des feuilles riches en nutriments', text: 'Les analyses relèvent des teneurs notables en protéines, en provitamine A, en vitamine C, en calcium, en potassium et en fer, variables selon le terroir et le séchage.' },
      { level: 'tradition', title: 'Enrichir les repas familiaux', text: 'La poudre de feuilles est ajoutée aux bouillies et aux sauces pour enrichir les repas, notamment dans les programmes nutritionnels.' },
      { level: 'labo', title: 'Clarifier une eau trouble', text: 'Les protéines des graines agissent comme coagulant naturel et font floculer les particules d’une eau trouble ; ce procédé ne remplace pas une désinfection.' },
      { level: 'labo', title: 'Antioxydants étudiés', text: 'Ses polyphénols, comme la quercétine et le kaempférol, et ses glucosinolates font l’objet de nombreuses études expérimentales.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Légume-feuille', text: 'Les feuilles fraîches sont cuisinées comme des épinards dans les sauces ; séchées et réduites en poudre, elles enrichissent les bouillies.' },
      { tag: 'Alimentation', title: 'Fleurs et gousses', text: 'Les fleurs et les jeunes gousses tendres sont consommées comme légumes dans plusieurs régions.' },
      { tag: 'Cosmétique', title: 'Huile de ben', text: 'Les graines fournissent une huile fluide utilisée de longue date en cosmétique.' },
      { tag: 'Agriculture', title: 'Haies et fourrage', text: 'Planté en haie vive ou en bordure de parcelle, il fournit aussi un fourrage apprécié du bétail.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Sauce aux feuilles', parts: 'Folioles fraîches', text: 'Les folioles, détachées des tiges, sont ajoutées en fin de cuisson aux sauces d’arachide ou de tomate, comme un épinard.', culinary: true },
      { method: 'Poudre', title: 'Poudre de feuilles', parts: 'Feuilles séchées à l’ombre', text: 'Les feuilles séchées à l’ombre sont pilées puis tamisées. La poudre s’ajoute en petite quantité aux bouillies et aux plats, après cuisson, pour préserver ses vitamines.', culinary: true },
      { method: 'Infusion', title: 'Infusion de feuilles', parts: 'Feuilles séchées', text: 'Les feuilles séchées infusent quelques minutes dans une eau frémissante, pour une boisson au goût herbacé.', culinary: true },
    ],
    research: [
      'Les feuilles de moringa sont parmi les mieux documentées sur le plan nutritionnel : protéines, vitamines A et C, calcium, potassium et fer y sont présents en quantités notables, avec de fortes variations selon la variété, le sol, la saison et le mode de séchage.',
      'Les chercheurs étudient aussi ses polyphénols et ses glucosinolates, ainsi que les protéines des graines utilisées comme coagulant naturel. Les effets sur la santé humaine font l’objet d’études dont les résultats restent à confirmer.',
    ],
    compounds: ['Protéines', 'Provitamine A', 'Vitamine C', 'Calcium', 'Fer', 'Quercétine', 'Glucosinolates'],
    culture: [
      { title: 'Semis ou bouture', text: 'Semis direct en début de saison des pluies, ou bouturage de branches aoûtées.' },
      { title: 'Entretien', text: 'Un recépage régulier maintient l’arbre à hauteur de cueillette et stimule la production de feuilles.' },
      { title: 'Récolte', text: 'Premières coupes de feuilles quelques mois après la plantation ; cueillir des rameaux entiers facilite le séchage.' },
      { title: 'Séchage', text: 'À l’ombre, dans un lieu ventilé ; la poudre se conserve au sec, à l’abri de la lumière.' },
    ],
    precautions: [
      'Les racines et l’écorce ne doivent pas être consommées : elles contiennent des composés potentiellement toxiques, et leur usage est à proscrire pendant la grossesse.',
      'En cas de traitement médical en cours (diabète, hypertension, troubles thyroïdiens…), demandez l’avis d’un professionnel de santé avant une consommation régulière de compléments.',
      'La qualité des poudres dépend de l’hygiène de récolte et de séchage : privilégiez des filières contrôlées.',
    ],
    zounmin:
      'Espèce phare du programme agroforestier associé à AAGRO, le moringa est planté dans les parcelles botaniques et les pépinières ZOUN-MIN, et sert de support pédagogique pour la nutrition et la transformation des feuilles.',
    hero: { src: th('2/2a', 'Moringa_oleifera_Lam._%2833904744548%29.jpg', 1920), alt: 'Rameaux de moringa aux folioles éclairées à contre-jour', caption: 'Feuillage léger du moringa', credit: cc('Dinesh Valke', 'CC BY-SA 2.0', 'Moringa_oleifera_Lam._%2833904744548%29.jpg') },
    gallery: [
      { src: th('7/75', 'Moringa_oleifera_Lam._%2851955315485%29.jpg', 1280), alt: 'Feuillage dense de moringa aux feuilles composées', caption: 'Feuilles composées aux petites folioles', credit: cc('Dinesh Valke', 'CC BY-SA 2.0', 'Moringa_oleifera_Lam._%2851955315485%29.jpg') },
      { src: th('8/81', 'Moringa_oleifera_drumstick_pods.JPG', 1280), alt: 'Gousses de moringa étalées sur des tissus', caption: 'Les longues gousses, ou « drumsticks »', credit: cc('Erector', 'CC BY-SA 4.0', 'Moringa_oleifera_drumstick_pods.JPG') },
      { src: th('4/40', 'Moringa_Oleifera_flower_ready_for_cooking.jpg', 1280), alt: 'Fleurs de moringa dans un plat, prêtes à être cuisinées', caption: 'Fleurs préparées pour la cuisine', credit: cc('Vijayanrajapuram', 'CC BY-SA 4.0', 'Moringa_Oleifera_flower_ready_for_cooking.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 05 */
  {
    slug: 'bissap',
    name: 'Bissap',
    latin: 'Hibiscus sabdariffa',
    authority: 'L.',
    family: 'Malvaceae',
    tone: 'bissap',
    regions: ['Afrique de l’Ouest', 'Afrique centrale', 'Afrique de l’Est'],
    tagline: 'Des calices rouge rubis pour la boisson des fêtes et des jours chauds.',
    vernacular: ['Bissap (Sénégal, Mali)', 'Zobo (Nigeria)', 'Foléré (Cameroun)', 'Wonjo (Gambie)', 'Oseille de Guinée', 'Karkadé (Égypte, Soudan)'],
    intro:
      'Cultivé dans toute l’Afrique tropicale, le bissap est une plante herbacée dont les calices charnus, d’un rouge profond, donnent l’une des boissons les plus populaires du continent. Ses feuilles acidulées sont aussi cuisinées, et la composition de ses calices fait l’objet de nombreux travaux, jusqu’aux essais cliniques.',
    identity: [
      { label: 'Nom scientifique', value: 'Hibiscus sabdariffa L.' },
      { label: 'Famille', value: 'Malvaceae' },
      { label: 'Port', value: 'Plante annuelle buissonnante de 1 à 2,5 m' },
      { label: 'Parties utilisées', value: 'Calices, feuilles, graines' },
      { label: 'Origine', value: 'Probablement africaine' },
      { label: 'Cycle', value: 'Floraison déclenchée par le raccourcissement des jours' },
      { label: 'Récolte', value: 'Quelques semaines après la floraison' },
    ],
    history: [
      'Probablement domestiqué en Afrique, le bissap est cultivé depuis des siècles dans le Sahel et les savanes. Ses calices rouges, séchés puis infusés, donnent une boisson qui accompagne les fêtes, les cérémonies et l’accueil des invités.',
      'La plante a voyagé avec les hommes : elle a gagné l’Égypte et le Soudan, où l’on boit le karkadé, puis les Amériques et les Caraïbes, où la boisson « sorrel » accompagne les fêtes de fin d’année. Au Sénégal, le jus de bissap est une boisson emblématique ; au Nigeria, le zobo se vend à chaque coin de rue.',
    ],
    milestones: [
      { when: 'Origine', text: 'Probablement domestiqué en Afrique, cultivé dans le Sahel et les savanes.' },
      { when: 'Diaspora', text: 'La plante gagne les Amériques et les Caraïbes, où naît la boisson festive « sorrel ».' },
      { when: 'Aujourd’hui', text: 'Boisson emblématique au Sénégal, zobo au Nigeria, karkadé en Égypte et au Soudan.' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en anthocyanes', text: 'Les calices doivent leur couleur rubis à des anthocyanes, principalement la delphinidine- et la cyanidine-3-sambubioside.' },
      { level: 'clinique', title: 'Tension artérielle : des essais', text: 'Plusieurs essais ont étudié l’effet de boissons à base de calices sur la tension artérielle ; les résultats, encourageants mais hétérogènes, appellent des études complémentaires.' },
      { level: 'composition', title: 'Vitamine C et acides organiques', text: 'Les calices apportent de la vitamine C et des acides organiques, responsables de leur goût acidulé.' },
      { level: 'tradition', title: 'La boisson de l’hospitalité', text: 'Servi frais lors des cérémonies, il est la boisson d’accueil par excellence.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Boissons', text: 'Les calices macérés à froid ou infusés à chaud donnent une boisson rouge, souvent parfumée à la menthe ou au gingembre.' },
      { tag: 'Alimentation', title: 'Confitures et sirops', text: 'Riches en pectines, les calices se prêtent aux confitures, gelées et sirops.' },
      { tag: 'Alimentation', title: 'Feuilles en cuisine', text: 'Les feuilles acidulées sont cuisinées dans des sauces et des plats de riz dans plusieurs pays du Sahel.' },
      { tag: 'Fêtes', title: 'Cérémonies et accueil', text: 'Le bissap accompagne les fêtes familiales, les baptêmes et l’accueil des invités.' },
    ],
    preparations: [
      { method: 'Macération', title: 'Jus de bissap à froid', parts: 'Calices séchés, eau potable, sucre, menthe', text: 'Les calices sont rincés puis laissés à macérer plusieurs heures dans une eau froide et potable. Le jus est filtré, sucré, parfumé à la menthe, à la fleur d’oranger ou au gingembre, puis servi bien frais.', culinary: true },
      { method: 'Infusion', title: 'Bissap chaud', parts: 'Calices séchés', text: 'Les calices infusent une dizaine de minutes dans une eau frémissante, pour une boisson chaude et acidulée.', culinary: true },
      { method: 'Cuisson', title: 'Confiture de calices', parts: 'Calices frais, sucre', text: 'Séparés de leur capsule, les calices frais sont cuits avec du sucre ; riches en pectines, ils prennent naturellement en gelée.', culinary: true },
    ],
    research: [
      'Les calices de bissap sont riches en anthocyanes — principalement la delphinidine-3-sambubioside et la cyanidine-3-sambubioside — ainsi qu’en acides organiques et en vitamine C.',
      'Des essais cliniques ont examiné l’effet de boissons à base de calices sur la tension artérielle. Les résultats sont encourageants mais hétérogènes, et appellent des études complémentaires avant toute conclusion.',
    ],
    compounds: ['Anthocyanes', 'Acide hibiscique', 'Acide citrique', 'Vitamine C', 'Polyphénols', 'Pectines'],
    culture: [
      { title: 'Semis', text: 'Semis en poquets en début de saison des pluies, en plein soleil.' },
      { title: 'Floraison', text: 'Plante de jours courts, le bissap fleurit lorsque les jours raccourcissent.' },
      { title: 'Récolte', text: 'Les calices sont cueillis à la main lorsqu’ils sont charnus et bien colorés.' },
      { title: 'Séchage', text: 'Séparés de la capsule, ils sèchent à l’abri de la poussière, puis se conservent au sec.' },
    ],
    precautions: [
      'En raison de ses effets étudiés sur la tension artérielle, demandez un avis médical en cas de traitement antihypertenseur ou d’autre traitement au long cours.',
      'Par prudence, évitez les préparations concentrées pendant la grossesse.',
      'Préparez les boissons avec une eau potable, conservez-les au frais et limitez le sucre ajouté.',
    ],
    zounmin:
      'Le bissap est cultivé dans les espaces de plantes alimentaires ZOUN-MIN : conservation des variétés locales, techniques de séchage et valorisation des calices en boissons.',
    hero: { src: un('1790229883494-65e85d09d279', 1800), alt: 'Rameau de bissap chargé de calices rouges', caption: 'Calices de bissap arrivés à maturité', credit: us('Amy Vo') },
    gallery: [
      { src: th('1/17', 'Hibiscus_Sabdariffa_calyxes.jpg', 1280), alt: 'Gros plan sur un calice charnu de bissap', caption: 'Le calice charnu, partie récoltée', credit: cc('Earl Benton', 'CC BY-SA 4.0', 'Hibiscus_Sabdariffa_calyxes.jpg') },
      { src: th('4/49', 'Hibiscus_sabdariffa_L_de_djissa_aliou_%28senegal%29.jpg', 1280), alt: 'Champ de bissap chargé de calices rouges au Sénégal', caption: 'Champ de bissap, Sénégal', credit: cc('Amadou250599Ba', 'CC BY-SA 4.0', 'Hibiscus_sabdariffa_L_de_djissa_aliou_%28senegal%29.jpg') },
      { src: th('2/2e', 'Hibiscus_sabdariffa_L._%C2%BF_var._ruber_A._Howard_%26_G._Howard_%3F_%2850527773242%29.jpg', 1280), alt: 'Fleur pâle à cœur pourpre et calices rouges de bissap sur la plante', caption: 'Fleur éphémère et calices', credit: cc('Dinesh Valke', 'CC BY-SA 2.0', 'Hibiscus_sabdariffa_L._%C2%BF_var._ruber_A._Howard_%26_G._Howard_%3F_%2850527773242%29.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 06 */
  {
    slug: 'baobab',
    name: 'Baobab',
    latin: 'Adansonia digitata',
    authority: 'L.',
    family: 'Malvaceae',
    tone: 'baobab',
    regions: ['Afrique de l’Ouest', 'Afrique de l’Est', 'Afrique australe'],
    tagline: 'Arbre-monument des savanes, garde-manger, lieu de parole et pharmacie des villages.',
    vernacular: ['« Pain de singe » (le fruit)', 'Bouye (Sénégal)', 'Kuka (haoussa, les feuilles)', 'Lalo (poudre de feuilles)'],
    intro:
      'Avec son tronc massif et sa silhouette reconnaissable entre toutes, le baobab structure les paysages des savanes africaines. Son fruit, ses feuilles, ses graines et son écorce nourrissent, soignent et équipent les communautés depuis des générations, tandis que l’arbre lui-même occupe une place centrale dans la vie sociale et symbolique des villages.',
    identity: [
      { label: 'Nom scientifique', value: 'Adansonia digitata L.' },
      { label: 'Famille', value: 'Malvaceae (Bombacoideae)' },
      { label: 'Port', value: 'Grand arbre caducifolié au tronc renflé' },
      { label: 'Parties utilisées', value: 'Pulpe du fruit, feuilles, graines, écorce' },
      { label: 'Répartition', value: 'Savanes sèches d’Afrique subsaharienne' },
      { label: 'Longévité', value: 'Plusieurs siècles, parfois plus de mille ans' },
      { label: 'Pollinisation', value: 'Principalement par les chauves-souris' },
    ],
    history: [
      'Arbre à palabres, le baobab est au cœur de la vie des villages : on se réunit à son ombre pour discuter et régler les affaires communes, on y transmet les récits, et certains individus sont considérés comme sacrés. Son fruit, ses feuilles et son écorce sont utilisés depuis des générations en cuisine comme dans les préparations traditionnelles.',
      'Au XVIIIᵉ siècle, le naturaliste français Michel Adanson, qui séjourne au Sénégal, le décrit avec précision ; le genre Adansonia porte aujourd’hui son nom. Plus récemment, des datations au radiocarbone ont confirmé que certains baobabs africains vivent plus de mille ans.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Arbre à palabres, garde-manger et repère du paysage des savanes.' },
      { when: 'XVIIIᵉ siècle', text: 'Michel Adanson décrit l’arbre au Sénégal ; le genre Adansonia lui est dédié.' },
      { when: '2008', text: 'La pulpe du fruit est autorisée comme nouvel aliment dans l’Union européenne.' },
      { when: '2018', text: 'Des datations au radiocarbone révèlent l’âge de baobabs plus que millénaires.' },
    ],
    benefits: [
      { level: 'composition', title: 'Vitamine C et fibres', text: 'La pulpe sèche du fruit apporte de la vitamine C, des fibres solubles (pectines) et des minéraux comme le calcium et le potassium.' },
      { level: 'officiel', title: 'Nouvel aliment autorisé', text: 'Depuis 2008, la pulpe de baobab est autorisée comme nouvel aliment dans l’Union européenne.' },
      { level: 'composition', title: 'Feuilles riches en calcium', text: 'Les feuilles, consommées fraîches ou en poudre, sont une source appréciée de calcium et de protéines.' },
      { level: 'tradition', title: 'Pulpe et troubles digestifs', text: 'La pulpe est traditionnellement consommée pour apaiser certains troubles digestifs, notamment les diarrhées.' },
    ],
    uses: [
      { tag: 'Alimentation', title: 'Boissons à la pulpe', text: 'Délayée dans l’eau ou le lait, la pulpe donne des boissons rafraîchissantes comme le bouye au Sénégal.' },
      { tag: 'Alimentation', title: 'Sauces aux feuilles', text: 'La poudre de feuilles épaissit les sauces : miyan kuka au Nigeria, lalo ajouté au couscous au Sénégal.' },
      { tag: 'Artisanat', title: 'Fibres de l’écorce', text: 'Les fibres internes servent à fabriquer cordes, nattes et paniers ; l’arbre se régénère si le prélèvement reste mesuré.' },
      { tag: 'Culture', title: 'L’arbre à palabres', text: 'Lieu de rassemblement, de discussion et de transmission, il occupe une place centrale dans la vie sociale.' },
    ],
    preparations: [
      { method: 'Boisson', title: 'Le bouye', parts: 'Pulpe du fruit, eau ou lait, sucre', text: 'La pulpe est délayée dans de l’eau ou du lait, filtrée pour retirer graines et fibres, puis sucrée et servie fraîche, parfois parfumée à la vanille.', culinary: true },
      { method: 'Poudre', title: 'Le lalo', parts: 'Feuilles séchées', text: 'Les feuilles sont séchées puis réduites en poudre ; ajouté au couscous de mil, le lalo lui donne une texture souple et liée.', culinary: true },
      { method: 'Cuisson', title: 'Soupe miyan kuka', parts: 'Poudre de feuilles', text: 'Au nord du Nigeria, la poudre de feuilles épaissit une soupe servie avec des boulettes de céréales.', culinary: true },
    ],
    research: [
      'La pulpe du fruit est reconnue pour sa richesse en vitamine C, en fibres solubles et en minéraux. Son autorisation comme nouvel aliment dans l’Union européenne, en 2008, a stimulé les travaux sur sa composition et sa transformation.',
      'Les feuilles sont étudiées pour leurs protéines et leur calcium, l’huile des graines pour son profil en acides gras. Des datations au radiocarbone ont permis d’estimer l’âge de très vieux baobabs, dont plusieurs dépassent le millénaire.',
    ],
    compounds: ['Vitamine C', 'Pectines', 'Calcium', 'Potassium', 'Polyphénols', 'Acides gras (graines)'],
    culture: [
      { title: 'Germination', text: 'Les graines ont un tégument très dur : un trempage ou une scarification améliore la levée.' },
      { title: 'Légume-feuille', text: 'En pépinière, les jeunes baobabs peuvent être cultivés pour leurs feuilles, une pratique développée au Mali.' },
      { title: 'Croissance', text: 'La fructification peut demander de nombreuses années ; le greffage permet de raccourcir ce délai.' },
      { title: 'Récolte durable', text: 'Les fruits sont récoltés mûrs en saison sèche ; l’écorçage doit rester partiel.' },
    ],
    precautions: [
      'La pulpe est un aliment : en grande quantité, sa richesse en fibres peut gêner les intestins sensibles.',
      'Les poudres du commerce doivent provenir de filières respectant l’hygiène de récolte et de séchage.',
      'Un écorçage excessif met l’arbre en danger : la récolte des fibres doit être encadrée.',
    ],
    zounmin:
      'Arbre patrimonial des forêts et des parcs ZOUN-MIN, le baobab est produit en pépinière, et la documentation de ses usages alimente la bibliothèque botanique.',
    hero: { src: un('1651863059741-b0a7e33a7487', 1800), alt: 'Baobab dans une savane sèche au Sénégal', caption: 'Baobab en saison sèche, Sénégal', credit: us('E. Diop') },
    gallery: [
      { src: th('0/03', 'Adansonia_digitata_fruit%E2%80%94in_Mounts_Botanical_Garden_02.jpg', 1280), alt: 'Fruit de baobab suspendu à une branche', caption: 'Fruit suspendu à son long pédoncule', credit: cc('Katherine Wagner-Reiss', 'CC BY-SA 4.0', 'Adansonia_digitata_fruit%E2%80%94in_Mounts_Botanical_Garden_02.jpg') },
      { src: og('d/d5', 'Adansonia_digitata-seeds_and_fruit_pulp_detail.jpg'), alt: 'Pulpe, fibres et graines de baobab disposées près d’une règle', caption: 'Pulpe farineuse, fibres et graines', credit: cc('T.K. Naliaka', 'CC BY-SA 4.0', 'Adansonia_digitata-seeds_and_fruit_pulp_detail.jpg') },
      { src: og('c/ce', 'Baobab_-_seeds_from_one_fruit%2C_Adansonia_digitata.jpg'), alt: 'Fruit de baobab ouvert en deux, rempli de graines', caption: 'Fruit ouvert : la pulpe enrobe les graines', credit: cc('T.K. Naliaka', 'CC BY-SA 4.0', 'Baobab_-_seeds_from_one_fruit,_Adansonia_digitata.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 07 */
  {
    slug: 'noix-de-kola',
    name: 'Noix de kola',
    latin: 'Cola nitida',
    authority: '(Vent.) Schott & Endl.',
    family: 'Malvaceae',
    tone: 'kola',
    regions: ['Afrique de l’Ouest'],
    tagline: 'La noix de l’accueil et de la parole donnée, stimulant naturel des longues journées.',
    vernacular: ['Goro (haoussa)', 'Woro (bambara)', 'Ọjị (igbo)', 'Obì (yoruba)', 'Kola, cola'],
    intro:
      'Graine d’un arbre des forêts d’Afrique de l’Ouest, la noix de kola occupe une place unique dans la vie sociale du continent. Offerte en signe de bienvenue, partagée lors des mariages, des réconciliations et des cérémonies, elle est aussi mâchée pour ses effets stimulants, dus à la caféine qu’elle contient.',
    identity: [
      { label: 'Nom scientifique', value: 'Cola nitida (Vent.) Schott & Endl.' },
      { label: 'Famille', value: 'Malvaceae (Sterculioideae)' },
      { label: 'Port', value: 'Arbre de 12 à 20 m' },
      { label: 'Partie utilisée', value: 'Graines (« noix »), fraîches ou séchées' },
      { label: 'Répartition', value: 'Forêts humides d’Afrique de l’Ouest, de la Sierra Leone au Ghana' },
      { label: 'Couleurs', value: 'Noix rouges, roses ou blanches' },
      { label: 'Espèce voisine', value: 'Cola acuminata, en Afrique centrale' },
    ],
    history: [
      'Depuis des siècles, la noix de kola circule des forêts côtières d’Afrique de l’Ouest jusqu’aux villes du Sahel, portée par les caravanes de commerçants. Elle était l’une des rares denrées capables de supporter de longs voyages, à condition d’être soigneusement emballée dans des feuilles humides.',
      'Sa valeur dépasse largement le commerce. Dans de nombreuses sociétés, offrir la kola, c’est souhaiter la bienvenue, sceller un accord, demander une main en mariage ou apaiser un conflit. Chez les Igbo du Nigeria, la cérémonie de la kola ouvre les rencontres importantes ; Chinua Achebe l’a immortalisée dans son roman Le monde s’effondre.',
      'À la fin du XIXᵉ siècle, l’extrait de kola entre dans la composition des premières boissons « au cola », qui lui doivent leur nom.',
    ],
    quote: { text: 'Celui qui apporte la kola apporte la vie.', author: 'Proverbe igbo, cité par Chinua Achebe' },
    milestones: [
      { when: 'Plusieurs siècles', text: 'Commerce caravanier de la kola des forêts côtières vers le Sahel.' },
      { when: 'Fin du XIXᵉ siècle', text: 'L’extrait de kola entre dans les premières boissons « au cola ».' },
      { when: 'Aujourd’hui', text: 'Symbole d’hospitalité, de mariage et de réconciliation, la kola reste une denrée d’échange majeure.' },
    ],
    benefits: [
      { level: 'composition', title: 'Un stimulant naturel', text: 'Les noix contiennent de la caféine et de la théobromine, responsables de leur effet stimulant.' },
      { level: 'clinique', title: 'Effets de la caféine établis', text: 'Les effets de la caféine sur la vigilance et la sensation de fatigue sont bien documentés chez l’être humain, de même que ses limites.' },
      { level: 'tradition', title: 'Tenir pendant l’effort', text: 'La kola était traditionnellement mâchée pour tromper la faim et la fatigue lors des voyages et des travaux des champs.' },
      { level: 'composition', title: 'Polyphénols', text: 'Les noix renferment des catéchines et d’autres polyphénols, responsables de leur amertume.' },
    ],
    uses: [
      { tag: 'Hospitalité', title: 'Accueillir un visiteur', text: 'La kola est offerte à l’arrivée d’un hôte, en signe de bienvenue et de respect.' },
      { tag: 'Cérémonies', title: 'Mariages et réconciliations', text: 'Elle accompagne les demandes en mariage, les accords et les règlements de conflits.' },
      { tag: 'Quotidien', title: 'Mâchée pour tenir', text: 'Mâchée lentement, elle aide à rester éveillé lors des longues journées de travail ou de route.' },
      { tag: 'Économie', title: 'Une filière ancienne', text: 'Production, conservation et transport de la kola font vivre de nombreuses familles en Côte d’Ivoire, au Ghana et au Nigeria.' },
    ],
    preparations: [
      { method: 'Partage', title: 'Le partage rituel', parts: 'Noix fraîche', text: 'La noix est présentée entière, puis rompue en ses cotylédons par l’hôte ou l’aîné ; les morceaux sont distribués aux personnes présentes.', culinary: true },
      { method: 'Mastication', title: 'Mâcher la kola', parts: 'Noix fraîche', text: 'Un petit morceau est mâché lentement : la saveur, d’abord amère, devient légèrement sucrée.', culinary: true },
      { method: 'Conservation', title: 'Garder la kola fraîche', parts: 'Noix débarrassées de leur tégument', text: 'Les noix sont conservées dans des paniers tapissés de feuilles fraîches, régulièrement humidifiées, ce qui les garde fermes pendant des mois.' },
    ],
    research: [
      'La noix de kola contient de la caféine, en teneur souvent comparable ou supérieure à celle du café, ainsi que de la théobromine et des polyphénols de la famille des catéchines.',
      'Ses effets sont principalement ceux de la caféine : vigilance accrue et moindre sensation de fatigue, mais aussi troubles du sommeil, nervosité ou palpitations en cas d’excès.',
    ],
    compounds: ['Caféine', 'Théobromine', 'Catéchines', 'Tanins', 'Amidon'],
    culture: [
      { title: 'Plantation', text: 'Arbre des zones forestières humides, planté à partir de graines ou de greffons.' },
      { title: 'Croissance', text: 'Les premiers fruits apparaissent après plusieurs années ; le greffage raccourcit ce délai.' },
      { title: 'Récolte', text: 'Les fruits en étoile sont cueillis à maturité ; les noix sont extraites puis débarrassées de leur tégument.' },
      { title: 'Conservation', text: 'Triées par couleur et par taille, les noix sont stockées au frais dans des feuilles humides.' },
    ],
    precautions: [
      'Riche en caféine : à éviter pendant la grossesse et l’allaitement, chez l’enfant, en cas d’hypertension, de troubles du rythme cardiaque, d’anxiété ou d’insomnie.',
      'Évitez de cumuler avec d’autres sources de caféine (café, thé, boissons énergisantes).',
      'Une mastication fréquente colore les dents.',
    ],
    zounmin:
      'ZOUN-MIN documente les usages sociaux et rituels de la kola avec les communautés, et accompagne les producteurs dans la conservation et la valorisation des noix.',
    hero: { src: th('7/7d', 'Cola_nitida_tree.JPG'), alt: 'Kolatier au feuillage dense', caption: 'Kolatier en pleine végétation', credit: cc('Michael Hermann', 'CC BY-SA 3.0', 'Cola_nitida_tree.JPG') },
    gallery: [
      { src: th('f/f0', 'Fruits_of_Cola_nitida.JPG', 1280), alt: 'Fruits verts du kolatier ouverts sur la branche', caption: 'Fruits en étoile renfermant les noix', credit: cc('Michael Hermann', 'CC BY-SA 3.0', 'Fruits_of_Cola_nitida.JPG') },
      { src: th('c/c9', 'Cola_nut_3.png', 1280), alt: 'Noix de kola rouges et blanches sur une toile de jute', caption: 'Noix rouges et blanches', credit: cc('Isaac Gyemfi', 'CC BY-SA 4.0', 'Cola_nut_3.png') },
      { src: th('b/b4', 'Cola_nitida_flowers.JPG', 1280), alt: 'Fleurs jaune crème du kolatier striées de pourpre', caption: 'Fleurs du kolatier', credit: cc('Michael Hermann', 'CC BY-SA 3.0', 'Cola_nitida_flowers.JPG') },
    ],
  },

  /* ------------------------------------------------------------------ 08 */
  {
    slug: 'rooibos',
    name: 'Rooibos',
    latin: 'Aspalathus linearis',
    authority: '(Burm.f.) R.Dahlgren',
    family: 'Fabaceae',
    tone: 'rooibos',
    regions: ['Afrique australe'],
    tagline: 'L’infusion rouge des montagnes du Cederberg, héritée des Khoïkhoï et des San.',
    vernacular: ['Rooibos (afrikaans : « buisson rouge »)', 'Thé rouge d’Afrique du Sud', 'Red bush (anglais)'],
    intro:
      'Petit arbuste aux feuilles en aiguilles, le rooibos ne pousse naturellement que dans une région restreinte d’Afrique du Sud, autour des monts Cederberg. Récolté, fermenté et séché, il donne une infusion rouge, douce et naturellement dépourvue de caféine, issue d’un savoir-faire khoïkhoï et san aujourd’hui reconnu dans le monde entier.',
    identity: [
      { label: 'Nom scientifique', value: 'Aspalathus linearis (Burm.f.) R.Dahlgren' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbuste de 1 à 2 m, feuilles en aiguilles' },
      { label: 'Parties utilisées', value: 'Feuilles et fines tiges' },
      { label: 'Répartition', value: 'Région du Cederberg, Cap-Occidental (Afrique du Sud)' },
      { label: 'Milieu', value: 'Fynbos, sols sableux et acides' },
      { label: 'Statut', value: 'Appellation d’origine protégée dans l’UE (2021)' },
    ],
    history: [
      'Bien avant d’arriver dans les tasses du monde entier, le rooibos était récolté à l’état sauvage par les Khoïkhoï et les San. Ils coupaient les rameaux, les meurtrissaient, les laissaient fermenter en tas puis sécher au soleil : c’est ce procédé qui donne au rooibos sa couleur rouge et son goût doux.',
      'Au XVIIIᵉ siècle, le botaniste suédois Carl Peter Thunberg mentionne son usage. Le commerce se développe au début du XXᵉ siècle, et la plante est mise en culture dans les années 1930. En 2019, un accord historique de partage des avantages est conclu entre l’industrie du rooibos et les communautés khoï et san, reconnues comme détentrices des savoirs traditionnels.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Les Khoïkhoï et les San récoltent, fermentent et sèchent la plante sauvage.' },
      { when: 'XVIIIᵉ siècle', text: 'Le botaniste Carl Peter Thunberg mentionne son usage au Cap.' },
      { when: '1904', text: 'Début du commerce du rooibos.' },
      { when: 'Années 1930', text: 'Premières mises en culture de la plante.' },
      { when: '2019', text: 'Accord de partage des avantages avec les communautés khoï et san.' },
      { when: '2021', text: 'Appellation d’origine protégée dans l’Union européenne.' },
    ],
    benefits: [
      { level: 'composition', title: 'Naturellement sans caféine', text: 'Le rooibos ne contient pas de caféine et peu de tanins : une boisson douce, consommée à tout moment de la journée.' },
      { level: 'composition', title: 'L’aspalathine, un flavonoïde singulier', text: 'Il contient de l’aspalathine, un flavonoïde presque exclusivement présent dans cette plante, ainsi que de la nothofagine.' },
      { level: 'labo', title: 'Activité antioxydante', text: 'Ses extraits, en particulier ceux du rooibos vert non fermenté, sont étudiés pour leur pouvoir antioxydant.' },
      { level: 'officiel', title: 'Appellation d’origine protégée', text: 'Depuis 2021, le nom « rooibos » est protégé dans l’Union européenne et réservé aux productions de sa région d’origine.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'L’infusion de tous les jours', text: 'Servi chaud, nature ou avec du lait et du miel, il est la boisson quotidienne de nombreux foyers sud-africains.' },
      { tag: 'Boisson', title: 'Rooibos glacé', text: 'Infusé puis refroidi, il donne une boisson rafraîchissante appréciée en été.' },
      { tag: 'Famille', title: 'Pour tous les âges', text: 'Sa douceur et l’absence de caféine expliquent qu’il soit proposé aussi bien aux enfants qu’aux aînés.' },
      { tag: 'Cosmétique', title: 'Soins de la peau', text: 'Ses extraits entrent dans la composition de produits cosmétiques.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Rooibos chaud', parts: 'Feuilles fermentées', text: 'Une cuillère à café de feuilles par tasse, infusée cinq minutes ou plus dans une eau bouillante : le rooibos ne devient pas amer, même après une longue infusion.', culinary: true },
      { method: 'Infusion froide', title: 'Rooibos glacé', parts: 'Feuilles fermentées, eau froide', text: 'Les feuilles infusent plusieurs heures au réfrigérateur dans une eau froide, puis sont filtrées ; la boisson se sert nature ou avec des agrumes.', culinary: true },
      { method: 'Procédé', title: 'Le savoir-faire traditionnel', parts: 'Rameaux fraîchement coupés', text: 'Les rameaux sont hachés, meurtris, humidifiés et laissés fermenter en tas, puis étalés au soleil jusqu’à prendre leur teinte rouge caractéristique.' },
    ],
    research: [
      'Le rooibos contient de l’aspalathine, une dihydrochalcone presque unique dans le monde végétal, de la nothofagine et d’autres flavonoïdes. Le rooibos vert, non fermenté, en conserve des teneurs plus élevées.',
      'Ses extraits font l’objet de nombreuses études expérimentales, notamment sur leurs propriétés antioxydantes. Les essais cliniques restent peu nombreux et ne permettent pas de lui attribuer d’effet thérapeutique.',
    ],
    compounds: ['Aspalathine', 'Nothofagine', 'Orientine', 'Rutine', 'Lutéoline'],
    culture: [
      { title: 'Semis', text: 'Les graines sont scarifiées puis semées en pépinière ; les jeunes plants sont repiqués en hiver austral.' },
      { title: 'Milieu', text: 'La plante exige les sols sableux et acides du fynbos et un climat méditerranéen.' },
      { title: 'Récolte', text: 'Les rameaux sont coupés en été, lorsque la plante est en pleine végétation.' },
      { title: 'Transformation', text: 'Coupe, meurtrissure, fermentation puis séchage au soleil donnent le rooibos rouge.' },
    ],
    precautions: [
      'Consommé comme boisson, le rooibos est généralement bien toléré.',
      'De rares cas d’atteinte du foie ont été rapportés avec des consommations importantes ou des extraits concentrés : en cas de maladie hépatique, demandez un avis médical.',
      'Les extraits concentrés vendus en compléments ne doivent pas être confondus avec l’infusion.',
    ],
    zounmin:
      'Le rooibos illustre ce que ZOUN-MIN souhaite encourager : la reconnaissance des détenteurs de savoirs traditionnels et un partage juste des bénéfices issus de leur valorisation.',
    hero: { src: th('b/b7', 'Aspalathus_linearis_172911688.jpg'), alt: 'Arbustes de rooibos dans le fynbos sud-africain', caption: 'Rooibos dans son milieu naturel, le fynbos', credit: cc('Tony Rebelo', 'CC BY-SA 4.0', 'Aspalathus_linearis_172911688.jpg') },
    gallery: [
      { src: og('b/b5', 'Aspalathus_linearis_171407970.jpg'), alt: 'Rameau de rooibos aux petites fleurs jaunes', caption: 'Rameaux fleuris aux fleurs jaunes', credit: cc('Dave Richardson', 'CC BY 4.0', 'Aspalathus_linearis_171407970.jpg') },
      { src: og('4/46', 'Rooibos_geschnitten.jpg'), alt: 'Feuilles de rooibos coupées et fermentées', caption: 'Rooibos coupé et fermenté', credit: cc('soultea.de / André Helbig', 'CC BY-SA 3.0', 'Rooibos_geschnitten.jpg') },
      { src: th('3/36', 'Frisch_aufgebr%C3%BChter_Rooibos.jpg', 1280), alt: 'Tasse et théière de rooibos fraîchement infusé', caption: 'Infusion de rooibos', credit: cc('soultea.de / André Helbig', 'CC BY-SA 3.0', 'Frisch_aufgebr%C3%BChter_Rooibos.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 09 */
  {
    slug: 'griffe-du-diable',
    name: 'Griffe du diable',
    latin: 'Harpagophytum procumbens',
    authority: '(Burch.) DC. ex Meisn.',
    family: 'Pedaliaceae',
    tone: 'ocre',
    regions: ['Afrique australe'],
    tagline: 'Une plante rampante du Kalahari, aux fruits crochus et aux racines précieuses.',
    vernacular: ['Griffe du diable', 'Harpagophytum', 'Devil’s claw (anglais)', 'Duiwelsklou (afrikaans)'],
    intro:
      'Plante rampante des sables du Kalahari, la griffe du diable doit son nom à ses fruits hérissés de crochets qui s’accrochent aux sabots des animaux. Ses tubercules secondaires, récoltés depuis des générations par les San et les Khoïkhoï, font aujourd’hui l’objet d’une monographie européenne fondée sur l’usage traditionnel.',
    identity: [
      { label: 'Nom scientifique', value: 'Harpagophytum procumbens (Burch.) DC. ex Meisn.' },
      { label: 'Famille', value: 'Pedaliaceae' },
      { label: 'Port', value: 'Plante vivace rampante à tubercules' },
      { label: 'Partie utilisée', value: 'Tubercules secondaires, séchés' },
      { label: 'Répartition', value: 'Kalahari : Namibie, Botswana, Afrique du Sud' },
      { label: 'Milieu', value: 'Savanes sableuses semi-arides' },
      { label: 'Statut', value: 'Monographie de l’Agence européenne des médicaments' },
    ],
    history: [
      'Dans les savanes sableuses du Kalahari, les San et les Khoïkhoï connaissent depuis longtemps cette plante discrète, dont les parties aériennes disparaissent en saison sèche pour ne laisser que les fruits griffus. Ses tubercules étaient traditionnellement préparés pour les troubles digestifs et les douleurs, ou appliqués en onguent sur la peau.',
      'Au début du XXᵉ siècle, des colons européens installés en Namibie s’intéressent à ces usages et rapportent la plante en Europe. Depuis, la récolte des tubercules est devenue une source de revenus pour des communautés rurales du Kalahari, encadrée par des règles visant à préserver la ressource.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Les San et les Khoïkhoï utilisent les tubercules en préparations et en onguents.' },
      { when: 'Début du XXᵉ siècle', text: 'La plante est découverte par des Européens en Namibie puis diffusée en Europe.' },
      { when: 'Aujourd’hui', text: 'L’Agence européenne des médicaments publie une monographie fondée sur l’usage traditionnel.' },
    ],
    benefits: [
      { level: 'officiel', title: 'Douleurs articulaires mineures', text: 'La monographie de l’Agence européenne des médicaments reconnaît un usage traditionnel des préparations de racine pour soulager les douleurs articulaires mineures.' },
      { level: 'officiel', title: 'Troubles digestifs légers', text: 'Le même document mentionne un usage traditionnel en cas de troubles digestifs légers, comme les ballonnements ou la perte d’appétit.' },
      { level: 'clinique', title: 'Arthrose et lombalgies', text: 'Plusieurs essais cliniques ont étudié des extraits standardisés dans l’arthrose et les douleurs lombaires, avec des résultats encourageants mais de qualité variable.' },
      { level: 'tradition', title: 'Un savoir du Kalahari', text: 'Les usages actuels prolongent des connaissances développées par les peuples san et khoïkhoï.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Préparations du Kalahari', text: 'Les tubercules séchés étaient préparés en décoction ou appliqués en onguent selon les savoirs traditionnels.' },
      { tag: 'Économie', title: 'Récolte communautaire', text: 'La collecte des tubercules procure un revenu à des familles rurales de Namibie, du Botswana et d’Afrique du Sud.' },
      { tag: 'Phytothérapie', title: 'Préparations encadrées', text: 'En Europe, des préparations à base de racine sont commercialisées dans le cadre des médicaments traditionnels à base de plantes.' },
      { tag: 'Écologie', title: 'Dispersion par les animaux', text: 'Ses fruits crochus s’accrochent aux sabots et au pelage, assurant la dispersion des graines.' },
    ],
    preparations: [
      { method: 'Récolte', title: 'Prélever sans détruire', parts: 'Tubercules secondaires', text: 'Les récolteurs creusent autour de la plante pour prélever les tubercules secondaires, laissent le tubercule principal en place, puis rebouchent le trou afin que la plante se régénère.' },
      { method: 'Séchage', title: 'Tranchage et séchage', parts: 'Tubercules frais', text: 'Les tubercules sont coupés en fines tranches et séchés au soleil ; c’est sous cette forme qu’ils sont commercialisés.' },
      { method: 'Décoction', title: 'Préparation traditionnelle', parts: 'Tranches séchées', text: 'Dans la tradition, les tranches séchées sont mises à bouillir dans l’eau. Cette préparation, très amère, est décrite à titre documentaire : les usages actuels reposent sur des préparations dosées et encadrées.' },
    ],
    research: [
      'Les tubercules contiennent des iridoïdes glycosylés, en particulier l’harpagoside, utilisé comme marqueur de qualité des préparations, ainsi que l’harpagide et la procumbide.',
      'Plusieurs essais cliniques ont évalué des extraits standardisés dans les douleurs articulaires et lombaires. Les résultats sont encourageants, mais l’hétérogénéité et la qualité variable des études invitent à la prudence.',
    ],
    compounds: ['Harpagoside', 'Harpagide', 'Procumbide', 'Phytostérols', 'Acides phénoliques'],
    culture: [
      { title: 'Milieu', text: 'Plante des sables profonds du Kalahari, adaptée à une forte sécheresse.' },
      { title: 'Cycle', text: 'Les parties aériennes disparaissent en saison sèche ; les tubercules assurent la survie.' },
      { title: 'Récolte durable', text: 'Seuls les tubercules secondaires sont prélevés ; le tubercule principal est laissé en place.' },
      { title: 'Mise en culture', text: 'Des essais de culture visent à réduire la pression sur les populations sauvages.' },
    ],
    precautions: [
      'Contre-indiquée en cas d’ulcère de l’estomac ou du duodénum ; demandez un avis médical en cas de calculs biliaires.',
      'Déconseillée pendant la grossesse, l’allaitement et chez les moins de 18 ans, faute de données suffisantes.',
      'Possibles interactions avec les anticoagulants : parlez-en à un professionnel de santé si vous suivez un traitement.',
      'Des douleurs articulaires persistantes, ou accompagnées de fièvre ou de gonflement, nécessitent une consultation.',
    ],
    zounmin:
      'La griffe du diable rappelle l’importance d’une récolte durable et du partage des bénéfices avec les communautés qui la récoltent : deux principes au cœur de la charte ZOUN-MIN.',
    hero: { src: th('4/4e', 'Harpagophytum_procumbens_1DS-II_2-2170.jpg'), alt: 'Fruit sec de griffe du diable posé sur le sable', caption: 'Fruit griffu sur le sable du Kalahari', credit: cc('SAplants', 'CC BY-SA 4.0', 'Harpagophytum_procumbens_1DS-II_2-2170.jpg') },
    gallery: [
      { src: th('9/91', 'Teufelskralle_%28Harpagophytum_procumbens%29.jpg', 1280), alt: 'Fruit hérissé de crochets tenu dans une main', caption: 'Les crochets qui lui ont donné son nom', credit: cc('Olga Ernst & Hp. Baumeler', 'CC BY-SA 4.0', 'Teufelskralle_(Harpagophytum_procumbens).jpg') },
      { src: th('d/d4', 'Harpagophytum_procumbens_002.JPG', 1280), alt: 'Tranches de tubercules séchés de griffe du diable', caption: 'Tranches de tubercules séchés', credit: cc('H. Zell', 'CC BY-SA 3.0', 'Harpagophytum_procumbens_002.JPG') },
      { src: th('6/6f', 'Harpagophytum_procumbens_MHNT.BOT.2005.0.1243.jpg', 1280), alt: 'Fruit sec de griffe du diable sur fond blanc', caption: 'Fruit sec (collection de muséum)', credit: cc('Roger Culos', 'CC BY-SA 3.0', 'Harpagophytum_procumbens_MHNT.BOT.2005.0.1243.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: 'umckaloabo',
    name: 'Umckaloabo',
    latin: 'Pelargonium sidoides',
    authority: 'DC.',
    family: 'Geraniaceae',
    tone: 'indigo',
    regions: ['Afrique australe'],
    tagline: 'Une racine des hauts plateaux sud-africains, au cœur d’une histoire de toux, de brevets et de justice.',
    vernacular: ['Umckaloabo (d’origine zouloue)', 'Géranium d’Afrique du Sud', 'Kalwerbossie (afrikaans)'],
    intro:
      'Petite plante des prairies d’altitude d’Afrique du Sud et du Lesotho, Pelargonium sidoides se reconnaît à ses feuilles veloutées en forme de cœur et à ses fleurs presque noires. Ses racines rouges sont utilisées de longue date par les guérisseurs zoulous, xhosas et sothos, et font aujourd’hui l’objet d’une monographie européenne.',
    identity: [
      { label: 'Nom scientifique', value: 'Pelargonium sidoides DC.' },
      { label: 'Famille', value: 'Geraniaceae' },
      { label: 'Port', value: 'Herbe vivace en rosette, de 20 à 50 cm' },
      { label: 'Partie utilisée', value: 'Racines tubérisées' },
      { label: 'Répartition', value: 'Afrique du Sud, Lesotho' },
      { label: 'Milieu', value: 'Prairies d’altitude, sols caillouteux' },
      { label: 'Statut', value: 'Monographie de l’Agence européenne des médicaments' },
    ],
    history: [
      'Le nom « umckaloabo » viendrait de mots zoulous évoquant la toux et la douleur de poitrine. Les guérisseurs des peuples zoulou, xhosa et sotho utilisaient ses racines pour les affections respiratoires et digestives.',
      'En 1897, l’Anglais Charles Henry Stevens, venu en Afrique du Sud soigner sa tuberculose, affirme avoir été aidé par un guérisseur local et rapporte la plante en Europe, où il commercialise un remède à son nom. Ses promesses ne résisteront pas à l’examen, mais la plante est redécouverte et étudiée au XXᵉ siècle.',
      'En 2010, un brevet européen portant sur l’extraction de la plante est révoqué à la suite d’une opposition soutenue notamment par une communauté sud-africaine. L’affaire est devenue un exemple emblématique des débats sur la biopiraterie et le partage des avantages.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Racines utilisées par les guérisseurs zoulous, xhosas et sothos.' },
      { when: '1897', text: 'Charles Henry Stevens rapporte la plante en Angleterre.' },
      { when: '2010', text: 'Révocation d’un brevet européen après une opposition soutenue par une communauté sud-africaine.' },
      { when: 'Aujourd’hui', text: 'Monographie européenne fondée sur l’usage traditionnel contre les symptômes du rhume.' },
    ],
    benefits: [
      { level: 'officiel', title: 'Symptômes du rhume', text: 'La monographie de l’Agence européenne des médicaments reconnaît un usage traditionnel des préparations de racine pour soulager les symptômes du rhume.' },
      { level: 'clinique', title: 'Infections respiratoires aiguës', text: 'Des essais cliniques ont évalué un extrait de racine dans la bronchite aiguë et le rhume ; leur qualité méthodologique est jugée variable.' },
      { level: 'tradition', title: 'Remède de la toux', text: 'Les guérisseurs d’Afrique australe employaient ses racines contre la toux et les douleurs de poitrine.' },
      { level: 'labo', title: 'Coumarines et polyphénols', text: 'Les racines contiennent des coumarines, dont l’umckaline, et des polyphénols étudiés en laboratoire.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Remède des guérisseurs', text: 'Les racines étaient préparées par les guérisseurs pour les affections respiratoires et digestives.' },
      { tag: 'Phytothérapie', title: 'Préparations encadrées', text: 'En Europe, des sirops et des gouttes à base d’extrait de racine sont commercialisés dans un cadre réglementaire.' },
      { tag: 'Économie', title: 'Récolte et culture', text: 'La récolte des racines et, de plus en plus, leur culture procurent des revenus en zones rurales.' },
      { tag: 'Éthique', title: 'Un cas d’école', text: 'L’histoire de ses brevets nourrit la réflexion sur la reconnaissance des savoirs traditionnels.' },
    ],
    preparations: [
      { method: 'Récolte', title: 'Récolter les racines', parts: 'Racines tubérisées rouges', text: 'Les racines sont déterrées, lavées puis découpées ; une récolte durable laisse en place une partie des pieds.' },
      { method: 'Décoction', title: 'Préparation traditionnelle', parts: 'Racines séchées', text: 'Dans la tradition, les racines sont mises à bouillir dans l’eau ou le lait. Cette préparation est décrite à titre documentaire : les usages actuels reposent sur des extraits standardisés.' },
      { method: 'Extrait', title: 'Extraits standardisés', parts: 'Racines', text: 'En pharmacie, les extraits de racine sont préparés selon des procédés contrôlés, avec une composition et un dosage définis.' },
    ],
    research: [
      'Les racines de Pelargonium sidoides contiennent des coumarines, dont l’umckaline, ainsi que des polyphénols comme les proanthocyanidines et l’acide gallique.',
      'Un extrait de racine a fait l’objet de plusieurs essais cliniques dans la bronchite aiguë et le rhume. Les revues de la littérature soulignent des résultats encourageants mais une qualité méthodologique variable.',
    ],
    compounds: ['Umckaline', 'Coumarines', 'Proanthocyanidines', 'Acide gallique', 'Flavonoïdes'],
    culture: [
      { title: 'Milieu', text: 'Prairies d’altitude aux hivers froids et secs, sols bien drainés.' },
      { title: 'Multiplication', text: 'Semis ou division des racines tubérisées.' },
      { title: 'Récolte', text: 'Les racines sont récoltées après plusieurs saisons de croissance.' },
      { title: 'Durabilité', text: 'Des programmes de culture réduisent la pression sur les populations sauvages.' },
    ],
    precautions: [
      'De rares cas d’atteinte du foie ont été rapportés : à éviter en cas de maladie hépatique.',
      'Déconseillé pendant la grossesse, l’allaitement et chez le jeune enfant sans avis médical.',
      'Prudence en cas de traitement anticoagulant ou de tendance aux saignements.',
      'Une fièvre élevée, une gêne respiratoire ou des symptômes qui persistent imposent une consultation.',
    ],
    zounmin:
      'L’umckaloabo illustre l’enjeu central de la protection des savoirs traditionnels. ZOUN-MIN s’appuie sur ce type d’exemple pour défendre une documentation consentie et un partage équitable des bénéfices.',
    hero: { src: th('f/ff', 'Pelargonium_sidoides_Leaves_3264px.jpg'), alt: 'Feuilles veloutées en forme de cœur et fleurs pourpres', caption: 'Feuilles veloutées et fleurs pourpres', credit: cc('Derek Ramsey', 'CC BY-SA 3.0', 'Pelargonium_sidoides_Leaves_3264px.jpg') },
    gallery: [
      { src: th('7/7e', 'Pelargonium_sidoides_kz01.jpg', 1280), alt: 'Fleurs presque noires de Pelargonium sidoides', caption: 'Fleurs presque noires', credit: cc('Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Pelargonium_sidoides_kz01.jpg') },
      { src: th('6/6e', 'Pelargonium_sidoides_0zz.jpg', 1280), alt: 'Tapis de feuilles arrondies de Pelargonium sidoides', caption: 'Rosettes de feuilles en forme de cœur', credit: cc('David J. Stang', 'CC BY-SA 4.0', 'Pelargonium_sidoides_0zz.jpg') },
      { src: th('4/4b', 'Pelargonium_sidoides_%282910252198%29.jpg', 1280), alt: 'Pelargonium sidoides en culture', caption: 'Plante en culture', credit: cc('peganum', 'CC BY-SA 2.0', 'Pelargonium_sidoides_(2910252198).jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 11 */
  {
    slug: 'prunier-d-afrique',
    name: 'Prunier d’Afrique',
    latin: 'Prunus africana',
    authority: '(Hook.f.) Kalkman',
    family: 'Rosaceae',
    tone: 'foret',
    regions: ['Afrique centrale', 'Afrique de l’Est', 'Afrique australe'],
    tagline: 'Un géant des forêts de montagne, menacé par la demande mondiale pour son écorce.',
    vernacular: ['Pygeum', 'Red stinkwood (anglais)', 'Rooistinkhout (afrikaans)', 'African cherry'],
    intro:
      'Grand arbre des forêts de montagne africaines, du mont Cameroun aux hauts plateaux du Kenya et de Madagascar, le prunier d’Afrique est connu pour son écorce. Utilisée de longue date par les communautés locales, elle est devenue au XXᵉ siècle une matière première pharmaceutique recherchée, au point de menacer l’espèce.',
    identity: [
      { label: 'Nom scientifique', value: 'Prunus africana (Hook.f.) Kalkman' },
      { label: 'Famille', value: 'Rosaceae' },
      { label: 'Port', value: 'Arbre sempervirent de 30 à 40 m' },
      { label: 'Partie utilisée', value: 'Écorce' },
      { label: 'Répartition', value: 'Forêts afromontagnardes : Cameroun, Kenya, Ouganda, Éthiopie, Madagascar, Afrique du Sud' },
      { label: 'Statut', value: 'Annexe II de la CITES depuis 1995' },
      { label: 'Particularité', value: 'Feuilles froissées à odeur d’amande amère' },
    ],
    history: [
      'Dans les forêts de montagne d’Afrique, le prunier d’Afrique est un arbre respecté. Les communautés utilisent son écorce dans leurs préparations traditionnelles, son bois pour les outils, et ses fruits nourrissent oiseaux et primates.',
      'Dans les années 1960, des extraits de son écorce entrent dans la composition de médicaments européens destinés aux troubles urinaires liés à l’hypertrophie bénigne de la prostate. La demande explose, et l’écorçage intensif fait dépérir de nombreux arbres, en particulier au Cameroun et à Madagascar.',
      'En 1995, l’espèce est inscrite à l’annexe II de la CITES, qui encadre son commerce international. En 2007, l’Union européenne suspend temporairement les importations d’écorce en provenance du Cameroun, le temps de mettre en place une gestion durable.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Écorce, bois et fruits utilisés par les communautés des forêts de montagne.' },
      { when: 'Années 1960', text: 'Les extraits d’écorce entrent dans des médicaments européens.' },
      { when: '1995', text: 'Inscription à l’annexe II de la CITES.' },
      { when: '2007', text: 'Suspension temporaire des importations européennes depuis le Cameroun.' },
    ],
    benefits: [
      { level: 'clinique', title: 'Troubles urinaires de la prostate', text: 'Des essais cliniques, souvent anciens et de petite taille, suggèrent une amélioration modeste des symptômes urinaires de l’hypertrophie bénigne de la prostate.' },
      { level: 'composition', title: 'Phytostérols et triterpènes', text: 'L’écorce contient des phytostérols, dont le bêta-sitostérol, des triterpènes pentacycliques et des esters d’acide férulique.' },
      { level: 'tradition', title: 'Un arbre aux multiples usages', text: 'Écorce, bois et fruits occupent une place importante dans la vie des communautés de montagne.' },
      { level: 'ecologie', title: 'Pilier des forêts de montagne', text: 'Ses fruits nourrissent de nombreux oiseaux et primates, et l’arbre participe à la stabilité des sols des pentes.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Préparations traditionnelles', text: 'L’écorce est préparée par les communautés selon leurs savoirs, pour divers maux.' },
      { tag: 'Pharmacie', title: 'Matière première encadrée', text: 'Les extraits lipidiques d’écorce sont commercialisés dans un cadre réglementé.' },
      { tag: 'Artisanat', title: 'Un bois dur et dense', text: 'Son bois sert à fabriquer des manches d’outils et des pièces de construction.' },
      { tag: 'Agroforesterie', title: 'Plantations villageoises', text: 'Au Cameroun, des agriculteurs le plantent pour diversifier leurs revenus et réduire la pression sur la forêt.' },
    ],
    preparations: [
      { method: 'Récolte', title: 'L’écorçage durable', parts: 'Écorce du tronc', text: 'Les règles de récolte durable prévoient de prélever l’écorce sur des quartiers opposés du tronc, puis de laisser l’arbre cicatriser plusieurs années avant toute nouvelle récolte.' },
      { method: 'Séchage', title: 'Sécher l’écorce', parts: 'Écorce fraîche', text: 'L’écorce est découpée, séchée puis broyée avant son exportation ou sa transformation.' },
      { method: 'Décoction', title: 'Préparation traditionnelle', parts: 'Écorce séchée', text: 'Dans la tradition, l’écorce est préparée en décoction. Cette préparation est décrite à titre documentaire et ne doit pas être utilisée sans avis médical.' },
    ],
    research: [
      'L’écorce renferme des phytostérols, dont le bêta-sitostérol, des triterpènes pentacycliques comme les acides ursolique et oléanolique, et des esters d’acide férulique, étudiés pour leurs effets sur la prostate.',
      'Une revue de la littérature a conclu à une amélioration modeste des symptômes urinaires, à partir d’essais souvent anciens, courts et de petite taille. Des études plus robustes restent nécessaires.',
    ],
    compounds: ['Bêta-sitostérol', 'Acide ursolique', 'Acide oléanolique', 'Esters d’acide férulique', 'Triterpènes'],
    culture: [
      { title: 'Pépinière', text: 'Les graines, récoltées sur les fruits mûrs, germent bien mais perdent vite leur viabilité.' },
      { title: 'Plantation', text: 'Les jeunes plants sont installés en forêt ou en agroforesterie, en altitude.' },
      { title: 'Croissance', text: 'L’arbre pousse vite les premières années ; l’écorce n’est récoltée que sur des sujets suffisamment âgés.' },
      { title: 'Gestion', text: 'Inventaires et quotas de récolte garantissent la durabilité.' },
    ],
    precautions: [
      'Des troubles urinaires doivent toujours faire l’objet d’un diagnostic médical, afin d’écarter une maladie plus grave.',
      'Les préparations d’écorce ne doivent pas être utilisées en automédication ; des troubles digestifs sont possibles.',
      'Les feuilles et les graines contiennent des composés cyanogènes : elles ne doivent pas être consommées.',
      'Achetez uniquement des produits issus de filières légales et durables.',
    ],
    zounmin:
      'ZOUN-MIN soutient la production de plants de prunier d’Afrique en pépinière et son intégration dans les systèmes agroforestiers de montagne, pour concilier revenus des producteurs et conservation de l’espèce.',
    hero: { src: th('e/e8', 'Prunus_africana_1DS-II_0042.jpg'), alt: 'Rameau de prunier d’Afrique portant des fruits rouges', caption: 'Fruits du prunier d’Afrique', credit: cc('SAplants', 'CC BY-SA 4.0', 'Prunus_africana_1DS-II_0042.jpg') },
    gallery: [
      { src: th('5/50', 'Prunus_africana_MS_3588.jpg', 1280), alt: 'Tronc de prunier d’Afrique portant une plaie d’écorçage', caption: 'Tronc écorcé : la récolte intensive menace l’espèce', credit: cc('Marco Schmidt', 'CC BY-SA 2.5', 'Prunus_africana_MS_3588.jpg') },
      { src: th('0/06', 'Prunus_africana_5Dsr_2540.jpg', 1280), alt: 'Inflorescence aux petites fleurs crème', caption: 'Inflorescence', credit: cc('SAplants', 'CC BY-SA 4.0', 'Prunus_africana_5Dsr_2540.jpg') },
      { src: th('8/8d', 'Prunus_africana_5Dsr_2548.jpg', 1280), alt: 'Gros plan sur les fleurs du prunier d’Afrique', caption: 'Fleurs aux longues étamines', credit: cc('SAplants', 'CC BY-SA 4.0', 'Prunus_africana_5Dsr_2548.jpg') },
    ],
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: 'aloes-du-cap',
    name: 'Aloès du Cap',
    latin: 'Aloe ferox',
    authority: 'Mill.',
    family: 'Asphodelaceae',
    tone: 'aloes',
    regions: ['Afrique australe'],
    tagline: 'Un aloès monumental, aux feuilles épineuses et au suc amer récolté depuis des siècles.',
    vernacular: ['Aloès du Cap', 'Bitter aloe (anglais)', 'Bitteraalwyn (afrikaans)', 'Ikhala (xhosa)'],
    intro:
      'Dressé sur un tronc unique, couronné de feuilles épaisses et épineuses, l’aloès du Cap illumine les paysages du sud de l’Afrique de ses grandes inflorescences rouge orangé. Son suc amer, récolté selon une méthode traditionnelle, est exporté vers l’Europe depuis le XVIIIᵉ siècle, tandis que le gel de ses feuilles entre dans les soins de la peau.',
    identity: [
      { label: 'Nom scientifique', value: 'Aloe ferox Mill.' },
      { label: 'Famille', value: 'Asphodelaceae' },
      { label: 'Port', value: 'Aloès à tronc unique, de 2 à 3 m' },
      { label: 'Parties utilisées', value: 'Suc amer (latex), gel des feuilles' },
      { label: 'Répartition', value: 'Afrique du Sud, Lesotho' },
      { label: 'Floraison', value: 'Hiver austral, inflorescences rouge orangé' },
      { label: 'Statut', value: 'Monographie européenne (suc, usage bien établi)' },
    ],
    history: [
      'Les peuples khoï et san utilisaient le suc amer de l’aloès bien avant l’arrivée des Européens. Au XVIIIᵉ siècle, ce suc séché, appelé « aloès du Cap », devient une marchandise exportée vers l’Europe, où il entre dans les pharmacopées.',
      'Aujourd’hui encore, dans la région d’Albertinia, au Cap-Occidental, des récolteurs perpétuent une technique ancestrale : les feuilles coupées sont disposées en cercle, pointes vers l’extérieur, autour d’un trou garni d’une peau ou d’une bâche, où s’écoule le suc jaune. Celui-ci est ensuite chauffé et séché en cristaux sombres.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Usage du suc amer par les peuples khoï et san.' },
      { when: '1761', text: 'Premières exportations d’« aloès du Cap » vers l’Europe.' },
      { when: 'Aujourd’hui', text: 'Récolte artisanale du suc par des « tappers » dans la région d’Albertinia.' },
    ],
    benefits: [
      { level: 'officiel', title: 'Laxatif de courte durée', text: 'La monographie européenne reconnaît l’usage bien établi du suc séché pour le traitement de courte durée de la constipation occasionnelle.' },
      { level: 'tradition', title: 'Gel pour la peau', text: 'Le gel incolore de l’intérieur des feuilles est traditionnellement appliqué sur la peau sèche ou irritée.' },
      { level: 'labo', title: 'Composés étudiés', text: 'Le suc contient des anthranoïdes comme l’aloïne ; le gel, des polysaccharides et des aloérésines étudiés en laboratoire.' },
      { level: 'ecologie', title: 'Une plante nourricière', text: 'Ses fleurs hivernales riches en nectar nourrissent les souimangas et les abeilles.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Le suc amer', text: 'Le suc séché est utilisé de longue date comme laxatif puissant.' },
      { tag: 'Cosmétique', title: 'Gel et soins', text: 'Le gel entre dans la composition de crèmes et de lotions pour la peau.' },
      { tag: 'Économie', title: 'Récolte artisanale', text: 'La récolte du suc procure un revenu à des familles rurales du Cap.' },
      { tag: 'Paysage', title: 'Ornementale et mellifère', text: 'Ses floraisons hivernales spectaculaires embellissent jardins et paysages.' },
    ],
    preparations: [
      { method: 'Récolte', title: 'Recueillir le suc', parts: 'Feuilles basses', text: 'Les feuilles sont coupées à la base et disposées en cercle autour d’un trou garni d’une peau ; le suc jaune s’écoule pendant quelques heures.' },
      { method: 'Cuisson', title: 'Les cristaux d’aloès', parts: 'Suc recueilli', text: 'Le suc est chauffé jusqu’à évaporation de l’eau, puis coulé et refroidi : il se solidifie en une masse sombre et brillante.' },
      { method: 'Gel', title: 'Le gel des feuilles', parts: 'Intérieur des feuilles', text: 'Après avoir retiré l’écorce verte et laissé s’écouler le suc jaune, on prélève le gel incolore, destiné à un usage sur la peau.' },
    ],
    research: [
      'Le suc de l’aloès du Cap contient des anthranoïdes, principalement l’aloïne, responsables de son effet laxatif stimulant. Le gel des feuilles renferme surtout des polysaccharides.',
      'Certains dérivés hydroxyanthracéniques soulèvent des préoccupations de sécurité : depuis 2021, l’Union européenne restreint leur présence dans les denrées alimentaires.',
    ],
    compounds: ['Aloïne', 'Aloé-émodine', 'Aloérésines', 'Polysaccharides', 'Chromones'],
    culture: [
      { title: 'Milieu', text: 'Plante des collines sèches et des fourrés, très résistante à la sécheresse.' },
      { title: 'Multiplication', text: 'Semis ; la croissance est lente.' },
      { title: 'Récolte', text: 'Seules quelques feuilles basses sont prélevées sur chaque pied.' },
      { title: 'Durabilité', text: 'Une récolte mesurée permet à la plante de continuer à croître et à fleurir.' },
    ],
    precautions: [
      'Le suc est un laxatif stimulant : usage de courte durée uniquement, jamais en continu.',
      'Contre-indiqué pendant la grossesse et l’allaitement, chez l’enfant de moins de 12 ans, en cas d’occlusion intestinale, de maladie inflammatoire de l’intestin ou de douleurs abdominales inexpliquées.',
      'Un usage prolongé peut entraîner une perte de potassium et interagir avec certains médicaments (diurétiques, traitements cardiaques).',
      'Le gel destiné à la peau ne doit pas être confondu avec le suc amer.',
    ],
    zounmin:
      'L’aloès du Cap illustre la valeur des récoltes artisanales durables. ZOUN-MIN s’en inspire pour accompagner des filières qui respectent la plante et les récoltants.',
    hero: { src: th('8/8d', 'Aloe_ferox_kz04.jpg'), alt: 'Aloès du Cap couronnés d’inflorescences orangées', caption: 'Aloès du Cap en fleurs', credit: cc('Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Aloe_ferox_kz04.jpg') },
    gallery: [
      { src: th('f/fa', 'Aloe_ferox_MS2011ZA038.jpg', 1280), alt: 'Inflorescence dense rouge orangé de l’aloès du Cap', caption: 'Inflorescence rouge orangé', credit: cc('Marco Schmidt', 'CC BY-SA 3.0', 'Aloe_ferox_MS2011ZA038.jpg') },
      { src: th('9/9c', 'Aloe_ferox_kz01.jpg', 1280), alt: 'Rosette de feuilles épaisses et épineuses', caption: 'Rosette de feuilles épineuses', credit: cc('Krzysztof Ziarnek, Kenraiz', 'CC BY-SA 4.0', 'Aloe_ferox_kz01.jpg') },
      { src: th('c/c2', 'Aloe_ferox_flowers.JPG', 1280), alt: 'Fleurs d’aloès du Cap sur fond de ciel bleu', caption: 'Floraison en hiver austral', credit: { author: 'Andrew Massyn', license: 'Domaine public', url: `${F}Aloe_ferox_flowers.JPG`, source: 'Wikimedia Commons' } },
    ],
  },
];

export const medPlantBySlug = (slug: string) => MED_PLANTS.find((p) => p.slug === slug);
