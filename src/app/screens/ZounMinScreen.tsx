import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  MoveRight, ArrowUpRight, CornerRightDown, Plus, Minus, Mouse, ChevronRight, Search,
  Droplets, Sprout, Recycle, Gem, Waves, Sun, Check,
  Leaf, Flower, Flower2, Clover, LeafyGreen, TreeDeciduous, TreePine, Trees, TreePalm, Bird,
  Bean, Nut, ScrollText, FlaskConical, Microscope, Atom, Droplet, Wheat, Cherry, Citrus, Carrot,
  Mountain, CloudRain, Shovel, Shrub, HandHeart, BookOpen, Feather, Archive, Sunrise, Handshake,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LandingNav } from '../components/LandingNav';
import { LandingFooter } from '../components/LandingFooter';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  tone, FONT, INK, H2, H3, LEAD, BODY, RAIL, IMG_BG, pad,
  Arrow, BtnOutline, BtnDark, TextLink, Eyebrow, useRail, RailControls,
  FloatStyle, Watermarks, LinkDark, PhotoCredit,
} from './zounmin/ui';
import type { Mark, Credit } from './zounmin/ui';
import { MED_PLANTS, FEATURED_COUNT, th, cc } from './zounmin/medicinales';

/* ==========================================================================
   ZOUN-MIN — direction artistique inspirée de cosentino.com (titres capitales
   très fins, angles vifs, boutons rectangulaires, flèches longues, onglet jaune)
   habillée d'un nuancier botanique : chaque section porte sa propre teinte
   (sauge, forêt, karité, eucalyptus, bissap, argile, mousse, indigo, baobab…).
   Chaque section définit --paper (fond) et --ink (texte) ; tous les composants
   (boutons, filets, carrousels) s'y adaptent automatiquement.
   Règle images : chaque photo n'apparaît qu'UNE seule fois sur la page.
   ========================================================================== */

const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  // Héros (diaporama) : uniquement des plantes médicinales de la bibliothèque
  heroBaobab: th('3/3c', 'Adansonia_digitata%2C_Popenguine%2C_S%C3%A9n%C3%A9gal.jpg', 1920),
  heroMoringa: th('3/39', '%C3%81rbol_de_Moringa.jpg', 1920),
  heroKinkeliba: th('d/d6', 'Combretum_micranthum_MS4291.JPG', 1920),
  heroAloe: th('6/66', 'Flowering_aloes_%289258479469%29.jpg', 1920),
  // Vision
  vision: u('1570742544137-3a469196c32b', 1600),
  // Forêts
  medicinal: u('1570295835271-04c05b4ed943', 900),
  aromatic: th('c/c7', 'Plante_citronnelle_au_B%C3%A9nin.jpg', 960),
  food: th('e/e5', 'Sanleaf_Moringa.jpg', 960),
  nursery: u('1625758477842-ac2296b6b78a', 900),
  biodiversity: u('1617157382389-771cf2691904', 900),
  pedagogic: u('1730660338791-8d63548efc75', 900),
  // Patrimoine (nuancier)
  roots: u('1611072852766-94c5cd01d2f5', 600),
  leaves: u('1788963704659-ddbef83daecc', 600),
  seeds: u('1543208541-0961a29a8c3d', 600),
  hibiscus: th('3/30', '%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%88%E0%B8%B5%E0%B9%8A%E0%B8%A2%E0%B8%9A%E0%B9%81%E0%B8%94%E0%B8%87_Hibiscus_sabdariffa_Linn._%E0%B8%A7%E0%B8%87%E0%B8%A8%E0%B9%8C_MALVACEAE_%281%29.jpg', 960),
  bissap: u('1713289590440-3159f2d6063c', 600),
  herbarium: u('1720714411283-4fddb1c74ea9', 600),
  // Recherche
  phyto: u('1609138429624-82b48e5f4cb0', 1000),
  ethno: u('1720714412195-5ea918a09210', 1000),
  mineral: u('1725205782568-bf826e53b827', 1000),
  nutritionResearch: u('1768729340925-2749ecdc211c', 1000),
  formulation: u('1764272778267-ffaec1cd766a', 1000),
  // Nutrition
  legumes: u('1765144815957-6bc44c13fc2c', 1400),
  spices: u('1623569559000-c3031217d717', 800),
  ginger: u('1635843104103-ddd88e1c5141', 800),
  infusion: u('1620490448396-d03342d5f352', 800),
  // Environnement
  water: u('1682765009789-7e36a383a628', 1400),
  soilHands: u('1590682680695-43b964a3ae17', 800),
  // Agroforesterie
  farmer: u('1741874299706-2b8e16839aaa', 1400),
  seedlings: u('1623008922946-c64327c03a59', 900),
  // Profils
  pProducer: u('1704270269291-378a379249f9', 1400),
  pCoop: u('1509100194014-d49809396daa', 1400),
  pStudent: u('1607844475769-19cc63cbbc23', 1400),
  pResearcher: u('1766297246935-b0546638f63e', 1400),
  pHealer: u('1622182476528-da0467612510', 1400),
  pNutrition: u('1790689339635-19d6ea152aa4', 1400),
  pCitizen: u('1740900883661-402dca5508b3', 1400),
  // Bibliothèque
  library: u('1720714411649-74f22df976f5', 1200),
  // Engagement
  ePreserve: u('1642086069337-8043ef96e29b', 1000),
  eDocument: u('1681390367143-9862b755cb5c', 1000),
  eStudy: u('1631816290138-9f0f79cada3b', 1000),
  eProduce: u('1746014929708-fcb859fd3185', 1000),
  eValue: u('1676852148076-7a92002419f3', 1000),
  // Citation
  canopy: u('1714141815674-073d530e4a4c', 2000),
};

/* Photos botaniques Wikimedia Commons : espèce vérifiée par la catégorie Commons,
   crédit auteur + licence affiché sous l’image (exigence CC BY / CC BY-SA). */
const CREDIT: Record<'heroBaobab' | 'heroMoringa' | 'heroKinkeliba' | 'heroAloe' | 'aromatic' | 'food' | 'hibiscus', Credit> = {
  heroBaobab: cc('Nickos', 'CC BY-SA 4.0', 'Adansonia_digitata%2C_Popenguine%2C_S%C3%A9n%C3%A9gal.jpg'),
  heroKinkeliba: cc('Marco Schmidt', 'CC BY-SA 2.5', 'Combretum_micranthum_MS4291.JPG'),
  heroAloe: cc('South African Tourism', 'CC BY 2.0', 'Flowering_aloes_%289258479469%29.jpg'),
  heroMoringa: cc('EEIM', 'CC BY-SA 4.0', '%C3%81rbol_de_Moringa.jpg'),
  aromatic: cc('Adoscam', 'CC BY-SA 4.0', 'Plante_citronnelle_au_B%C3%A9nin.jpg'),
  food: cc('Micha089', 'CC BY-SA 4.0', 'Sanleaf_Moringa.jpg'),
  hibiscus: cc('PEAK99', 'CC BY 3.0', '%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%88%E0%B8%B5%E0%B9%8A%E0%B8%A2%E0%B8%9A%E0%B9%81%E0%B8%94%E0%B8%87_Hibiscus_sabdariffa_Linn._%E0%B8%A7%E0%B8%87%E0%B8%A8%E0%B9%8C_MALVACEAE_%281%29.jpg'),
};

/* ---------- Contenus ---------- */

/* Chaque diapositive met en scène une plante médicinale de la bibliothèque et
   renvoie vers sa fiche (nom et nom latin repris de MED_PLANTS). */
const SLIDES = [
  { word: 'Forêts', slug: 'baobab', img: IMG.heroBaobab, alt: 'Baobab au feuillage dense en saison des pluies, Popenguine, Sénégal', sub: 'L’arbre de vie des savanes', credit: CREDIT.heroBaobab },
  { word: 'Plantes', slug: 'moringa', img: IMG.heroMoringa, alt: 'Rameaux de moringa en fleurs sous un ciel bleu', sub: 'Plante de grandes vertus', credit: CREDIT.heroMoringa },
  { word: 'Savoirs', slug: 'kinkeliba', img: IMG.heroKinkeliba, alt: 'Feuillage de kinkéliba portant ses fruits ailés', sub: 'La tisane des savoirs ancestraux', credit: CREDIT.heroKinkeliba },
  { word: 'Territoires', slug: 'aloes-du-cap', img: IMG.heroAloe, alt: 'Colline couverte d’aloès du Cap en fleurs', sub: 'Emblème des collines d’Afrique australe', credit: CREDIT.heroAloe },
].map((sl) => {
  const plant = MED_PLANTS.find((p) => p.slug === sl.slug)!;
  return { ...sl, name: plant.name, latin: plant.latin, href: `/zoun-min/plantes-medicinales/${plant.slug}` };
});

const SECTIONS = [
  { id: 'vision', label: 'Vision' },
  { id: 'forets', label: 'Forêts ZOUN-MIN' },
  { id: 'patrimoine', label: 'Patrimoine botanique' },
  { id: 'recherche', label: 'Recherche' },
  { id: 'nutrition', label: 'Nutrition naturelle' },
  { id: 'environnement', label: 'Eau, sols & minéraux' },
  { id: 'agroforesterie', label: 'Agroforesterie' },
  { id: 'profils', label: 'Profils' },
  { id: 'bibliotheque', label: 'Bibliothèque' },
  { id: 'medecines', label: 'Médecines douces' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'rejoindre', label: 'Rejoindre' },
];

const FOREST_PARTS = [
  { title: 'Jardins de plantes médicinales', text: 'Conservation et identification des espèces traditionnellement utilisées dans les pratiques de soin.', img: IMG.medicinal, alt: 'Aloès cultivé dans un jardin' },
  { title: 'Forêts aromatiques', text: 'Développement de plantes riches en composés aromatiques et en substances naturelles d’intérêt.', img: IMG.aromatic, alt: 'Touffes de citronnelle plantées au Bénin', credit: CREDIT.aromatic },
  { title: 'Espaces de plantes alimentaires', text: 'Valorisation des espèces contribuant à la diversité nutritionnelle.', img: IMG.food, alt: 'Rameaux de moringa aux fines folioles', credit: CREDIT.food },
  { title: 'Collections d’arbres et de plantes forestières', text: 'Préservation des espèces locales et développement de pépinières.', img: IMG.nursery, alt: 'Pépinière de jeunes arbres' },
  { title: 'Espaces de biodiversité', text: 'Observation et protection de la faune, des insectes pollinisateurs et des écosystèmes.', img: IMG.biodiversity, alt: 'Abeille butinant une fleur' },
  { title: 'Zones botaniques et pédagogiques', text: 'Apprentissage, documentation et découverte des propriétés des différentes espèces.', img: IMG.pedagogic, alt: 'Allée d’un jardin botanique tropical' },
];

const RES_FILTERS = ['Toutes les ressources', 'Racines', 'Feuilles', 'Graines & fruits', 'Fleurs', 'Herbier'] as const;
type ResFilter = (typeof RES_FILTERS)[number];

const RESOURCES: { name: string; cat: Exclude<ResFilter, 'Toutes les ressources'>; img: string; alt: string; note: string; credit?: Credit }[] = [
  { name: 'Racines', cat: 'Racines', img: IMG.roots, alt: 'Racines séchées et fibres végétales', note: 'Racines séchées' },
  { name: 'Feuilles', cat: 'Feuilles', img: IMG.leaves, alt: 'Feuilles et fleurs séchées dans un bocal', note: 'Feuilles séchées' },
  { name: 'Graines & noix', cat: 'Graines & fruits', img: IMG.seeds, alt: 'Assortiment de graines et de noix séchées', note: 'Graines et noix' },
  { name: 'Fleurs', cat: 'Fleurs', img: IMG.hibiscus, alt: 'Fleur d’Hibiscus sabdariffa, la plante du bissap', note: 'Fleur de bissap', credit: CREDIT.hibiscus },
  { name: 'Calices', cat: 'Fleurs', img: IMG.bissap, alt: 'Calices de bissap séchés dans une calebasse', note: 'Bissap · calices séchés' },
  { name: 'Herbier', cat: 'Herbier', img: IMG.herbarium, alt: 'Planche d’herbier', note: 'Spécimen de référence' },
];

const HERITAGE_AXES = [
  'Identification botanique et classification des espèces.',
  'Origine géographique et conditions naturelles de développement.',
  'Usages traditionnels et pratiques culturelles associées.',
  'Compositions et propriétés étudiées par la recherche scientifique.',
  'Applications alimentaires, aromatiques et cosmétiques.',
  'Travaux de recherche et résultats d’analyses.',
  'Conditions de conservation, de transformation et de valorisation.',
];

const RESEARCH = [
  { title: 'Recherche phytochimique', tag: 'Phytochimie', text: 'Étude des constituants naturels des plantes, identification des molécules d’intérêt et analyse de leurs caractéristiques.', img: IMG.phyto, alt: 'Cultures végétales en tubes de laboratoire' },
  { title: 'Recherche ethnobotanique', tag: 'Ethnobotanique', text: 'Documentation des usages traditionnels, des pratiques locales et des connaissances transmises par les communautés.', img: IMG.ethno, alt: 'Spécimen d’herbier' },
  { title: 'Recherche minérale', tag: 'Minéraux', text: 'Étude des ressources minérales naturelles, de leur composition et de leurs applications potentielles dans les domaines nutritionnels et scientifiques.', img: IMG.mineral, alt: 'Texture d’argile minérale' },
  { title: 'Recherche nutritionnelle', tag: 'Nutrition', text: 'Exploration des plantes alimentaires, des épices, des graines, des fruits et des ressources naturelles susceptibles d’enrichir la diversité alimentaire.', img: IMG.nutritionResearch, alt: 'Curcuma frais, séché et en poudre' },
  { title: 'Innovation et formulation', tag: 'Formulation', text: 'Développement de projets de transformation et de formulation à partir de matières premières naturelles, dans le respect des exigences de qualité, de sécurité et de réglementation.', img: IMG.formulation, alt: 'Flacons de pétales séchés' },
];

const NUTRITION = [
  { title: 'Préparations végétales', text: 'Bouillies enrichies, infusions et préparations alimentaires traditionnelles.' },
  { title: 'Compléments nutritionnels', text: 'Exploration de formulations à base de plantes, de vitamines et de minéraux, après évaluation de leur sécurité et de leur intérêt nutritionnel.' },
  { title: 'Épices et aromates', text: 'Valorisation des plantes aromatiques dans les préparations culinaires.' },
  { title: 'Ressources protéiques végétales', text: 'Valorisation des légumineuses, champignons et autres sources végétales.' },
  { title: 'Boissons naturelles', text: 'Développement de préparations issues de ressources locales sélectionnées.' },
  { title: 'Alimentation traditionnelle', text: 'Documentation et modernisation des pratiques alimentaires patrimoniales.' },
];

const ENVIRONMENT: { text: string; Icon: LucideIcon }[] = [
  { text: 'La connaissance et la préservation des ressources hydriques.', Icon: Droplets },
  { text: 'L’amélioration de la qualité et de la fertilité des sols.', Icon: Sprout },
  { text: 'La valorisation des matières organiques et du compostage.', Icon: Recycle },
  { text: 'L’étude des ressources minérales et de leurs caractéristiques.', Icon: Gem },
  { text: 'La préservation des équilibres écologiques.', Icon: Waves },
  { text: 'Le développement de pratiques agricoles respectueuses des écosystèmes.', Icon: Sun },
];

const SPECIES = [
  'Le moringa',
  'L’eucalyptus, selon les conditions écologiques locales',
  'Les espèces fruitières et forestières',
  'Les plantes aromatiques et médicinales locales',
  'Les espèces alimentaires à forte valeur nutritionnelle',
  'Les arbres et végétaux favorisant la biodiversité',
];

type ProfileId = 'producteur' | 'cooperative' | 'etudiant' | 'chercheur' | 'tradipraticien' | 'nutrition' | 'particulier';

const PROFILES: { id: ProfileId; tab: string; question: string; lead: string; text: string[]; cta: string; img: string; alt: string }[] = [
  {
    id: 'producteur', tab: 'Producteur agricole',
    question: 'Vous êtes producteur agricole ?',
    lead: 'Faites de votre exploitation un espace de production et de préservation du patrimoine naturel.',
    text: [
      'En rejoignant le programme ZOUN-MIN associé à AAGRO, vous diversifiez votre exploitation grâce à l’intégration de plantes médicinales, aromatiques, alimentaires et forestières.',
      'Vous participez à la constitution de collections végétales, au développement de nouvelles filières de production et à la valorisation des ressources botaniques locales.',
      'Votre exploitation contribue ainsi à un réseau agricole qui associe production, biodiversité et valorisation économique.',
    ],
    cta: 'Devenir producteur partenaire', img: IMG.pProducer, alt: 'Productrice debout dans son champ, tenant sa récolte',
  },
  {
    id: 'cooperative', tab: 'Agriculteur, éleveur, coopérative',
    question: 'Vous êtes agriculteur, éleveur ou membre d’une coopérative ?',
    lead: 'Associez vos activités à une démarche de valorisation durable des ressources naturelles.',
    text: [
      'ZOUN-MIN vous ouvre des perspectives de diversification à travers les plantations complémentaires, les espaces agroforestiers et la valorisation des ressources végétales et alimentaires.',
      'Vous participez également à la transmission des pratiques locales et à la constitution d’un patrimoine botanique collectif.',
    ],
    cta: 'Rejoindre le réseau des producteurs', img: IMG.pCoop, alt: 'Agricultrice souriante plantant dans un potager',
  },
  {
    id: 'etudiant', tab: 'Étudiant',
    question: 'Vous êtes étudiant ou jeune passionné de botanique ?',
    lead: 'Transformez votre curiosité pour la nature en connaissances et en compétences.',
    text: [
      'Découvrez les espèces végétales, leurs caractéristiques, leurs milieux de développement et leurs différentes applications.',
      'Participez aux activités de documentation, d’observation, de pépinière, de conservation et aux programmes pédagogiques.',
      'ZOUN-MIN constitue un environnement d’apprentissage et de découverte pour les jeunes qui souhaitent développer leurs connaissances dans les domaines de la botanique, de l’agriculture, de l’environnement et des sciences naturelles.',
    ],
    cta: 'Participer aux activités pédagogiques', img: IMG.pStudent, alt: 'Jeune femme observant des plantes',
  },
  {
    id: 'chercheur', tab: 'Chercheur & laboratoire',
    question: 'Vous êtes chercheur, botaniste ou professionnel de laboratoire ?',
    lead: 'Mettez votre expertise au service d’un patrimoine naturel riche en possibilités de recherche.',
    text: [
      'ZOUN-MIN favorise les collaborations scientifiques autour de l’identification des espèces, de l’ethnobotanique, de la phytochimie, de la nutrition, de la biodiversité et de l’étude des ressources minérales.',
      'Vous contribuez à la production de connaissances documentées, à l’analyse des ressources et à l’exploration de nouvelles applications.',
    ],
    cta: 'Proposer une collaboration scientifique', img: IMG.pResearcher, alt: 'Chercheuse observant un échantillon au microscope',
  },
  {
    id: 'tradipraticien', tab: 'Tradipraticien',
    question: 'Vous êtes tradipraticien ou détenteur de connaissances ancestrales ?',
    lead: 'Votre savoir constitue une part essentielle de notre patrimoine collectif.',
    text: [
      'ZOUN-MIN accorde une place importante aux connaissances transmises par les communautés et les générations précédentes.',
      'Vous pouvez contribuer à la documentation des usages traditionnels, à l’identification des espèces, à la transmission des pratiques culturelles et à la préservation des connaissances botaniques.',
      'Votre contribution s’inscrit dans une démarche de respect des communautés, de reconnaissance des savoirs et de partage encadré des connaissances.',
    ],
    cta: 'Transmettre vos connaissances', img: IMG.pHealer, alt: 'Aînée souriante au milieu d’un jardin',
  },
  {
    id: 'nutrition', tab: 'Nutrition & transformation',
    question: 'Vous êtes professionnel de la nutrition, du bien-être ou de la transformation ?',
    lead: 'Explorez de nouvelles ressources naturelles et participez à l’émergence de solutions innovantes.',
    text: [
      'Accédez à un environnement de collaboration autour des matières premières végétales, des préparations alimentaires, des ressources aromatiques et des formulations naturelles.',
      'Vous pouvez participer à des projets de recherche, de transformation, de développement de produits et de valorisation des ressources locales.',
    ],
    cta: 'Développer un partenariat', img: IMG.pNutrition, alt: 'Cheffe souriante préparant des légumes frais',
  },
  {
    id: 'particulier', tab: 'Particulier',
    question: 'Vous êtes un particulier sensible à la nature et à votre bien-être ?',
    lead: 'Redécouvrez les richesses naturelles et les pratiques qui rapprochent l’homme de son environnement.',
    text: [
      'Explorez les ressources botaniques, découvrez les traditions alimentaires, apprenez à reconnaître les plantes et familiarisez-vous avec les principes d’une utilisation responsable des ressources naturelles.',
      'Participez également aux activités de découverte, aux visites pédagogiques et aux initiatives de préservation de la biodiversité.',
    ],
    cta: 'Découvrir ZOUN-MIN', img: IMG.pCitizen, alt: 'Femme souriante découvrant les plantes d’un jardin',
  },
];

const LIBRARY_FILTERS = ['Toutes', 'Arbres', 'Plantes aromatiques', 'Plantes alimentaires', 'Plantes médicinales'] as const;
type LibFilter = (typeof LIBRARY_FILTERS)[number];

const FICHE_PAGES: Record<string, string> = { Moringa: 'moringa', Baobab: 'baobab', 'Kinkéliba': 'kinkeliba', Bissap: 'bissap' };

const FICHES: { name: string; latin: string; family: string; territory: string; uses: string; cat: Exclude<LibFilter, 'Toutes'>; status: 'Documentée' | 'En cours' }[] = [
  { name: 'Moringa', latin: 'Moringa oleifera', family: 'Moringaceae', territory: 'Afrique de l’Ouest et de l’Est', uses: 'Feuilles consommées en sauces et en poudres', cat: 'Plantes alimentaires', status: 'Documentée' },
  { name: 'Baobab', latin: 'Adansonia digitata', family: 'Malvaceae', territory: 'Savanes africaines', uses: 'Pulpe du fruit, feuilles, fibres de l’écorce', cat: 'Arbres', status: 'Documentée' },
  { name: 'Kinkéliba', latin: 'Combretum micranthum', family: 'Combretaceae', territory: 'Sahel et Afrique de l’Ouest', uses: 'Feuilles préparées en infusion traditionnelle', cat: 'Plantes médicinales', status: 'En cours' },
  { name: 'Bissap', latin: 'Hibiscus sabdariffa', family: 'Malvaceae', territory: 'Afrique de l’Ouest', uses: 'Calices utilisés en boissons et confitures', cat: 'Plantes alimentaires', status: 'Documentée' },
  { name: 'Karité', latin: 'Vitellaria paradoxa', family: 'Sapotaceae', territory: 'Zone soudano-sahélienne', uses: 'Beurre issu des amandes, usages alimentaires et cosmétiques', cat: 'Arbres', status: 'Documentée' },
  { name: 'Citronnelle', latin: 'Cymbopogon citratus', family: 'Poaceae', territory: 'Régions tropicales', uses: 'Feuilles aromatiques en cuisine et en infusion', cat: 'Plantes aromatiques', status: 'Documentée' },
  { name: 'Neem', latin: 'Azadirachta indica', family: 'Meliaceae', territory: 'Naturalisé dans de nombreuses régions d’Afrique', uses: 'Arbre d’ombrage, usages domestiques traditionnels', cat: 'Plantes médicinales', status: 'En cours' },
  { name: 'Gingembre', latin: 'Zingiber officinale', family: 'Zingiberaceae', territory: 'Cultivé en Afrique de l’Ouest', uses: 'Rhizome utilisé en épice et en boissons', cat: 'Plantes aromatiques', status: 'Documentée' },
];

const COMMITMENTS = [
  { title: 'Préserver', text: 'Protéger les espèces végétales et les ressources naturelles.', img: IMG.ePreserve, alt: 'Forêt luxuriante à flanc de montagne', target: 'forets' },
  { title: 'Documenter', text: 'Recueillir et transmettre les connaissances botaniques et traditionnelles.', img: IMG.eDocument, alt: 'Racines séchées disposées comme des spécimens', target: 'bibliotheque' },
  { title: 'Étudier', text: 'Encourager la recherche et l’analyse scientifique.', img: IMG.eStudy, alt: 'Chercheur au microscope dans un laboratoire', target: 'recherche' },
  { title: 'Produire', text: 'Développer les jardins, les forêts médicinales et les plantations agroforestières.', img: IMG.eProduce, alt: 'Agricultrice souriante récoltant des légumes-feuilles', target: 'agroforesterie' },
  { title: 'Valoriser', text: 'Favoriser les applications agricoles, alimentaires, nutritionnelles, cosmétiques et industrielles des ressources naturelles.', img: IMG.eValue, alt: 'Flacons d’huiles végétales et fleurs séchées', target: 'nutrition' },
];

/* ---------- Utilitaires locaux (primitives partagées : ./zounmin/ui) ---------- */

const nf = (n: number) => n.toLocaleString('fr-FR');

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* Icônes botaniques en filigrane : placements propres à chaque section */
const MARKS: Record<string, Mark[]> = {
  medecines: [
    { I: TreeDeciduous, c: '-top-12 -left-12 w-[18rem] h-[18rem] -rotate-6', mobile: true },
    { I: Flower2, c: '-bottom-10 -right-10 w-[17rem] h-[17rem] rotate-12', mobile: true },
    { I: Leaf, c: 'top-[16%] right-[30%] w-24 h-24 rotate-45' },
    { I: Nut, c: 'bottom-[22%] left-[40%] w-20 h-20' },
    { I: Sprout, c: 'top-[48%] left-[4%] w-24 h-24 -rotate-12' },
  ],
  intro: [
    { I: Leaf, c: '-top-8 -right-10 w-[20rem] h-[20rem] rotate-[24deg]', mobile: true },
    { I: Sprout, c: 'bottom-6 -left-8 w-[13rem] h-[13rem] -rotate-6', mobile: true },
    { I: Flower2, c: 'top-[38%] left-[34%] w-24 h-24 rotate-12' },
    { I: Clover, c: 'top-12 left-[8%] w-20 h-20 -rotate-12' },
    { I: LeafyGreen, c: 'bottom-10 right-[30%] w-32 h-32 rotate-6' },
  ],
  vision: [
    { I: TreeDeciduous, c: '-bottom-16 -left-10 w-[19rem] h-[19rem]', mobile: true },
    { I: Sun, c: 'top-10 right-[8%] lg:right-[54%] w-24 h-24', mobile: true },
    { I: Bird, c: 'top-[42%] left-[30%] w-20 h-20 -rotate-12' },
    { I: Sprout, c: 'bottom-10 left-[38%] w-28 h-28 rotate-6' },
  ],
  forets: [
    { I: TreePine, c: '-top-10 -left-14 w-[22rem] h-[22rem] -rotate-6', mobile: true },
    { I: Trees, c: 'top-24 -right-16 w-[24rem] h-[24rem] rotate-3', mobile: true },
    { I: Bird, c: 'top-[10%] right-[32%] w-20 h-20 -rotate-12' },
    { I: TreeDeciduous, c: '-bottom-20 left-[32%] w-[20rem] h-[20rem]' },
    { I: Leaf, c: 'top-[46%] left-[5%] w-24 h-24 rotate-45' },
    { I: Sprout, c: 'bottom-24 right-[8%] w-28 h-28 rotate-12' },
  ],
  patrimoine: [
    { I: Leaf, c: '-top-12 right-[6%] w-[18rem] h-[18rem] rotate-45', mobile: true },
    { I: Bean, c: 'top-[36%] -left-12 w-[14rem] h-[14rem] -rotate-12', mobile: true },
    { I: Flower, c: 'bottom-10 -right-10 w-[16rem] h-[16rem] rotate-12' },
    { I: Nut, c: 'bottom-[6%] left-[40%] w-24 h-24 rotate-6' },
    { I: ScrollText, c: 'top-[14%] left-[42%] w-20 h-20 -rotate-6' },
  ],
  recherche: [
    { I: FlaskConical, c: '-top-6 right-[8%] w-[16rem] h-[16rem] rotate-12', mobile: true },
    { I: Microscope, c: 'bottom-10 -left-8 w-[15rem] h-[15rem] -rotate-6', mobile: true },
    { I: Atom, c: 'top-[14%] left-[46%] w-24 h-24' },
    { I: Leaf, c: '-bottom-12 -right-6 w-[14rem] h-[14rem] -rotate-[30deg]' },
    { I: Droplet, c: 'top-[50%] left-[4%] w-16 h-16' },
  ],
  nutrition: [
    { I: Flower2, c: '-top-14 -left-14 w-[20rem] h-[20rem] rotate-12', mobile: true },
    { I: Wheat, c: 'top-[42%] -right-10 w-[18rem] h-[18rem] -rotate-12', mobile: true },
    { I: Cherry, c: 'bottom-24 left-[36%] w-28 h-28 rotate-6' },
    { I: Bean, c: '-bottom-8 -left-6 w-[12rem] h-[12rem] rotate-45' },
    { I: Citrus, c: 'top-[18%] left-[48%] w-20 h-20' },
    { I: Carrot, c: 'bottom-[32%] right-[30%] w-24 h-24 -rotate-12' },
  ],
  environnement: [
    { I: Droplets, c: '-top-8 right-[10%] w-[16rem] h-[16rem]', mobile: true },
    { I: Mountain, c: '-bottom-10 -left-14 w-[20rem] h-[20rem]', mobile: true },
    { I: Waves, c: 'top-[26%] left-[42%] w-28 h-28' },
    { I: Sun, c: 'top-12 left-[6%] w-20 h-20' },
    { I: CloudRain, c: 'bottom-[22%] right-[4%] w-24 h-24' },
  ],
  argile: [
    { I: Gem, c: '-top-6 -left-6 w-36 h-36 -rotate-12', mobile: true },
    { I: Sprout, c: '-bottom-8 -right-8 w-48 h-48 rotate-12', mobile: true },
    { I: Recycle, c: 'top-[46%] right-6 w-16 h-16' },
  ],
  mousse: [
    { I: TreePalm, c: '-bottom-12 -left-8 w-[18rem] h-[18rem]', mobile: true },
    { I: Sun, c: 'top-10 right-[8%] lg:right-[54%] w-24 h-24', mobile: true },
    { I: Wheat, c: 'top-[40%] left-[34%] w-24 h-24 -rotate-6' },
  ],
  moringa: [
    { I: Shovel, c: 'bottom-10 -right-8 w-[14rem] h-[14rem] rotate-12', mobile: true },
    { I: Sprout, c: 'bottom-[36%] -left-10 w-[16rem] h-[16rem] -rotate-6', mobile: true },
    { I: LeafyGreen, c: 'bottom-[14%] left-[46%] w-24 h-24' },
    { I: Droplets, c: 'bottom-[52%] right-[6%] w-20 h-20' },
  ],
  profils: [
    { I: Shrub, c: '-top-10 -right-10 w-[18rem] h-[18rem]', mobile: true },
    { I: Sprout, c: '-bottom-14 left-[6%] w-[16rem] h-[16rem] rotate-6', mobile: true },
    { I: Clover, c: 'top-[14%] left-[46%] w-20 h-20 -rotate-12' },
    { I: HandHeart, c: 'bottom-[20%] right-[6%] w-24 h-24' },
  ],
  bibliotheque: [
    { I: BookOpen, c: '-top-8 -left-10 w-[18rem] h-[18rem] -rotate-6', mobile: true },
    { I: Feather, c: 'top-[40%] -right-10 w-[16rem] h-[16rem] rotate-12', mobile: true },
    { I: ScrollText, c: '-bottom-10 left-[40%] w-[14rem] h-[14rem]' },
    { I: Leaf, c: 'bottom-[30%] -left-8 w-32 h-32 rotate-45' },
    { I: Archive, c: 'top-[16%] left-[46%] w-20 h-20' },
  ],
  engagement: [
    { I: TreeDeciduous, c: '-top-16 -right-16 w-[26rem] h-[26rem]', mobile: true },
    { I: Recycle, c: '-bottom-8 -left-8 w-[14rem] h-[14rem] rotate-12', mobile: true },
    { I: Sunrise, c: 'bottom-12 right-[30%] w-28 h-28' },
    { I: Handshake, c: 'top-[14%] left-[44%] w-20 h-20' },
  ],
  rejoindre: [
    { I: LeafyGreen, c: '-top-10 left-[30%] w-[16rem] h-[16rem] -rotate-12', mobile: true },
    { I: Sprout, c: '-bottom-10 -left-10 w-[18rem] h-[18rem]', mobile: true },
    { I: Clover, c: 'top-[20%] -right-8 w-[12rem] h-[12rem] rotate-12' },
    { I: Handshake, c: 'bottom-[12%] right-[30%] w-24 h-24' },
  ],
};

/* ========================================================================== */

export default function ZounMinScreen({ onStart }: { onStart: () => void }) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState('');
  const [resFilter, setResFilter] = useState<ResFilter>('Toutes les ressources');
  const [openAxis, setOpenAxis] = useState<number | null>(null);
  const [hectares, setHectares] = useState(2);
  const [share, setShare] = useState<5 | 10>(5);
  const [profile, setProfile] = useState<ProfileId>('producteur');
  const [query, setQuery] = useState('');
  const [libFilter, setLibFilter] = useState<LibFilter>('Toutes');
  const [form, setForm] = useState({ name: '', email: '', profile: 'producteur' as ProfileId, message: '', consent: false });
  const [sent, setSent] = useState(false);
  const [pastForm, setPastForm] = useState(false);

  const forestRail = useRail();
  const resRail = useRail();
  const researchRail = useRail();
  const engageRail = useRail();
  const medRail = useRail();
  const searchRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => { document.title = 'ZOUN-MIN — Les forêts de vie | HEALTHY PAGE'; }, []);

  // Diaporama du héros
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return;
    const t = window.setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5500);
    return () => window.clearInterval(t);
  }, [paused]);

  // Sous-navigation : section visible
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  // L'onglet « Participer » se retire dès que le formulaire est visible ou dépassé
  useEffect(() => {
    const el = document.getElementById('rejoindre');
    if (!el) return;
    let raf = 0;
    const check = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPastForm(el.getBoundingClientRect().top < window.innerHeight * 0.8));
    };
    check();
    // capture : reçoit aussi le défilement du conteneur de la route
    document.addEventListener('scroll', check, { capture: true, passive: true });
    window.addEventListener('resize', check);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('scroll', check, { capture: true });
      window.removeEventListener('resize', check);
    };
  }, []);

  const resources = useMemo(
    () => RESOURCES.filter((r) => resFilter === 'Toutes les ressources' || r.cat === resFilter),
    [resFilter],
  );
  useEffect(() => { resRail.reset(); }, [resFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  const fiches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FICHES.filter((f) =>
      (libFilter === 'Toutes' || f.cat === libFilter) &&
      (!q || [f.name, f.latin, f.family, f.territory, f.uses].some((v) => v.toLowerCase().includes(q))),
    );
  }, [query, libFilter]);

  const current = PROFILES.find((p) => p.id === profile)!;
  const area = hectares * 10000;
  const m2 = Math.round(area * (share / 100));

  const focusForm = () => window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
  const joinAs = (p: ProfileId) => {
    setForm((f) => ({ ...f, profile: p }));
    setSent(false);
    goTo('rejoindre');
    focusForm();
  };
  const openLibrary = () => {
    goTo('almanach');
    window.setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 700);
  };

  const s = SLIDES[slide];
  const atForm = pastForm;

  return (
    <div className={`relative min-h-screen ${tone('lin')} overflow-x-clip ${FONT} selection:bg-[#f2e56f] selection:text-[#2b2b2a]`}>
      <FloatStyle />
      <LandingNav onStart={onStart} />

      {/* Onglet latéral jaune (signature Cosentino « Demandez un devis ») */}
      <button
        onClick={() => joinAs(form.profile)}
        tabIndex={atForm ? -1 : 0}
        aria-hidden={atForm}
        className={`group fixed z-30 right-0 top-[44%] hidden md:inline-flex items-center gap-4 bg-[#f2e56f] hover:bg-[#ebdb4c] text-[#2b2b2a] font-semibold text-[15px] pl-7 pr-5 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-500 ${atForm ? 'translate-x-full opacity-0 pointer-events-none' : ''}`}
      >
        Participer au programme
        <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center transition-transform group-hover:translate-x-0.5"><ChevronRight className="w-4 h-4" strokeWidth={1.5} /></span>
      </button>
      <button
        onClick={() => joinAs(form.profile)}
        tabIndex={atForm ? -1 : 0}
        aria-hidden={atForm}
        className={`fixed z-30 bottom-4 left-4 md:hidden inline-flex items-center gap-2 bg-[#f2e56f] text-[#2b2b2a] font-semibold text-sm px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-all duration-500 ${atForm ? 'translate-y-24 opacity-0 pointer-events-none' : ''}`}
      >
        Participer <ChevronRight className="w-4 h-4" />
      </button>

      {/* ================= HÉROS ================= */}
      <section
        className="relative h-[calc(100svh-3.5rem)] sm:h-[calc(100svh-4rem)] min-h-[600px] max-h-[1000px] overflow-hidden bg-[#2b2b2a]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-label="ZOUN-MIN"
      >
        {SLIDES.map((sl, i) => (
          <div key={sl.word} className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === slide ? 'opacity-100' : 'opacity-0'}`} aria-hidden={i !== slide}>
            <ImageWithFallback
              src={sl.img}
              alt={sl.alt}
              className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-out ${i === slide ? 'scale-100' : 'scale-110'}`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/5 to-transparent" />

        <div className="relative h-full max-w-[1440px] mx-auto px-5 sm:px-10 flex flex-col justify-end pb-16 sm:pb-20">
          <p className="text-[11px] tracking-[0.45em] uppercase text-white/75">Zoun-Min</p>
          <p className="mt-3 max-w-[20rem] text-[15px] leading-snug text-white">
            Les forêts de vie, les plantes de grandes vertus et les ressources naturelles au service du bien-être humain
          </p>
          <ul className="mt-6 sm:mt-9">
            {SLIDES.map((sl, i) => (
              <li key={sl.word}>
                <button
                  onClick={() => setSlide(i)}
                  onMouseEnter={() => setSlide(i)}
                  onFocus={() => { setSlide(i); setPaused(true); }}
                  onBlur={() => setPaused(false)}
                  aria-pressed={i === slide}
                  className={`block text-left uppercase font-extralight leading-[0.98] tracking-[-0.01em] text-[2.6rem] sm:text-7xl lg:text-[5.6rem] transition-colors duration-500 ${i === slide ? 'text-white' : 'text-white/35 hover:text-white/70'}`}
                >
                  {sl.word}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Plante affichée : lien vers sa fiche + crédit photo */}
        <div className="absolute bottom-6 right-5 sm:right-28 hidden sm:flex flex-col items-end gap-2.5 text-right text-white max-w-[min(26rem,40vw)]">
          <Link to={s.href} className="group/fiche inline-flex items-baseline gap-2 text-sm">
            <span className="font-semibold underline-offset-4 group-hover/fiche:underline">{s.name}</span>
            <em className="text-white/75">{s.latin}</em>
            <ArrowUpRight strokeWidth={1.5} className="self-center w-4 h-4 transition-transform duration-300 group-hover/fiche:-translate-y-0.5 group-hover/fiche:translate-x-0.5" aria-hidden />
          </Link>
          <span className="text-xs text-white/75">{s.sub}</span>
          <PhotoCredit credit={s.credit} className="!text-[10px] text-white/55 hover:text-white" />
          <span className="mt-1 flex gap-1.5" aria-hidden>
            {SLIDES.map((sl, i) => <span key={sl.word} className={`h-px transition-all duration-500 ${i === slide ? 'w-8 bg-white' : 'w-4 bg-white/40'}`} />)}
          </span>
        </div>
        <div className="sm:hidden absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
        <div className="sm:hidden absolute top-4 right-5 left-5 flex flex-col items-end gap-1 text-right text-white">
          <Link to={s.href} className="inline-flex items-baseline gap-1.5 text-[13px]">
            <span className="font-semibold">{s.name}</span>
            <em className="text-white/75">{s.latin}</em>
            <ArrowUpRight strokeWidth={1.5} className="self-center w-3.5 h-3.5" aria-hidden />
          </Link>
          <PhotoCredit credit={s.credit} className="!text-[10px] text-white/60" />
        </div>
        <button onClick={() => goTo('introduction')} aria-label="Faire défiler vers le contenu" className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:block text-white/80 hover:text-white">
          <Mouse strokeWidth={1.1} className="w-7 h-7 animate-bounce [animation-duration:2.4s]" />
        </button>
      </section>

      {/* Sous-navigation */}
      <nav aria-label="Sections ZOUN-MIN" className="sticky top-14 sm:top-16 z-20 bg-[#f5f1e8]/95 backdrop-blur border-b border-[color-mix(in_srgb,var(--ink)_10%,transparent)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => goTo(sec.id)}
              aria-current={active === sec.id ? 'true' : undefined}
              className={`shrink-0 py-3.5 text-[13px] border-b transition-colors ${active === sec.id ? 'border-[var(--ink)] text-[var(--ink)]' : 'border-transparent text-[color-mix(in_srgb,var(--ink)_55%,transparent)] hover:text-[var(--ink)]'}`}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ================= INTRODUCTION ================= */}
      <section id="introduction" className="relative isolate scroll-mt-28 max-w-[1440px] mx-auto px-5 sm:px-10 pt-16 sm:pt-24 pb-20 sm:pb-28">
        <Watermarks marks={MARKS.intro} />
        <div className="max-w-3xl mx-auto text-center">
          <Eyebrow center>ZOUN-MIN · Healthy Page</Eyebrow>
          <h1 className="mt-5 uppercase font-light text-[2.2rem] sm:text-[2.9rem] leading-[1.05]">Retrouver l’essentiel au cœur de la nature</h1>
          <p className={`mt-6 max-w-xl mx-auto ${LEAD}`}>
            La nature possède un patrimoine extraordinaire. Apprenons à le préserver, à le comprendre et à en valoriser toutes les richesses.
          </p>
        </div>
        <div className="mt-14 sm:mt-20 grid lg:grid-cols-12 gap-8 lg:gap-10">
          <p className="lg:col-span-4 uppercase font-light text-xl sm:text-[1.4rem] leading-snug">
            Un concept dédié aux plantes de grandes vertus et aux ressources naturelles d’Afrique
          </p>
          <p className={`lg:col-span-4 ${BODY}`}>
            ZOUN-MIN est un concept dédié à la préservation, à la connaissance et à la valorisation des plantes de grandes vertus, des ressources botaniques, minérales et naturelles d’Afrique. À travers la création de jardins et de forêts médicinales, la transmission des savoirs ancestraux, la recherche botanique et le développement de nouvelles formulations naturelles, nous construisons un environnement où la nature, la connaissance et le bien-être humain se rencontrent.
          </p>
          <div className="lg:col-span-4">
            <p className={BODY}>
              <span className="font-semibold text-[var(--ink)]">Notre ambition :</span> faire de chaque territoire un espace de conservation, d’apprentissage, de production et de valorisation de son patrimoine naturel.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BtnDark onClick={() => goTo('vision')}>Découvrir l’univers ZOUN-MIN</BtnDark>
              <BtnOutline onClick={() => joinAs('producteur')}>Participer au programme</BtnOutline>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VISION ================= */}
      <section id="vision" className="scroll-mt-28">
        <div className={`relative isolate ${tone('sauge')}`}>
          <Watermarks marks={MARKS.vision} />
          <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2">
            <div className="px-5 sm:px-10 py-14 sm:py-20 flex flex-col justify-between gap-12">
              <div>
                <Eyebrow>Notre vision</Eyebrow>
                <h2 className={`mt-4 ${H2}`}>Réconcilier l’homme avec son patrimoine naturel</h2>
                <p className={`mt-6 max-w-md ${LEAD}`}>La nature constitue notre première source de vie, de ressources et de connaissances.</p>
              </div>
              <div><BtnOutline onClick={() => goTo('engagement')}>Notre engagement</BtnOutline></div>
            </div>
            <div className={`relative min-h-[380px] lg:min-h-[600px] ${IMG_BG}`}>
              <ImageWithFallback src={IMG.vision} alt="Allée de baobabs au crépuscule" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-12 gap-8 lg:gap-10">
          <h3 className={`lg:col-span-4 ${H3}`}>Savoirs traditionnels, botanique et innovation</h3>
          <p className={`lg:col-span-4 ${BODY}`}>
            Depuis des générations, les populations africaines entretiennent une relation étroite avec leur environnement. Les plantes, les arbres, les racines, les écorces, les feuilles, les fruits, les minéraux et les ressources aquatiques occupent une place importante dans les pratiques alimentaires, les traditions de soin et les modes de vie.
          </p>
          <div className={`lg:col-span-4 space-y-4 ${BODY}`}>
            <p>ZOUN-MIN entend préserver cet héritage et lui donner une nouvelle dimension à travers une démarche associant savoirs traditionnels, botanique, recherche scientifique, agriculture durable et innovation.</p>
            <p>Nous souhaitons contribuer à une meilleure connaissance des ressources naturelles africaines, à leur conservation et à leur valorisation économique, nutritionnelle, environnementale et scientifique.</p>
          </div>
        </div>
      </section>

      {/* ================= FORÊTS ================= */}
      <section id="forets" className={`relative isolate scroll-mt-28 ${tone('foret')}`}>
        <Watermarks marks={MARKS.forets} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <Eyebrow center>Les forêts ZOUN-MIN</Eyebrow>
            <h2 className={`mt-4 ${H2}`}>Des espaces naturels dédiés à la vie</h2>
            <p className={`mt-6 ${LEAD}`}>Et si chaque forêt devenait aussi un espace de connaissance, de découverte et de préservation du vivant ?</p>
            <p className={`mt-4 ${BODY}`}>
              Les forêts ZOUN-MIN sont des espaces aménagés pour accueillir, préserver et étudier une grande diversité de plantes à vertus traditionnelles, d’espèces alimentaires, aromatiques, médicinales et forestières. Inspirées notamment des traditions africaines liées aux forêts sacrées, elles associent biodiversité, transmission culturelle, observation botanique et recherche.
            </p>
          </div>

          <div className="mt-14 flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10">
            <p className="text-sm sm:w-72 shrink-0">Chaque espace est organisé autour de plusieurs composantes</p>
            <div className="flex-1"><RailControls rail={forestRail} label="Forêts" /></div>
          </div>
          <div ref={forestRail.ref} className={`mt-6 ${RAIL}`}>
            {FOREST_PARTS.map((p) => (
              <article key={p.title} className={`group relative snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[calc((100%_-_2rem)/3)] aspect-[4/5] overflow-hidden ${IMG_BG} text-white`}>
                <ImageWithFallback src={p.img} alt={p.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/0 to-black/70" />
                <h3 className="absolute top-6 left-6 right-6 text-[17px] font-medium leading-snug">{p.title}</h3>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-sm leading-relaxed text-white/90 max-w-xs">{p.text}</p>
                  <MoveRight strokeWidth={1} className="mt-5 w-8 h-8 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                </div>
                {p.credit && <PhotoCredit credit={p.credit} className="absolute bottom-2 right-3 max-w-[70%] text-right !text-[10px] text-white/60 hover:text-white" />}
              </article>
            ))}
          </div>

          <div className="mt-12 grid lg:grid-cols-12 gap-6 items-end">
            <p className="lg:col-span-8 uppercase font-light text-xl sm:text-[1.6rem] leading-snug">
              Chaque forêt devient ainsi un patrimoine vivant, un espace de production et un centre de transmission des connaissances.
            </p>
            <div className="lg:col-span-4 lg:text-right">
              <BtnOutline onClick={() => joinAs('particulier')}>Découvrir les forêts ZOUN-MIN</BtnOutline>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PATRIMOINE ================= */}
      <section id="patrimoine" className={`relative isolate scroll-mt-28 ${tone('karite')}`}>
        <Watermarks marks={MARKS.patrimoine} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-4">
              <Eyebrow>Le patrimoine botanique africain</Eyebrow>
              <h2 className={`mt-4 ${H2}`}>Redonner de la valeur aux connaissances ancestrales</h2>
            </div>
            <div className="lg:col-span-4 space-y-4">
              <p className={LEAD}>Des générations de connaissances, des milliers de ressources naturelles et un patrimoine à transmettre.</p>
              <p className={BODY}>L’Afrique possède une diversité botanique remarquable et des traditions ethnobotaniques profondément ancrées dans ses sociétés.</p>
            </div>
            <div className={`lg:col-span-4 space-y-4 ${BODY}`}>
              <p>ZOUN-MIN s’intéresse particulièrement aux connaissances relatives aux plantes, aux racines, aux écorces, aux feuilles, aux graines, aux fruits et aux autres ressources naturelles traditionnellement utilisées dans les pratiques alimentaires et de bien-être.</p>
              <p>Notre démarche consiste à collecter, documenter, identifier et organiser ces connaissances afin de constituer un véritable répertoire du patrimoine botanique africain.</p>
            </div>
          </div>

          {/* Nuancier botanique */}
          <div className="mt-16 sm:mt-20 grid lg:grid-cols-[13rem_1fr] gap-8 lg:gap-0">
            <aside className="lg:border-r lg:border-[color-mix(in_srgb,var(--ink)_25%,transparent)] lg:pr-8 lg:mr-8">
              <p className="text-sm text-[color-mix(in_srgb,var(--ink)_50%,transparent)]">Ressources</p>
              <ul className="mt-4 flex lg:flex-col gap-x-6 gap-y-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {RES_FILTERS.map((f) => (
                  <li key={f} className="shrink-0">
                    <button onClick={() => setResFilter(f)} aria-pressed={resFilter === f} className={`text-[15px] transition-colors ${resFilter === f ? 'font-semibold text-[var(--ink)]' : 'text-[color-mix(in_srgb,var(--ink)_65%,transparent)] hover:text-[var(--ink)]'}`}>
                      {f}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
            <div className="min-w-0">
              <RailControls rail={resRail} label="Ressources" />
              <div ref={resRail.ref} className={`mt-7 ${RAIL}`}>
                {resources.map((r) => (
                  <figure key={r.name} className="snap-start shrink-0 w-[44%] sm:w-[30%] lg:w-[calc((100%_-_4rem)/5)] animate-in fade-in duration-500">
                    <figcaption className="text-[15px] mb-2.5">{r.name}</figcaption>
                    <div className={`relative aspect-[1/2] overflow-hidden ${IMG_BG}`}>
                      <ImageWithFallback src={r.img} alt={r.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-105" />
                    </div>
                    <p className="mt-2.5 text-xs text-[color-mix(in_srgb,var(--ink)_55%,transparent)]">{r.note}</p>
                    {r.credit && <PhotoCredit credit={r.credit} className="block mt-1 !text-[10px] text-[color-mix(in_srgb,var(--ink)_45%,transparent)]" />}
                    <div className="mt-3"><TextLink onClick={openLibrary}>Voir l’almanach</TextLink></div>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {/* Axes */}
          <div className="mt-20 sm:mt-24 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h3 className={H3}>Les informations recueillies sont structurées autour de plusieurs axes</h3>
              <p className={`mt-6 ${BODY}`}>
                Les savoirs transmis par les communautés, les tradipraticiens, les botanistes et les chercheurs trouvent ainsi un espace de documentation et de transmission intergénérationnelle.
              </p>
              <div className="mt-8"><BtnDark onClick={openLibrary}>Explorer le patrimoine botanique</BtnDark></div>
            </div>
            <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
              {HERITAGE_AXES.map((a, i) => (
                <li key={a} className="flex gap-6 border-t border-[color-mix(in_srgb,var(--ink)_15%,transparent)] py-5">
                  <span className="text-sm tabular-nums text-[color-mix(in_srgb,var(--ink)_45%,transparent)] pt-0.5">{pad(i + 1)}</span>
                  <span className="text-[15px] leading-relaxed">{a}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ================= RECHERCHE ================= */}
      <section id="recherche" className={`relative isolate scroll-mt-28 ${tone('eucalyptus')}`}>
        <Watermarks marks={MARKS.recherche} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-24">
          <p className="inline-flex items-center gap-3 uppercase text-[15px] tracking-wide">
            Recherche et innovation <CornerRightDown strokeWidth={1.25} className="w-5 h-5" />
          </p>
          <div className="mt-8 grid lg:grid-cols-12 gap-8 lg:gap-10">
            <h2 className={`lg:col-span-6 ${H2}`}>De la connaissance traditionnelle aux applications modernes</h2>
            <div className="lg:col-span-6 space-y-4 lg:pt-1">
              <p className={LEAD}>Observer, comprendre, analyser et valoriser les ressources naturelles.</p>
              <p className={BODY}>
                ZOUN-MIN développe une approche collaborative entre détenteurs de savoirs traditionnels, spécialistes de la botanique, laboratoires, chercheurs, nutritionnistes et professionnels de la transformation. L’objectif consiste à mieux comprendre les caractéristiques des ressources naturelles et à explorer leurs différentes possibilités d’utilisation.
              </p>
            </div>
          </div>

          <div className="mt-14"><RailControls rail={researchRail} label="Axes de recherche" /></div>
          <div ref={researchRail.ref} className={`mt-6 ${RAIL}`}>
            {RESEARCH.map((r, i) => {
              const open = openAxis === i;
              return (
                <article key={r.title} className={`group relative snap-start shrink-0 w-[85%] sm:w-[46%] lg:w-[calc((100%_-_2rem)/3)] aspect-[4/5] sm:aspect-[6/5] overflow-hidden ${IMG_BG} text-white`}>
                  <ImageWithFallback src={r.img} alt={r.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                  <div className={`absolute inset-0 transition-colors duration-500 ${open ? 'bg-[#2b2b2a]/90' : 'bg-gradient-to-b from-black/55 via-black/10 to-black/35'}`} />
                  <div className="absolute inset-0 p-6 flex flex-col">
                    <p className="text-sm text-white/85">Axe {pad(i + 1)}</p>
                    <h3 className="mt-3 uppercase font-light text-[1.55rem] leading-[1.08] max-w-[15ch]">{r.title}</h3>
                    <p className={`mt-4 text-sm leading-relaxed text-white/90 transition-all duration-500 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`} aria-hidden={!open}>
                      {r.text}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <button
                        onClick={() => setOpenAxis(open ? null : i)}
                        aria-expanded={open}
                        aria-label={open ? `Masquer : ${r.title}` : `Lire : ${r.title}`}
                        className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur flex items-center justify-center transition-colors"
                      >
                        {open ? <Minus strokeWidth={1.25} className="w-5 h-5" /> : <Plus strokeWidth={1.25} className="w-5 h-5" />}
                      </button>
                      <span className="text-[11px] font-medium px-2 py-1 bg-[#f2e56f] text-[#2b2b2a]">{r.tag}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 grid lg:grid-cols-12 gap-6 items-end">
            <p className={`lg:col-span-7 ${LEAD}`}>
              Les résultats des recherches contribuent à constituer une base documentaire évolutive, au service de l’innovation et de la valorisation des ressources naturelles.
            </p>
            <div className="lg:col-span-5 lg:text-right">
              <BtnOutline onClick={() => joinAs('chercheur')}>Découvrir nos axes de recherche</BtnOutline>
            </div>
          </div>
        </div>
      </section>

      {/* ================= NUTRITION ================= */}
      <section id="nutrition" className={`relative isolate scroll-mt-28 ${tone('bissap')}`}>
        <Watermarks marks={MARKS.nutrition} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <div className="flex flex-col justify-between gap-10 lg:py-2">
              <div>
                <Eyebrow>Nutrition naturelle</Eyebrow>
                <h2 className={`mt-4 ${H2}`}>Valoriser les ressources qui nourrissent et revitalisent</h2>
              </div>
              <div className="max-w-md">
                <p className={LEAD}>Le bien-être commence aussi dans nos habitudes alimentaires et dans la qualité de nos ressources nutritionnelles.</p>
                <p className={`mt-4 ${BODY}`}>
                  Depuis des générations, les populations africaines ont développé des pratiques alimentaires faisant appel à une grande variété de plantes, de céréales, de légumineuses, de fruits, de graines, d’épices et de préparations naturelles. ZOUN-MIN souhaite redonner une place importante à cette diversité à travers l’étude et la valorisation des ressources nutritionnelles locales.
                </p>
                <div className="mt-8"><BtnDark onClick={() => joinAs('nutrition')}>Explorer la nutrition naturelle</BtnDark></div>
              </div>
            </div>
            <div className={`relative aspect-[4/3] lg:aspect-auto lg:min-h-[600px] ${IMG_BG}`}>
              <ImageWithFallback src={IMG.legumes} alt="Légumineuses et céréales variées" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>

          <div className="mt-20 sm:mt-24 grid lg:grid-cols-12 gap-8 lg:gap-10">
            <h3 className={`lg:col-span-4 ${H3}`}>Nos axes de développement</h3>
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
              {NUTRITION.map((n, i) => (
                <div key={n.title} className="border-t border-[color-mix(in_srgb,var(--ink)_15%,transparent)] py-6">
                  <p className="text-sm tabular-nums text-[color-mix(in_srgb,var(--ink)_45%,transparent)]">{pad(i + 1)}</p>
                  <h4 className="mt-2 text-[17px] font-medium">{n.title}</h4>
                  <p className={`mt-2 ${BODY}`}>{n.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-2 sm:gap-4">
            {[
              { src: IMG.spices, alt: 'Cuillères d’épices en poudre', label: 'Épices et aromates', pos: 'object-bottom' },
              { src: IMG.ginger, alt: 'Rhizomes de gingembre frais', label: 'Gingembre' },
              { src: IMG.infusion, alt: 'Infusion ambrée dans une tasse en verre', label: 'Boissons naturelles' },
            ].map((g) => (
              <figure key={g.label}>
                <div className={`relative aspect-[3/4] overflow-hidden ${IMG_BG}`}>
                  <ImageWithFallback src={g.src} alt={g.alt} className={`absolute inset-0 w-full h-full object-cover ${g.pos ?? ''} transition-transform duration-[1200ms] hover:scale-105`} />
                </div>
                <figcaption className="mt-3 text-xs sm:text-sm">{g.label}</figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-14 max-w-3xl uppercase font-light text-xl sm:text-[1.6rem] leading-snug">
            Notre ambition est de favoriser une alimentation diversifiée, culturellement enracinée et adaptée aux ressources disponibles dans chaque environnement.
          </p>
          <p className="mt-4 text-xs text-[color-mix(in_srgb,var(--ink)_55%,transparent)]">Toute formulation ou complément fait l’objet d’une évaluation préalable de sa sécurité, de son intérêt nutritionnel et de sa conformité réglementaire.</p>
        </div>
      </section>

      {/* ================= EAU, SOLS & MINÉRAUX ================= */}
      <section id="environnement" className={`relative isolate scroll-mt-28 ${tone('lichen')}`}>
        <Watermarks marks={MARKS.environnement} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-4">
              <Eyebrow>L’eau, les sols et les minéraux</Eyebrow>
              <h2 className={`mt-4 ${H2}`}>Préserver les fondements du vivant</h2>
            </div>
            <div className="lg:col-span-4 space-y-4">
              <p className={LEAD}>La santé des écosystèmes participe directement à la qualité de notre environnement et de nos ressources.</p>
              <p className={BODY}>L’eau, les sols, les minéraux, la lumière, l’air et la matière organique constituent des éléments essentiels au développement des plantes et au maintien de la biodiversité. ZOUN-MIN intègre ces composantes dans son approche de préservation et de valorisation du patrimoine naturel.</p>
            </div>
            <p className={`lg:col-span-4 ${BODY}`}>
              Chaque projet tient compte des particularités géographiques, climatiques, pédologiques et hydrologiques de son territoire. Cette approche permet de développer des espaces naturels adaptés à leur environnement et de favoriser la pérennité des ressources.
            </p>
          </div>

          <div className="mt-14 grid lg:grid-cols-2">
            <div className={`relative isolate ${tone('argile')} px-6 sm:px-14 py-14 sm:py-16 flex flex-col items-center text-center`}>
              <Watermarks marks={MARKS.argile} />
              <p className="uppercase tracking-[0.3em] text-base sm:text-xl font-medium">Eau · Sols · Minéraux</p>
              <div className={`mt-8 relative w-full max-w-sm aspect-[4/3] overflow-hidden ${IMG_BG}`}>
                <ImageWithFallback src={IMG.soilHands} alt="Mains plantant un jeune semis dans la terre" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <p className={`mt-8 max-w-md ${LEAD}`}>Nos initiatives portent notamment sur :</p>
              <ul className="mt-5 w-full max-w-md text-left">
                {ENVIRONMENT.map((e) => (
                  <li key={e.text} className="flex gap-4 py-3 border-t border-[color-mix(in_srgb,var(--ink)_15%,transparent)] text-[15px] leading-relaxed">
                    <e.Icon strokeWidth={1.25} className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
                    {e.text}
                  </li>
                ))}
              </ul>
              <div className="mt-9"><BtnOutline onClick={() => joinAs('particulier')}>Découvrir notre approche environnementale</BtnOutline></div>
            </div>
            <div className={`relative min-h-[420px] ${IMG_BG}`}>
              <ImageWithFallback src={IMG.water} alt="Ruisseau clair traversant une forêt" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= AGROFORESTERIE ================= */}
      <section id="agroforesterie" className={`relative isolate scroll-mt-28 ${tone('moringa')}`}>
        <Watermarks marks={MARKS.moringa} />
        <div className={`relative isolate ${tone('mousse')}`}>
          <Watermarks marks={MARKS.mousse} />
          <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2">
            <div className="px-5 sm:px-10 py-14 sm:py-20 flex flex-col justify-between gap-12">
              <div>
                <Eyebrow>Programme agroforestier · AAGRO</Eyebrow>
                <h2 className={`mt-4 ${H2}`}>Intégrer les plantes de grandes vertus dans les exploitations agricoles</h2>
              </div>
              <div className="max-w-lg space-y-4">
                <p className={LEAD}>Produire, préserver et diversifier les ressources de chaque exploitation.</p>
                <p className={BODY}>ZOUN-MIN s’intègre également au dispositif agricole AAGRO à travers un programme de développement de parcelles agroforestières et de plantations de plantes à grandes vertus. Les producteurs et membres du réseau agricole participent à la constitution progressive d’un patrimoine végétal intégré à leurs exploitations.</p>
                <p className={BODY}>Dans le cadre de ce programme, une superficie comprise entre <span className="font-semibold text-[var(--ink)]">5 et 10 % de la parcelle agricole</span> est consacrée aux plantations botaniques et aux espèces sélectionnées.</p>
              </div>
            </div>
            <div className={`relative min-h-[380px] lg:min-h-[640px] ${IMG_BG}`}>
              <ImageWithFallback src={IMG.farmer} alt="Producteur entretenant ses cultures" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 uppercase text-[15px] tracking-wide">
                Simulez votre parcelle botanique <CornerRightDown strokeWidth={1.25} className="w-5 h-5" />
              </p>
              <div className="mt-8 border-t border-[color-mix(in_srgb,var(--ink)_15%,transparent)] pt-8">
                <div className="flex items-end justify-between gap-4">
                  <label htmlFor="zm-ha" className="text-[15px]">Superficie de l’exploitation</label>
                  <output htmlFor="zm-ha" className="font-extralight text-5xl sm:text-6xl tabular-nums leading-none">{nf(hectares)} ha</output>
                </div>
                <input
                  id="zm-ha" type="range" min={0.5} max={20} step={0.5} value={hectares}
                  onChange={(e) => setHectares(+e.target.value)}
                  className="mt-7 w-full accent-[var(--ink)] cursor-pointer"
                />
                <div className="mt-2 flex justify-between text-xs text-[color-mix(in_srgb,var(--ink)_50%,transparent)]"><span>0,5 ha</span><span>20 ha</span></div>
              </div>
              <div className="mt-8 border-t border-[color-mix(in_srgb,var(--ink)_15%,transparent)] pt-8 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[15px]">Part consacrée aux plantations botaniques</span>
                <div className="inline-flex border border-[var(--ink)]">
                  {([5, 10] as const).map((v) => (
                    <button key={v} onClick={() => setShare(v)} aria-pressed={share === v} className={`px-7 py-2.5 text-sm transition-colors ${share === v ? 'bg-[var(--ink)] text-[var(--paper)]' : 'hover:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)]'}`}>{v} %</button>
                  ))}
                </div>
              </div>
              <div className="mt-8 grid sm:grid-cols-2 border-t border-[color-mix(in_srgb,var(--ink)_15%,transparent)]">
                <div className="pt-8 sm:pr-8">
                  <p className="text-sm text-[color-mix(in_srgb,var(--ink)_60%,transparent)]">Surface botanique</p>
                  <p className="mt-2 font-extralight text-5xl sm:text-6xl tabular-nums leading-none">{nf(m2)} m²</p>
                  <p className="mt-2 text-sm text-[color-mix(in_srgb,var(--ink)_60%,transparent)]">soit {nf(m2 / 100)} ares</p>
                </div>
                <div className="pt-8 sm:pl-8 sm:border-l border-[color-mix(in_srgb,var(--ink)_15%,transparent)]">
                  <p className="text-sm text-[color-mix(in_srgb,var(--ink)_60%,transparent)]">Fourchette du programme</p>
                  <p className="mt-2 font-light text-2xl tabular-nums">{nf(Math.round(area * 0.05))} – {nf(Math.round(area * 0.1))} m²</p>
                  <p className="mt-2 text-sm text-[color-mix(in_srgb,var(--ink)_60%,transparent)]">entre 5 % et 10 % de {nf(hectares)} ha</p>
                </div>
              </div>
              <p className="mt-8 text-xs text-[color-mix(in_srgb,var(--ink)_55%,transparent)]">Exemple du programme : pour 2 hectares, 5 % représentent 1 000 m² et 10 % représentent 2 000 m² consacrés aux plantations botaniques.</p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[color-mix(in_srgb,var(--ink)_60%,transparent)]">Visualisation de la parcelle · 1 case = 1 %</p>
              <div className="mt-4 grid grid-cols-10 gap-[3px] aspect-square" role="img" aria-label={`${share} cases sur 100 consacrées aux plantations botaniques`}>
                {Array.from({ length: 100 }).map((_, i) => (
                  <span key={i} className={`transition-colors duration-500 ${i < share ? 'bg-[#4d6b2f]' : 'bg-white/80'}`} />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-6 text-xs">
                <span className="inline-flex items-center gap-2"><span className="w-3 h-3 bg-[#4d6b2f]" /> Plantations botaniques</span>
                <span className="inline-flex items-center gap-2"><span className="w-3 h-3 bg-white/80 ring-1 ring-[color-mix(in_srgb,var(--ink)_20%,transparent)]" /> Cultures de l’exploitation</span>
              </div>
            </div>
          </div>

          <div className="mt-20 grid lg:grid-cols-12 gap-10">
            <div className={`lg:col-span-4 relative aspect-[4/5] overflow-hidden ${IMG_BG}`}>
              <ImageWithFallback src={IMG.seedlings} alt="Jeunes plants prêts à être plantés" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-4">
              <h3 className={H3}>Les plantations envisagées peuvent notamment intégrer</h3>
              <ul className="mt-7">
                {SPECIES.map((sp) => (
                  <li key={sp} className="flex gap-4 border-t border-[color-mix(in_srgb,var(--ink)_15%,transparent)] py-3.5 text-[15px]">
                    <span className="text-[color-mix(in_srgb,var(--ink)_40%,transparent)]">—</span>{sp}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-between gap-10">
              <div>
                <h3 className={H3}>Une sélection adaptée à chaque territoire</h3>
                <p className={`mt-7 ${BODY}`}>Les espèces sont sélectionnées en fonction du climat, de la nature des sols, de la disponibilité en eau, des besoins de conservation et des perspectives de valorisation.</p>
                <p className={`mt-4 ${BODY}`}>Le programme s’inscrit dans une perspective de développement pluriannuel, avec une attention particulière portée à l’implantation, à l’entretien, à la croissance et à la valorisation des plantations.</p>
              </div>
              <div><BtnDark onClick={() => joinAs('producteur')}>Intégrer le programme agroforestier</BtnDark></div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROFILS ================= */}
      <section id="profils" className={`relative isolate scroll-mt-28 ${tone('terre')}`}>
        <Watermarks marks={MARKS.profils} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Une approche adaptée à chaque profil</Eyebrow>
            <h2 className={`mt-4 ${H2}`}>Quelle est votre place dans ZOUN-MIN ?</h2>
          </div>
          <div role="tablist" aria-label="Profils" className="mt-10 flex gap-8 overflow-x-auto border-b border-[color-mix(in_srgb,var(--ink)_15%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PROFILES.map((p) => (
              <button
                key={p.id}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={profile === p.id}
                aria-controls="profil-panel"
                onClick={() => setProfile(p.id)}
                className={`shrink-0 pb-3.5 -mb-px border-b text-[15px] transition-colors ${profile === p.id ? 'border-[var(--ink)] text-[var(--ink)]' : 'border-transparent text-[color-mix(in_srgb,var(--ink)_55%,transparent)] hover:text-[var(--ink)]'}`}
              >
                {p.tab}
              </button>
            ))}
          </div>
          <div key={current.id} id="profil-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="mt-10 grid lg:grid-cols-12 gap-8 lg:gap-14 animate-in fade-in duration-500">
            <div className={`lg:col-span-7 relative aspect-[4/3] overflow-hidden ${IMG_BG}`}>
              <ImageWithFallback src={current.img} alt={current.alt} className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-5 flex flex-col">
              <h3 className={H3}>{current.question}</h3>
              <p className={`mt-6 ${LEAD}`}>{current.lead}</p>
              {current.text.map((t) => <p key={t} className={`mt-4 ${BODY}`}>{t}</p>)}
              <div className="mt-8 lg:mt-auto lg:pt-8"><BtnDark onClick={() => joinAs(current.id)}>{current.cta}</BtnDark></div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BIBLIOTHÈQUE ================= */}
      <section id="bibliotheque" className={`relative isolate scroll-mt-28 ${tone('indigo')}`}>
        <Watermarks marks={MARKS.bibliotheque} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-6 flex flex-col justify-between gap-10">
              <div>
                <Eyebrow>Transmission et mémoire</Eyebrow>
                <h2 className={`mt-4 ${H2}`}>Un patrimoine à documenter pour les générations futures</h2>
              </div>
              <div className="max-w-lg space-y-4">
                <p className={LEAD}>Les connaissances d’hier constituent une source d’inspiration pour les innovations de demain.</p>
                <p className={BODY}>ZOUN-MIN ambitionne de constituer un véritable almanach des ressources naturelles et des connaissances botaniques africaines. Cette bibliothèque évolutive rassemble des fiches descriptives, des photographies, des vidéos, des observations de terrain, des témoignages et des travaux scientifiques.</p>
                <p className={BODY}>Les contenus sont organisés par espèces, familles botaniques, territoires, caractéristiques, usages traditionnels et résultats de recherche. La transmission intergénérationnelle occupe une place centrale dans cette démarche.</p>
                <div className="pt-4"><BtnOutline onClick={openLibrary}>Accéder à la bibliothèque botanique</BtnOutline></div>
              </div>
            </div>
            <div className={`lg:col-span-6 relative aspect-[4/5] lg:aspect-auto lg:min-h-[620px] overflow-hidden ${IMG_BG}`}>
              <ImageWithFallback src={IMG.library} alt="Planche botanique d’herbier" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>

          <div id="almanach" className="scroll-mt-32 mt-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[color-mix(in_srgb,var(--ink)_20%,transparent)]">
              <div className="flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {LIBRARY_FILTERS.map((f) => (
                  <button key={f} onClick={() => setLibFilter(f)} aria-pressed={libFilter === f} className={`shrink-0 pb-3.5 -mb-px border-b text-[15px] transition-colors ${libFilter === f ? 'border-[var(--ink)] text-[var(--ink)]' : 'border-transparent text-[color-mix(in_srgb,var(--ink)_55%,transparent)] hover:text-[var(--ink)]'}`}>
                    {f}
                  </button>
                ))}
              </div>
              <label className="relative lg:w-96 mb-4 [--ink:#22324b] text-[var(--ink)]">
                <span className="sr-only">Rechercher dans la bibliothèque botanique</span>
                <Search strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[color-mix(in_srgb,var(--ink)_50%,transparent)]" />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Espèce, famille, territoire…"
                  className="w-full h-12 pl-11 pr-4 bg-white text-[15px] placeholder:text-[color-mix(in_srgb,var(--ink)_45%,transparent)] outline-none focus:ring-1 focus:ring-[var(--ink)]"
                />
              </label>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {fiches.map((f) => (
                <article key={f.latin} className="[--paper:#f8f5ee] [--ink:#22324b] bg-[var(--paper)] text-[var(--ink)] p-6 flex flex-col animate-in fade-in duration-300">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs text-[color-mix(in_srgb,var(--ink)_55%,transparent)]">{f.cat}</span>
                    <span className={`text-[11px] px-2 py-0.5 whitespace-nowrap ${f.status === 'Documentée' ? 'border border-[color-mix(in_srgb,var(--ink)_30%,transparent)]' : 'bg-[#f2e56f] text-[#2b2b2a]'}`}>
                      {f.status === 'Documentée' ? 'Fiche documentée' : 'En cours de documentation'}
                    </span>
                  </div>
                  <h3 className="mt-10 uppercase font-light text-[1.7rem] leading-none">{f.name}</h3>
                  <p className="mt-2 text-sm italic text-[color-mix(in_srgb,var(--ink)_60%,transparent)]">{f.latin}</p>
                  <dl className="mt-7 text-sm">
                    <div className="flex justify-between gap-4 border-t border-[color-mix(in_srgb,var(--ink)_10%,transparent)] py-2.5"><dt className="text-[color-mix(in_srgb,var(--ink)_50%,transparent)]">Famille</dt><dd className="text-right">{f.family}</dd></div>
                    <div className="flex justify-between gap-4 border-t border-[color-mix(in_srgb,var(--ink)_10%,transparent)] py-2.5"><dt className="text-[color-mix(in_srgb,var(--ink)_50%,transparent)]">Territoire</dt><dd className="text-right">{f.territory}</dd></div>
                    <div className="border-t border-[color-mix(in_srgb,var(--ink)_10%,transparent)] pt-2.5"><dt className="text-[color-mix(in_srgb,var(--ink)_50%,transparent)]">Usages traditionnels documentés</dt><dd className="mt-1">{f.uses}</dd></div>
                  </dl>
                  {FICHE_PAGES[f.name] && (
                    <Link to={`/zoun-min/plantes-medicinales/${FICHE_PAGES[f.name]}`} className="group mt-auto pt-6 inline-flex items-center gap-3 self-start border-b border-[var(--ink)] pb-1 text-sm">
                      Lire la fiche complète <Arrow className="w-4 h-4" />
                    </Link>
                  )}
                </article>
              ))}
              {fiches.length === 0 && (
                <p className="sm:col-span-2 lg:col-span-4 py-10 text-center text-[15px] text-[color-mix(in_srgb,var(--ink)_60%,transparent)]">Aucune fiche ne correspond à votre recherche pour le moment.</p>
              )}
            </div>
            <p className="mt-6 text-xs text-[color-mix(in_srgb,var(--ink)_55%,transparent)]">Les fiches présentent des usages traditionnels documentés, à titre informatif. Elles ne constituent pas un avis médical.</p>
          </div>
        </div>
      </section>

      {/* ================= ENGAGEMENT ================= */}
      <section id="medecines" className={`relative isolate scroll-mt-28 ${tone('ocre')}`}>
        <Watermarks marks={MARKS.medecines} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-4">
              <Eyebrow>Médecines douces africaines</Eyebrow>
              <h2 className={`mt-4 ${H2}`}>Plantes de grandes vertus, savoirs ancestraux</h2>
            </div>
            <p className={`lg:col-span-4 ${LEAD}`}>Kinkéliba, karité, néré, rooibos, encens, arganier, centella… {MED_PLANTS.length} plantes de la pharmacopée traditionnelle africaine, de l’Afrique de l’Ouest à Madagascar, chacune avec sa page dédiée.</p>
            <div className="lg:col-span-4">
              <p className={BODY}>Histoire, cas d’usage, préparations, atouts assortis de leur niveau de preuve, recherche et précautions : des fiches illustrées par des photographies réelles de chaque espèce.</p>
              <div className="mt-6"><LinkDark to="/zoun-min/plantes-medicinales">Voir les {MED_PLANTS.length} plantes</LinkDark></div>
            </div>
          </div>
          <div className="mt-14"><RailControls rail={medRail} label="Plantes médicinales" /></div>
          <div ref={medRail.ref} className={`mt-6 ${RAIL}`}>
            {MED_PLANTS.slice(0, FEATURED_COUNT).map((p, k) => (
              <Link key={p.slug} to={`/zoun-min/plantes-medicinales/${p.slug}`} className="group snap-start shrink-0 w-[78%] sm:w-[42%] lg:w-[calc((100%_-_3rem)/4)] flex flex-col">
                <div className={`relative aspect-[4/5] overflow-hidden ${IMG_BG}`}>
                  <ImageWithFallback src={p.hero.src.replace('/1920px-', '/960px-').replace('w=1800', 'w=900')} alt={p.hero.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute top-4 left-4 text-sm tabular-nums text-white">{pad(k + 1)}</span>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-white/80">{p.regions[0]}</p>
                    <h3 className="mt-2 uppercase font-light text-[1.6rem] leading-none">{p.name}</h3>
                    <p className="mt-1.5 text-sm italic text-white/85">{p.latin}</p>
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-3 self-start text-sm border-b border-[var(--ink)] pb-1">Découvrir la plante <MoveRight strokeWidth={1.25} className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
            {/* Carte finale : accès à toute la bibliothèque */}
            <Link to="/zoun-min/plantes-medicinales" className="group snap-start shrink-0 w-[78%] sm:w-[42%] lg:w-[calc((100%_-_3rem)/4)] flex flex-col">
              <div className="relative aspect-[4/5] flex flex-col justify-between p-6 bg-[var(--ink)] text-[var(--paper)]">
                <span className="text-sm tabular-nums opacity-70">+{MED_PLANTS.length - FEATURED_COUNT}</span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] opacity-70">Toute l’Afrique</p>
                  <p className="mt-3 uppercase font-light text-[2.2rem] leading-[0.95]">{MED_PLANTS.length} plantes<br />à explorer</p>
                  <p className="mt-4 text-sm leading-relaxed opacity-80">Afrique de l’Ouest, centrale, de l’Est, australe, du Nord et Madagascar.</p>
                </div>
                <ArrowUpRight strokeWidth={1} className="w-10 h-10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </div>
              <span className="mt-4 inline-flex items-center gap-3 self-start text-sm border-b border-[var(--ink)] pb-1">Voir la bibliothèque <MoveRight strokeWidth={1.25} className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section id="engagement" className={`relative isolate scroll-mt-28 ${tone('baobab')}`}>
        <Watermarks marks={MARKS.engagement} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-4">
              <Eyebrow>Notre engagement</Eyebrow>
              <h2 className={`mt-4 ${H2}`}>Préserver la nature, valoriser la vie</h2>
            </div>
            <p className={`lg:col-span-4 ${LEAD}`}>Retrouver sa place au sein de la nature, c’est apprendre à comprendre ses équilibres et à participer à leur préservation.</p>
            <p className={`lg:col-span-4 ${BODY}`}>ZOUN-MIN repose sur une vision globale qui associe l’être humain, le monde végétal, la faune, les ressources minérales et les écosystèmes. Notre engagement s’articule autour de cinq priorités.</p>
          </div>
          <div className="mt-14"><RailControls rail={engageRail} label="Engagements" /></div>
          <div ref={engageRail.ref} className={`mt-6 ${RAIL}`}>
            {COMMITMENTS.map((c) => (
              <article key={c.title} className={`group relative snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-[calc((100%_-_2rem)/3)] aspect-[4/5] overflow-hidden ${IMG_BG} text-white`}>
                <ImageWithFallback src={c.img} alt={c.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/75" />
                <h3 className="absolute top-6 left-6 right-6 uppercase font-extralight text-[2.3rem] sm:text-5xl leading-none tracking-[-0.01em]">{c.title}</h3>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[15px] leading-relaxed text-white/90 max-w-xs">{c.text}</p>
                  <button onClick={() => goTo(c.target)} className="group/l mt-5 inline-flex items-center gap-3 text-sm">
                    En savoir plus <MoveRight strokeWidth={1.25} className="w-6 h-6 transition-transform group-hover/l:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-12 max-w-3xl uppercase font-light text-xl sm:text-[1.6rem] leading-snug">
            Chaque initiative contribue à une économie du vivant fondée sur la connaissance, la préservation et la valorisation responsable du patrimoine naturel.
          </p>
        </div>
      </section>

      {/* ================= CITATION PLEIN CADRE ================= */}
      <section className="relative h-[70vh] min-h-[440px] max-h-[760px] overflow-hidden bg-[#2b2b2a]" aria-label="Manifeste">
        <ImageWithFallback src={IMG.canopy} alt="Canopée tropicale vue du sous-bois" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative h-full max-w-[1440px] mx-auto px-5 sm:px-10 flex flex-col items-center justify-center text-center text-white">
          <p className="text-[11px] tracking-[0.45em] uppercase text-white/75">Zoun-Min</p>
          <p className="mt-6 max-w-4xl uppercase font-extralight text-[1.9rem] sm:text-5xl leading-[1.08]">
            Ensemble, faisons des ressources naturelles africaines un patrimoine vivant, documenté, préservé et valorisé.
          </p>
        </div>
      </section>

      {/* ================= REJOINDRE ================= */}
      <section id="rejoindre" className={`relative isolate scroll-mt-28 ${tone('menthe')}`}>
        <Watermarks marks={MARKS.rejoindre} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="uppercase font-light text-[2.4rem] sm:text-[3.2rem] leading-[1.02]">Rejoignez l’univers ZOUN-MIN</h2>
            <p className={`mt-6 ${LEAD}`}>La richesse de la nature prend toute sa valeur lorsque nous apprenons à la préserver et à la partager.</p>
            <p className={`mt-4 ${BODY}`}>Que vous soyez producteur, chercheur, étudiant, tradipraticien, professionnel ou simple passionné de nature, votre participation peut contribuer au développement de cet écosystème.</p>
            <div className="mt-9 flex flex-col items-start gap-5">
              <TextLink onClick={() => { setForm((f) => ({ ...f, profile: 'nutrition' })); setSent(false); nameRef.current?.focus(); }}>Devenir partenaire</TextLink>
              <TextLink onClick={() => goTo('profils')}>Participer à nos programmes</TextLink>
            </div>
          </div>

          <form
            className="lg:col-span-8"
            aria-label="Formulaire d’adhésion ZOUN-MIN"
            onSubmit={(e) => { e.preventDefault(); if (form.name.trim() && /\S+@\S+\.\S+/.test(form.email) && form.consent) setSent(true); }}
          >
            {sent ? (
              <div role="status" className="bg-white/60 px-6 sm:px-12 py-16 text-center">
                <span className="mx-auto w-12 h-12 rounded-full border border-[var(--ink)] flex items-center justify-center"><Check strokeWidth={1.25} className="w-6 h-6" /></span>
                <h3 className={`mt-6 ${H3}`}>Merci {form.name.trim().split(' ')[0]}</h3>
                <p className={`mt-4 max-w-md mx-auto ${BODY}`}>
                  Votre demande « {PROFILES.find((p) => p.id === form.profile)?.cta} » a bien été enregistrée. L’équipe ZOUN-MIN vous recontactera par e-mail.
                </p>
                <div className="mt-8">
                  <TextLink onClick={() => { setSent(false); setForm({ name: '', email: '', profile: 'producteur', message: '', consent: false }); }}>Envoyer une autre demande</TextLink>
                </div>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label>
                    <span className="sr-only">Nom complet</span>
                    <input ref={nameRef} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nom complet" className="w-full h-14 px-5 bg-white/75 text-[15px] placeholder:text-[color-mix(in_srgb,var(--ink)_50%,transparent)] outline-none focus:ring-1 focus:ring-[var(--ink)]" />
                  </label>
                  <label>
                    <span className="sr-only">Adresse e-mail</span>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Saisissez votre adresse e-mail" className="w-full h-14 px-5 bg-white/75 text-[15px] placeholder:text-[color-mix(in_srgb,var(--ink)_50%,transparent)] outline-none focus:ring-1 focus:ring-[var(--ink)]" />
                  </label>
                </div>
                <fieldset className="mt-7">
                  <legend className="text-sm text-[color-mix(in_srgb,var(--ink)_60%,transparent)] mb-3">Je suis</legend>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {PROFILES.map((p) => {
                      const checked = form.profile === p.id;
                      return (
                        <label key={p.id} className={`flex items-center gap-4 min-h-14 px-5 py-3 cursor-pointer bg-white/75 text-[15px] transition-shadow has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--ink)] ${checked ? 'ring-1 ring-[var(--ink)]' : 'hover:ring-1 hover:ring-[color-mix(in_srgb,var(--ink)_30%,transparent)]'}`}>
                          <input type="radio" name="zm-profile" value={p.id} checked={checked} onChange={() => setForm({ ...form, profile: p.id })} className="sr-only" />
                          <span className="w-4 h-4 shrink-0 rounded-full border border-[color-mix(in_srgb,var(--ink)_70%,transparent)] flex items-center justify-center">{checked && <span className="w-2 h-2 rounded-full bg-[var(--ink)]" />}</span>
                          {p.tab}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                <label className="block mt-3">
                  <span className="sr-only">Message</span>
                  <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Votre territoire, vos espèces, votre projet… (facultatif)" className="w-full px-5 py-4 bg-white/75 text-[15px] placeholder:text-[color-mix(in_srgb,var(--ink)_50%,transparent)] outline-none focus:ring-1 focus:ring-[var(--ink)] resize-none" />
                </label>
                <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-[color-mix(in_srgb,var(--ink)_70%,transparent)] cursor-pointer">
                  <input type="checkbox" required checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5 accent-[var(--ink)]" />
                  J’accepte que mes informations soient utilisées uniquement pour être recontacté(e) au sujet de ZOUN-MIN.
                </label>
                <button type="submit" className="group mt-6 w-full h-14 bg-[var(--ink)] hover:opacity-85 text-[var(--paper)] text-[15px] inline-flex items-center justify-center gap-4 transition-colors">
                  Rejoindre ZOUN-MIN <Arrow />
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      <LandingFooter accent="slate" onStart={onStart} />
    </div>
  );
}
