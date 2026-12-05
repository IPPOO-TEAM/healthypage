import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  ArrowRight, Leaf, Trees, Sprout, Flower2, FlaskConical, Microscope, BookOpen, Library, Droplets,
  Gem, Wheat, GraduationCap, HandHeart, Handshake, Heart, CheckCircle2, Search, Sparkles,
  ShieldCheck, TrendingUp, Bird, MapPin, Layers, Soup, Coffee, Salad, Recycle, Sun, Tractor,
  TreeDeciduous, Bean, Send, ScrollText, Telescope, Lightbulb, Waves, Users, Building2, Archive,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LandingNav } from '../components/LandingNav';
import { LandingFooter } from '../components/LandingFooter';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

/* --------------------------------------------------------------------------
   Images — botanique, ressources naturelles et savoirs africains.
   Règle : chaque image n'est utilisée qu'UNE seule fois sur la page
   (et aucune n'est déjà utilisée ailleurs sur le site).
   -------------------------------------------------------------------------- */
const u = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  // Héros
  heroForest: u('1526749837599-b4eba9fd855e', 1400),      // forêt dorée au lever du jour
  heroMoringa: u('1771643033515-0028fd03b708', 800),      // feuilles de moringa
  heroBissap: u('1713289590440-3159f2d6063c', 800),       // calices de bissap séchés
  heroGrinding: u('1768729340804-dd94f6dd612e', 800),     // mains broyant des épices au mortier
  heroBaobab: u('1651999739984-0dc2a15dcd66', 1000),      // baobab au Sénégal
  // Vision
  vision: u('1570742544137-3a469196c32b', 1400),          // allée de baobabs au crépuscule
  // Forêts
  forestBanner: u('1642086069337-8043ef96e29b', 1600),    // forêt luxuriante
  medicinal: u('1570295835271-04c05b4ed943', 900),        // aloès
  aromatic: u('1788228934500-0a73b2d0ccf4', 900),         // citronnelle (Tanzanie)
  food: u('1667928729816-0ed8c59cd3c9', 900),             // folioles de moringa
  nursery: u('1625758477842-ac2296b6b78a', 900),          // pépinière d'arbres
  biodiversity: u('1617157382389-771cf2691904', 900),     // abeille pollinisatrice
  pedagogic: u('1730660338791-8d63548efc75', 900),        // jardin botanique tropical (Nigeria)
  // Patrimoine
  roots: u('1611072852766-94c5cd01d2f5', 900),            // racines séchées
  seeds: u('1597105528066-afa7ed0c53e8', 900),            // graines et noix
  bark: u('1542178592-012064e82076', 900),                // feuilles et écorces séchées
  hibiscus: u('1567990989224-6441e1483ac8', 900),         // fleur d'hibiscus
  herbariumFern: u('1720714411283-4fddb1c74ea9', 900),    // planche d'herbier
  // Recherche
  researchLeaves: u('1584725272786-8d98c7793f7f', 1200),  // feuilles en verrerie de laboratoire
  phyto: u('1609138429624-82b48e5f4cb0', 900),            // cultures végétales in vitro
  ethno: u('1720714412195-5ea918a09210', 900),            // spécimen d'herbier
  mineral: u('1725205782568-bf826e53b827', 900),          // argile et terre minérale
  nutritionResearch: u('1768729340925-2749ecdc211c', 900),// curcuma : racine, morceaux, poudre
  formulation: u('1764272778267-ffaec1cd766a', 900),      // flacons de pétales séchés
  // Nutrition
  legumes: u('1765144815957-6bc44c13fc2c', 900),          // légumineuses et céréales
  spices: u('1623569559000-c3031217d717', 900),           // épices en poudre
  ginger: u('1635843104103-ddd88e1c5141', 900),           // gingembre frais
  // Environnement
  water: u('1682765009789-7e36a383a628', 1000),           // ruisseau forestier
  soilHands: u('1590682680695-43b964a3ae17', 900),        // mains plantant un semis
  compost: u('1492496913980-501348b61469', 900),          // terre fertile dans les mains
  // Agroforesterie
  farmer: u('1741874299706-2b8e16839aaa', 1200),          // producteur dans ses cultures
  seedlings: u('1623008922946-c64327c03a59', 900),        // jeunes plants en godets
  // Profils
  pProducer: u('1509099381441-ea3c0cf98b94', 900),        // productrice au champ
  pCoop: u('1509100194014-d49809396daa', 900),            // agricultrice souriante
  pStudent: u('1607844475769-19cc63cbbc23', 900),         // jeune passionnée de botanique
  pResearcher: u('1766297246935-b0546638f63e', 900),      // chercheuse au microscope
  pHealer: u('1622182476528-da0467612510', 900),          // aînée, gardienne des savoirs
  pNutrition: u('1768729340164-7d83fe18384d', 900),       // curcuma en poudre et racines
  pCitizen: u('1537280788811-0cc64e2c028b', 900),         // aînée en forêt
  // Bibliothèque & final
  library: u('1720714411649-74f22df976f5', 900),          // planche botanique
  canopy: u('1714141815674-073d530e4a4c', 1400),          // canopée tropicale
};

/* ---------- Contenus ---------- */

const SECTIONS = [
  { id: 'vision', label: 'Vision' },
  { id: 'forets', label: 'Forêts ZOUN-MIN' },
  { id: 'patrimoine', label: 'Patrimoine botanique' },
  { id: 'recherche', label: 'Recherche' },
  { id: 'nutrition', label: 'Nutrition naturelle' },
  { id: 'environnement', label: 'Eau, sols & minéraux' },
  { id: 'agroforesterie', label: 'Agroforesterie' },
  { id: 'profils', label: 'Pour qui ?' },
  { id: 'bibliotheque', label: 'Bibliothèque' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'rejoindre', label: 'Rejoindre' },
];

const VIVID = [
  { bg: 'bg-emerald-100', border: 'border-emerald-300', icon: 'from-emerald-500 to-green-600', text: 'text-emerald-700' },
  { bg: 'bg-amber-100', border: 'border-amber-300', icon: 'from-amber-400 to-yellow-500', text: 'text-amber-700' },
  { bg: 'bg-lime-100', border: 'border-lime-300', icon: 'from-lime-500 to-green-600', text: 'text-lime-700' },
  { bg: 'bg-orange-100', border: 'border-orange-300', icon: 'from-orange-500 to-amber-600', text: 'text-orange-700' },
  { bg: 'bg-teal-100', border: 'border-teal-300', icon: 'from-teal-500 to-emerald-600', text: 'text-teal-700' },
  { bg: 'bg-yellow-100', border: 'border-yellow-300', icon: 'from-yellow-500 to-amber-600', text: 'text-yellow-700' },
];

const FOREST_PARTS: { title: string; text: string; img: string; alt: string; Icon: LucideIcon }[] = [
  { title: 'Jardins de plantes médicinales', text: 'Conservation et identification des espèces traditionnellement utilisées dans les pratiques de soin.', img: IMG.medicinal, alt: 'Aloès cultivé dans un jardin', Icon: Flower2 },
  { title: 'Forêts aromatiques', text: 'Développement de plantes riches en composés aromatiques et en substances naturelles d’intérêt.', img: IMG.aromatic, alt: 'Touffe de citronnelle', Icon: Leaf },
  { title: 'Espaces de plantes alimentaires', text: 'Valorisation des espèces contribuant à la diversité nutritionnelle.', img: IMG.food, alt: 'Folioles de moringa', Icon: Salad },
  { title: 'Collections d’arbres et de plantes forestières', text: 'Préservation des espèces locales et développement de pépinières.', img: IMG.nursery, alt: 'Pépinière de jeunes arbres', Icon: TreeDeciduous },
  { title: 'Espaces de biodiversité', text: 'Observation et protection de la faune, des insectes pollinisateurs et des écosystèmes.', img: IMG.biodiversity, alt: 'Abeille butinant une fleur', Icon: Bird },
  { title: 'Zones botaniques et pédagogiques', text: 'Apprentissage, documentation et découverte des propriétés des différentes espèces.', img: IMG.pedagogic, alt: 'Allée d’un jardin botanique tropical', Icon: GraduationCap },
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

const RESEARCH: { title: string; text: string; img: string; alt: string; Icon: LucideIcon; span: string }[] = [
  { title: 'Recherche phytochimique', text: 'Étude des constituants naturels des plantes, identification des molécules d’intérêt et analyse de leurs caractéristiques.', img: IMG.phyto, alt: 'Cultures végétales en tubes de laboratoire', Icon: FlaskConical, span: 'sm:col-span-2 sm:row-span-2' },
  { title: 'Recherche ethnobotanique', text: 'Documentation des usages traditionnels, des pratiques locales et des connaissances transmises par les communautés.', img: IMG.ethno, alt: 'Spécimen d’herbier', Icon: ScrollText, span: 'sm:row-span-2' },
  { title: 'Recherche minérale', text: 'Étude des ressources minérales naturelles, de leur composition et de leurs applications potentielles dans les domaines nutritionnels et scientifiques.', img: IMG.mineral, alt: 'Texture d’argile minérale', Icon: Gem, span: '' },
  { title: 'Recherche nutritionnelle', text: 'Exploration des plantes alimentaires, des épices, des graines, des fruits et des ressources naturelles susceptibles d’enrichir la diversité alimentaire.', img: IMG.nutritionResearch, alt: 'Curcuma frais, séché et en poudre', Icon: Wheat, span: '' },
  { title: 'Innovation et formulation', text: 'Développement de projets de transformation et de formulation à partir de matières premières naturelles, dans le respect des exigences de qualité, de sécurité et de réglementation.', img: IMG.formulation, alt: 'Flacons de pétales séchés', Icon: Lightbulb, span: 'sm:col-span-2' },
];

const NUTRITION: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: 'Préparations végétales', text: 'Bouillies enrichies, infusions et préparations alimentaires traditionnelles.', Icon: Soup },
  { title: 'Compléments nutritionnels', text: 'Exploration de formulations à base de plantes, de vitamines et de minéraux, après évaluation de leur sécurité et de leur intérêt nutritionnel.', Icon: ShieldCheck },
  { title: 'Épices et aromates', text: 'Valorisation des plantes aromatiques dans les préparations culinaires.', Icon: Sparkles },
  { title: 'Ressources protéiques végétales', text: 'Valorisation des légumineuses, champignons et autres sources végétales.', Icon: Bean },
  { title: 'Boissons naturelles', text: 'Développement de préparations issues de ressources locales sélectionnées.', Icon: Coffee },
  { title: 'Alimentation traditionnelle', text: 'Documentation et modernisation des pratiques alimentaires patrimoniales.', Icon: BookOpen },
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

const PROFILES: { id: ProfileId; tab: string; Icon: LucideIcon; question: string; lead: string; text: string[]; cta: string; img: string; alt: string }[] = [
  {
    id: 'producteur', tab: 'Producteur agricole', Icon: Tractor,
    question: 'Vous êtes producteur agricole ?',
    lead: 'Faites de votre exploitation un espace de production et de préservation du patrimoine naturel.',
    text: [
      'En rejoignant le programme ZOUN-MIN associé à AAGRO, vous diversifiez votre exploitation grâce à l’intégration de plantes médicinales, aromatiques, alimentaires et forestières.',
      'Vous participez à la constitution de collections végétales, au développement de nouvelles filières de production et à la valorisation des ressources botaniques locales.',
      'Votre exploitation contribue ainsi à un réseau agricole qui associe production, biodiversité et valorisation économique.',
    ],
    cta: 'Devenir producteur partenaire', img: IMG.pProducer, alt: 'Productrice travaillant dans son champ',
  },
  {
    id: 'cooperative', tab: 'Agriculteur, éleveur, coopérative', Icon: Users,
    question: 'Vous êtes agriculteur, éleveur ou membre d’une coopérative ?',
    lead: 'Associez vos activités à une démarche de valorisation durable des ressources naturelles.',
    text: [
      'ZOUN-MIN vous ouvre des perspectives de diversification à travers les plantations complémentaires, les espaces agroforestiers et la valorisation des ressources végétales et alimentaires.',
      'Vous participez également à la transmission des pratiques locales et à la constitution d’un patrimoine botanique collectif.',
    ],
    cta: 'Rejoindre le réseau des producteurs', img: IMG.pCoop, alt: 'Agricultrice souriante plantant dans un potager',
  },
  {
    id: 'etudiant', tab: 'Étudiant & jeune passionné', Icon: GraduationCap,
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
    id: 'chercheur', tab: 'Chercheur & laboratoire', Icon: Microscope,
    question: 'Vous êtes chercheur, botaniste ou professionnel de laboratoire ?',
    lead: 'Mettez votre expertise au service d’un patrimoine naturel riche en possibilités de recherche.',
    text: [
      'ZOUN-MIN favorise les collaborations scientifiques autour de l’identification des espèces, de l’ethnobotanique, de la phytochimie, de la nutrition, de la biodiversité et de l’étude des ressources minérales.',
      'Vous contribuez à la production de connaissances documentées, à l’analyse des ressources et à l’exploration de nouvelles applications.',
    ],
    cta: 'Proposer une collaboration scientifique', img: IMG.pResearcher, alt: 'Chercheuse observant un échantillon au microscope',
  },
  {
    id: 'tradipraticien', tab: 'Tradipraticien & gardien des savoirs', Icon: HandHeart,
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
    id: 'nutrition', tab: 'Nutrition, bien-être & transformation', Icon: Building2,
    question: 'Vous êtes professionnel de la nutrition, du bien-être ou de la transformation ?',
    lead: 'Explorez de nouvelles ressources naturelles et participez à l’émergence de solutions innovantes.',
    text: [
      'Accédez à un environnement de collaboration autour des matières premières végétales, des préparations alimentaires, des ressources aromatiques et des formulations naturelles.',
      'Vous pouvez participer à des projets de recherche, de transformation, de développement de produits et de valorisation des ressources locales.',
    ],
    cta: 'Développer un partenariat', img: IMG.pNutrition, alt: 'Curcuma en poudre et racines',
  },
  {
    id: 'particulier', tab: 'Particulier', Icon: Heart,
    question: 'Vous êtes un particulier sensible à la nature et à votre bien-être ?',
    lead: 'Redécouvrez les richesses naturelles et les pratiques qui rapprochent l’homme de son environnement.',
    text: [
      'Explorez les ressources botaniques, découvrez les traditions alimentaires, apprenez à reconnaître les plantes et familiarisez-vous avec les principes d’une utilisation responsable des ressources naturelles.',
      'Participez également aux activités de découverte, aux visites pédagogiques et aux initiatives de préservation de la biodiversité.',
    ],
    cta: 'Découvrir ZOUN-MIN', img: IMG.pCitizen, alt: 'Aînée en promenade dans une forêt',
  },
];

const LIBRARY_FILTERS = ['Toutes', 'Arbres', 'Plantes aromatiques', 'Plantes alimentaires', 'Plantes médicinales'] as const;
type LibFilter = (typeof LIBRARY_FILTERS)[number];

const FICHES: { name: string; latin: string; family: string; territory: string; uses: string; cat: Exclude<LibFilter, 'Toutes'>; status: 'Documentée' | 'En cours' }[] = [
  { name: 'Moringa', latin: 'Moringa oleifera', family: 'Moringaceae', territory: 'Afrique de l’Ouest et de l’Est', uses: 'Feuilles consommées en sauces et poudres', cat: 'Plantes alimentaires', status: 'Documentée' },
  { name: 'Baobab', latin: 'Adansonia digitata', family: 'Malvaceae', territory: 'Savanes africaines', uses: 'Pulpe du fruit, feuilles, fibres de l’écorce', cat: 'Arbres', status: 'Documentée' },
  { name: 'Kinkéliba', latin: 'Combretum micranthum', family: 'Combretaceae', territory: 'Sahel et Afrique de l’Ouest', uses: 'Feuilles préparées en infusion traditionnelle', cat: 'Plantes médicinales', status: 'En cours' },
  { name: 'Bissap', latin: 'Hibiscus sabdariffa', family: 'Malvaceae', territory: 'Afrique de l’Ouest', uses: 'Calices utilisés en boissons et confitures', cat: 'Plantes alimentaires', status: 'Documentée' },
  { name: 'Karité', latin: 'Vitellaria paradoxa', family: 'Sapotaceae', territory: 'Zone soudano-sahélienne', uses: 'Beurre issu des amandes, usages alimentaires et cosmétiques', cat: 'Arbres', status: 'Documentée' },
  { name: 'Citronnelle', latin: 'Cymbopogon citratus', family: 'Poaceae', territory: 'Régions tropicales', uses: 'Feuilles aromatiques en cuisine et infusions', cat: 'Plantes aromatiques', status: 'Documentée' },
  { name: 'Neem', latin: 'Azadirachta indica', family: 'Meliaceae', territory: 'Naturalisé dans de nombreuses régions d’Afrique', uses: 'Arbre d’ombrage, usages domestiques traditionnels', cat: 'Plantes médicinales', status: 'En cours' },
  { name: 'Gingembre', latin: 'Zingiber officinale', family: 'Zingiberaceae', territory: 'Cultivé en Afrique de l’Ouest', uses: 'Rhizome utilisé en épice et en boissons', cat: 'Plantes aromatiques', status: 'Documentée' },
];

const COMMITMENTS: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: 'Préserver', text: 'Protéger les espèces végétales et les ressources naturelles.', Icon: ShieldCheck },
  { title: 'Documenter', text: 'Recueillir et transmettre les connaissances botaniques et traditionnelles.', Icon: Archive },
  { title: 'Étudier', text: 'Encourager la recherche et l’analyse scientifique.', Icon: Telescope },
  { title: 'Produire', text: 'Développer les jardins, les forêts médicinales et les plantations agroforestières.', Icon: Sprout },
  { title: 'Valoriser', text: 'Favoriser les applications agricoles, alimentaires, nutritionnelles, cosmétiques et industrielles des ressources naturelles.', Icon: TrendingUp },
];

/* ---------- Utilitaires d'affichage ---------- */

const btnPrimary = 'px-5 sm:px-7 py-3.5 sm:py-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full font-medium inline-flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/30 transition text-sm sm:text-base';
const btnSecondary = 'px-5 sm:px-7 py-3.5 sm:py-4 bg-white border border-slate-300 hover:border-emerald-400 hover:text-emerald-800 rounded-full font-medium inline-flex items-center justify-center gap-2 transition shadow-sm text-sm sm:text-base';
const btnSmall = 'inline-flex items-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-3 shadow-md transition';

function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs text-emerald-800 font-semibold uppercase tracking-wide ${className}`}>
      <Leaf className="w-3.5 h-3.5" /> {children}
    </p>
  );
}

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ========================================================================== */

export default function ZounMinScreen({ onStart }: { onStart: () => void }) {
  const [profile, setProfile] = useState<ProfileId>('producteur');
  const [hectares, setHectares] = useState(2);
  const [share, setShare] = useState<5 | 10>(5);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<LibFilter>('Toutes');
  const [active, setActive] = useState('vision');
  const [form, setForm] = useState({ name: '', email: '', profile: 'producteur' as ProfileId, message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => { document.title = 'ZOUN-MIN — Les forêts de vie | HEALTHY PAGE'; }, []);

  // Sous-navigation : surligne la section visible
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const current = PROFILES.find((p) => p.id === profile)!;
  const area = hectares * 10000;
  const m2 = Math.round(area * (share / 100));

  const fiches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FICHES.filter((f) =>
      (filter === 'Toutes' || f.cat === filter) &&
      (!q || [f.name, f.latin, f.family, f.territory, f.uses].some((v) => v.toLowerCase().includes(q))),
    );
  }, [query, filter]);

  const joinAs = (p: ProfileId) => {
    setForm((f) => ({ ...f, profile: p }));
    setSent(false);
    goTo('rejoindre');
  };

  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 overflow-x-clip">
      <LandingNav onStart={onStart} />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-100 via-lime-50 to-amber-50">
        <div className="absolute -top-20 -right-20 w-[32rem] h-[32rem] bg-emerald-200/50 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-40 -left-32 w-[36rem] h-[36rem] bg-lime-200/40 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-32 right-0 w-[28rem] h-[28rem] bg-amber-100/50 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 pt-8 pb-16 sm:pt-16 sm:pb-28 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 relative z-10">
            <div className="inline-flex flex-col gap-1">
              <span className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-white/85 border border-emerald-300 text-emerald-800 text-xs font-bold tracking-[0.22em] shadow-sm">
                <Trees className="w-4 h-4" /> ZOUN-MIN
              </span>
              <span className="mt-2 text-xs sm:text-sm text-emerald-900/80 font-medium max-w-md">
                Les forêts de vie, les plantes de grandes vertus et les ressources naturelles au service du bien-être humain
              </span>
            </div>
            <h1 className="mt-5 text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-7xl font-bold tracking-tight text-teal-900">
              Retrouver l’essentiel<br />
              <span className="bg-gradient-to-r from-emerald-600 via-lime-600 to-amber-500 bg-clip-text text-transparent">au cœur de la nature.</span>
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg font-semibold text-slate-800 leading-relaxed max-w-xl">
              La nature possède un patrimoine extraordinaire. Apprenons à le préserver, à le comprendre et à en valoriser toutes les richesses.
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              ZOUN-MIN est un concept dédié à la préservation, à la connaissance et à la valorisation des plantes de grandes vertus, des ressources botaniques, minérales et naturelles d’Afrique. À travers la création de jardins et de forêts médicinales, la transmission des savoirs ancestraux, la recherche botanique et le développement de nouvelles formulations naturelles, nous construisons un environnement où la nature, la connaissance et le bien-être humain se rencontrent.
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              <strong className="text-emerald-800">Notre ambition :</strong> faire de chaque territoire un espace de conservation, d’apprentissage, de production et de valorisation de son patrimoine naturel.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              <button onClick={() => goTo('vision')} className={`w-full sm:w-auto ${btnPrimary}`}>
                Découvrir l’univers ZOUN-MIN <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => goTo('rejoindre')} className={`w-full sm:w-auto ${btnSecondary}`}>
                <Sprout className="w-4 h-4" /> Participer au programme
              </button>
            </div>
          </div>

          {/* Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative grid grid-cols-6 grid-rows-6 gap-2 sm:gap-3 aspect-[5/6] sm:aspect-[6/7]">
              <div className="col-span-4 row-span-4 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl ring-1 ring-slate-300 bg-emerald-900">
                <ImageWithFallback src={IMG.heroForest} alt="Forêt baignée de lumière au lever du jour" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-300 bg-emerald-800">
                <ImageWithFallback src={IMG.heroMoringa} alt="Feuilles de moringa" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-300 bg-rose-900">
                <ImageWithFallback src={IMG.heroBissap} alt="Calices de bissap séchés dans une calebasse" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-300 bg-amber-900">
                <ImageWithFallback src={IMG.heroGrinding} alt="Mains préparant des épices au mortier" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="col-span-4 row-span-2 relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-300 bg-amber-200">
                <ImageWithFallback src={IMG.heroBaobab} alt="Baobab dans la savane sénégalaise" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>

            <div className="hidden md:flex absolute -left-4 top-12 bg-white rounded-2xl shadow-2xl p-3 items-center gap-2.5 border border-slate-300 z-10">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><Leaf className="w-5 h-5" /></div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider">Fiche botanique</div>
                <div className="text-sm font-semibold italic">Moringa oleifera</div>
              </div>
            </div>
            <div className="hidden md:flex absolute -right-3 top-1/2 bg-white rounded-2xl shadow-2xl p-3 flex-col gap-1 border border-slate-300 w-52 z-10">
              <div className="flex items-center justify-between">
                <div className="text-xs text-emerald-700 font-medium inline-flex items-center gap-1"><TreeDeciduous className="w-3.5 h-3.5" /> Forêt ZOUN-MIN</div>
                <span className="text-[10px] text-emerald-600">6 espaces</span>
              </div>
              <div className="h-1.5 bg-emerald-100 rounded-full overflow-hidden"><div className="h-full w-2/3 bg-gradient-to-r from-emerald-500 to-lime-500" /></div>
              <div className="text-[10px] text-slate-500">Médicinal · aromatique · alimentaire…</div>
            </div>
            <div className="hidden lg:flex absolute -bottom-4 left-12 bg-white rounded-2xl shadow-2xl p-3 items-center gap-2 border border-slate-300 z-10">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <div className="text-xs">
                <div className="font-semibold">Savoir transmis</div>
                <div className="text-slate-500">Documenté pour les générations futures</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sous-navigation */}
      <nav aria-label="Sections ZOUN-MIN" className="sticky top-14 sm:top-16 z-30 bg-white/90 backdrop-blur-md border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => goTo(s.id)}
              aria-current={active === s.id ? 'true' : undefined}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${active === s.id ? 'bg-emerald-700 text-white shadow-sm' : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-800'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ================= Chiffres clés (bande sombre) ================= */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 via-slate-900 to-amber-900/30" />
        <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] bg-emerald-500/15 blur-3xl rounded-full" />
        <div className="absolute -bottom-32 -left-32 w-[28rem] h-[28rem] bg-amber-500/15 blur-3xl rounded-full" />
        <div className="relative max-w-6xl mx-auto px-4 py-12 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              { v: '6', l: 'composantes dans chaque forêt', Icon: Trees, c: 'from-emerald-500 to-teal-500' },
              { v: '5', l: 'axes de recherche', Icon: FlaskConical, c: 'from-lime-500 to-emerald-500' },
              { v: '5–10 %', l: 'de la parcelle en plantations botaniques', Icon: Layers, c: 'from-amber-500 to-orange-500' },
              { v: '7', l: 'profils de contributeurs', Icon: Users, c: 'from-teal-500 to-cyan-500' },
            ].map((s) => (
              <div key={s.l} className={`relative bg-gradient-to-br ${s.c} backdrop-blur border border-white/30 rounded-2xl p-5 sm:p-6 shadow-lg`}>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.c} flex items-center justify-center shadow-lg mb-3 ring-2 ring-white/20`}><s.Icon className="w-5 h-5 text-white" /></div>
                <div className="text-2xl sm:text-4xl font-bold tracking-tight">{s.v}</div>
                <div className="text-xs sm:text-sm text-white/85 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NOTRE VISION ================= */}
      <section id="vision" className="scroll-mt-32 max-w-6xl mx-auto px-4 py-12 sm:py-24 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-amber-200">
          <ImageWithFallback src={IMG.vision} alt="Allée de baobabs au crépuscule" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <div className="text-[10px] uppercase tracking-[0.18em] text-amber-200 font-medium">Notre vision</div>
            <div className="mt-1 text-lg font-semibold leading-snug">La nature, première source de vie, de ressources et de connaissances.</div>
          </div>
        </div>
        <div>
          <Eyebrow>Notre vision</Eyebrow>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">Réconcilier l’homme avec son patrimoine naturel</h2>
          <p className="mt-4 font-semibold text-slate-800 leading-relaxed">La nature constitue notre première source de vie, de ressources et de connaissances.</p>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Depuis des générations, les populations africaines entretiennent une relation étroite avec leur environnement. Les plantes, les arbres, les racines, les écorces, les feuilles, les fruits, les minéraux et les ressources aquatiques occupent une place importante dans les pratiques alimentaires, les traditions de soin et les modes de vie.
          </p>
          <p className="mt-3 text-slate-600 leading-relaxed">
            ZOUN-MIN entend préserver cet héritage et lui donner une nouvelle dimension à travers une démarche associant savoirs traditionnels, botanique, recherche scientifique, agriculture durable et innovation.
          </p>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Nous souhaitons contribuer à une meilleure connaissance des ressources naturelles africaines, à leur conservation et à leur valorisation économique, nutritionnelle, environnementale et scientifique.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              { Icon: BookOpen, t: 'Savoirs', d: 'traditionnels' },
              { Icon: Microscope, t: 'Science', d: 'et botanique' },
              { Icon: Sprout, t: 'Agriculture', d: 'durable' },
            ].map((v) => (
              <div key={v.t} className="text-center p-3 bg-emerald-50/70 rounded-2xl border border-emerald-300">
                <v.Icon className="w-5 h-5 text-emerald-700 mx-auto mb-1" />
                <div className="text-sm font-semibold">{v.t}</div>
                <div className="text-[11px] text-slate-500">{v.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LES FORÊTS ZOUN-MIN ================= */}
      <section id="forets" className="scroll-mt-32 relative overflow-hidden bg-gradient-to-br from-emerald-200 via-lime-100 to-emerald-100 border-y border-emerald-300">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:py-24">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl mb-10 sm:mb-14 bg-emerald-900">
            <ImageWithFallback src={IMG.forestBanner} alt="Forêt tropicale luxuriante" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/85 via-emerald-950/55 to-transparent" />
            <div className="relative p-6 sm:p-12 max-w-2xl text-white">
              <p className="inline-flex items-center gap-2 text-xs text-lime-200 font-semibold uppercase tracking-wide"><Trees className="w-3.5 h-3.5" /> Les forêts ZOUN-MIN</p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight">Des espaces naturels dédiés à la vie</h2>
              <p className="mt-4 font-semibold text-white/95">Et si chaque forêt devenait aussi un espace de connaissance, de découverte et de préservation du vivant ?</p>
              <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
                Les forêts ZOUN-MIN sont des espaces aménagés pour accueillir, préserver et étudier une grande diversité de plantes à vertus traditionnelles, d’espèces alimentaires, aromatiques, médicinales et forestières. Inspirées notamment des traditions africaines liées aux forêts sacrées, elles associent biodiversité, transmission culturelle, observation botanique et recherche.
              </p>
            </div>
          </div>

          <div className="max-w-2xl mx-auto text-center mb-8">
            <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-teal-900">Chaque espace est organisé autour de plusieurs composantes</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOREST_PARTS.map((p, i) => {
              const c = VIVID[i % VIVID.length];
              return (
                <article key={p.title} className={`group bg-white rounded-3xl border ${c.border} overflow-hidden shadow-sm hover:shadow-xl transition`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-emerald-100">
                    <ImageWithFallback src={p.img} alt={p.alt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                    <div className={`absolute top-4 left-4 w-11 h-11 rounded-xl bg-gradient-to-br ${c.icon} text-white flex items-center justify-center shadow-md`}><p.Icon className="w-5 h-5" /></div>
                  </div>
                  <div className="p-5">
                    <h4 className={`font-bold ${c.text}`}>{p.title}</h4>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-10 text-center text-slate-700 max-w-2xl mx-auto">
            Chaque forêt devient ainsi <strong className="text-emerald-800">un patrimoine vivant, un espace de production et un centre de transmission des connaissances.</strong>
          </p>
          <div className="mt-6 text-center">
            <button onClick={() => joinAs('particulier')} className={btnSmall}>Découvrir les forêts ZOUN-MIN <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* ================= PATRIMOINE BOTANIQUE ================= */}
      <section id="patrimoine" className="scroll-mt-32 max-w-7xl mx-auto px-4 py-12 sm:py-24">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <Eyebrow>Le patrimoine botanique africain</Eyebrow>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">Redonner de la valeur aux connaissances ancestrales</h2>
          <p className="mt-4 font-semibold text-slate-800">Des générations de connaissances, des milliers de ressources naturelles et un patrimoine à transmettre.</p>
          <p className="mt-3 text-slate-600">L’Afrique possède une diversité botanique remarquable et des traditions ethnobotaniques profondément ancrées dans ses sociétés.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {[
            { src: IMG.roots, alt: 'Racines séchées', label: 'Racines' },
            { src: IMG.seeds, alt: 'Graines et noix', label: 'Graines & fruits', shift: true },
            { src: IMG.bark, alt: 'Feuilles et écorces séchées', label: 'Feuilles & écorces' },
            { src: IMG.hibiscus, alt: 'Fleur d’hibiscus', label: 'Fleurs', shift: true },
          ].map((m) => (
            <div key={m.label} className={`relative aspect-square sm:aspect-[4/5] rounded-2xl overflow-hidden shadow-sm bg-amber-100 ${m.shift ? 'sm:translate-y-6' : ''}`}>
              <ImageWithFallback src={m.src} alt={m.alt} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-900/75 to-transparent">
                <span className="text-sm font-semibold text-white">{m.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mt-16">
          <div>
            <p className="text-slate-600 leading-relaxed">
              ZOUN-MIN s’intéresse particulièrement aux connaissances relatives aux plantes, aux racines, aux écorces, aux feuilles, aux graines, aux fruits et aux autres ressources naturelles traditionnellement utilisées dans les pratiques alimentaires et de bien-être.
            </p>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Notre démarche consiste à <strong className="text-emerald-800">collecter, documenter, identifier et organiser</strong> ces connaissances afin de constituer un véritable répertoire du patrimoine botanique africain.
            </p>
            <div className="mt-6 relative rounded-2xl overflow-hidden shadow-md ring-1 ring-slate-300 bg-amber-50 aspect-[4/3]">
              <ImageWithFallback src={IMG.herbariumFern} alt="Planche d’herbier ancienne" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <p className="mt-6 text-slate-600 leading-relaxed">
              Les savoirs transmis par les communautés, les tradipraticiens, les botanistes et les chercheurs trouvent ainsi un espace de documentation et de transmission intergénérationnelle.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-emerald-300 p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg sm:text-xl font-bold text-teal-900">Les informations recueillies sont structurées autour de plusieurs axes</h3>
            <ol className="mt-5 space-y-3">
              {HERITAGE_AXES.map((a, i) => (
                <li key={a} className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 text-white text-sm font-bold flex items-center justify-center shadow-sm">{i + 1}</span>
                  <span className="text-sm text-slate-700 leading-relaxed pt-1.5">{a}</span>
                </li>
              ))}
            </ol>
            <button onClick={() => goTo('bibliotheque')} className={`mt-7 ${btnSmall}`}>Explorer le patrimoine botanique <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* ================= RECHERCHE & INNOVATION ================= */}
      <section id="recherche" className="scroll-mt-32 relative overflow-hidden bg-gradient-to-br from-teal-200 via-emerald-100 to-cyan-100 border-y border-teal-300">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-14">
            <div className="lg:col-span-6">
              <Eyebrow>Recherche et innovation</Eyebrow>
              <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">De la connaissance traditionnelle aux applications modernes</h2>
              <p className="mt-4 font-semibold text-slate-800">Observer, comprendre, analyser et valoriser les ressources naturelles.</p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                ZOUN-MIN développe une approche collaborative entre détenteurs de savoirs traditionnels, spécialistes de la botanique, laboratoires, chercheurs, nutritionnistes et professionnels de la transformation. L’objectif consiste à mieux comprendre les caractéristiques des ressources naturelles et à explorer leurs différentes possibilités d’utilisation.
              </p>
            </div>
            <div className="lg:col-span-6 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[16/10] bg-teal-100">
              <ImageWithFallback src={IMG.researchLeaves} alt="Feuilles fraîches dans une verrerie de laboratoire" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-teal-900 mb-5">Les travaux s’articulent notamment autour de :</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 grid-flow-dense auto-rows-[220px] gap-3 sm:gap-4">
            {RESEARCH.map((r) => (
              <article key={r.title} className={`group relative rounded-2xl overflow-hidden shadow-md ring-1 ring-slate-300 hover:shadow-2xl transition bg-teal-900 ${r.span}`}>
                <ImageWithFallback src={r.img} alt={r.alt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-slate-900/10" />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/20 backdrop-blur text-white flex items-center justify-center ring-1 ring-white/30"><r.Icon className="w-5 h-5" /></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white">
                  <h4 className="text-base sm:text-lg font-semibold leading-tight">{r.title}</h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/85 leading-relaxed line-clamp-4">{r.text}</p>
                </div>
              </article>
            ))}
            <div className="sm:col-span-2 rounded-2xl bg-white/85 border border-teal-300 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Les résultats des recherches contribuent à constituer une <strong className="text-teal-800">base documentaire évolutive</strong>, au service de l’innovation et de la valorisation des ressources naturelles.
              </p>
              <div>
                <button onClick={() => joinAs('chercheur')} className={btnSmall}>Découvrir nos axes de recherche <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= NUTRITION NATURELLE ================= */}
      <section id="nutrition" className="scroll-mt-32 relative overflow-hidden bg-gradient-to-b from-amber-100 via-lime-50 to-emerald-50">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-amber-200/40 blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-lime-200/40 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <Eyebrow>Nutrition naturelle</Eyebrow>
              <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-teal-900 leading-[1.05]">
                Valoriser les ressources qui <span className="bg-gradient-to-br from-emerald-600 via-lime-500 to-amber-500 bg-clip-text text-transparent">nourrissent et revitalisent</span>
              </h2>
              <p className="mt-5 font-semibold text-slate-800 leading-relaxed">Le bien-être commence aussi dans nos habitudes alimentaires et dans la qualité de nos ressources nutritionnelles.</p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Depuis des générations, les populations africaines ont développé des pratiques alimentaires faisant appel à une grande variété de plantes, de céréales, de légumineuses, de fruits, de graines, d’épices et de préparations naturelles. ZOUN-MIN souhaite redonner une place importante à cette diversité à travers l’étude et la valorisation des ressources nutritionnelles locales.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-3 grid-rows-2 gap-3 aspect-[4/3]">
              <div className="col-span-2 row-span-2 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-amber-200">
                <ImageWithFallback src={IMG.legumes} alt="Légumineuses et grains de maïs variés" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-lg bg-orange-200">
                <ImageWithFallback src={IMG.spices} alt="Épices en poudre" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-lg bg-amber-100">
                <ImageWithFallback src={IMG.ginger} alt="Rhizomes de gingembre frais" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <h3 className="mt-14 text-lg sm:text-xl font-bold text-teal-900">Nos axes de développement</h3>
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NUTRITION.map((n, i) => {
              const c = VIVID[(i + 1) % VIVID.length];
              return (
                <div key={n.title} className={`${c.bg} rounded-2xl border ${c.border} p-5 hover:shadow-lg transition`}>
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.icon} text-white flex items-center justify-center mb-3 shadow-sm`}><n.Icon className="w-5 h-5" /></div>
                  <div className={`font-semibold ${c.text}`}>{n.title}</div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{n.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-2xl bg-white/80 border border-emerald-300 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <p className="text-sm sm:text-base text-slate-700 max-w-2xl">
              Notre ambition est de favoriser une alimentation <strong className="text-emerald-800">diversifiée, culturellement enracinée et adaptée</strong> aux ressources disponibles dans chaque environnement.
            </p>
            <button onClick={() => joinAs('nutrition')} className={`flex-shrink-0 ${btnSmall}`}>Explorer la nutrition naturelle <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* ================= EAU, SOLS & MINÉRAUX ================= */}
      <section id="environnement" className="scroll-mt-32 max-w-6xl mx-auto px-4 py-12 sm:py-24 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="order-2 lg:order-1">
          <Eyebrow>L’eau, les sols et les minéraux</Eyebrow>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">Préserver les fondements du vivant</h2>
          <p className="mt-4 font-semibold text-slate-800 leading-relaxed">La santé des écosystèmes participe directement à la qualité de notre environnement et de nos ressources.</p>
          <p className="mt-3 text-slate-600 leading-relaxed">
            L’eau, les sols, les minéraux, la lumière, l’air et la matière organique constituent des éléments essentiels au développement des plantes et au maintien de la biodiversité. ZOUN-MIN intègre ces composantes dans son approche de préservation et de valorisation du patrimoine naturel.
          </p>
          <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">Nos initiatives portent notamment sur</h3>
          <ul className="mt-3 space-y-3">
            {ENVIRONMENT.map((e) => (
              <li key={e.text} className="flex gap-3 text-sm text-slate-700">
                <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0"><e.Icon className="w-4 h-4" /></span>
                <span className="pt-1.5">{e.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-slate-600 leading-relaxed">
            Chaque projet tient compte des particularités géographiques, climatiques, pédologiques et hydrologiques de son territoire. Cette approche permet de développer des espaces naturels adaptés à leur environnement et de favoriser la pérennité des ressources.
          </p>
          <button onClick={() => joinAs('particulier')} className={`mt-7 ${btnSmall}`}>Découvrir notre approche environnementale <ArrowRight className="w-4 h-4" /></button>
        </div>
        <div className="order-1 lg:order-2 grid grid-cols-2 gap-3 sm:gap-4">
          <div className="col-span-2 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl aspect-[16/10] bg-emerald-900">
            <ImageWithFallback src={IMG.water} alt="Ruisseau clair traversant une forêt" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-sky-800 inline-flex items-center gap-1.5"><Droplets className="w-3.5 h-3.5" /> Ressources hydriques</span>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square bg-amber-900">
            <ImageWithFallback src={IMG.soilHands} alt="Mains plantant un jeune semis dans la terre" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-emerald-800">Fertilité des sols</span>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square bg-amber-800">
            <ImageWithFallback src={IMG.compost} alt="Terre fertile tenue dans les mains" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-amber-800">Matière organique</span>
          </div>
        </div>
      </section>

      {/* ================= PROGRAMME AGROFORESTIER ================= */}
      <section id="agroforesterie" className="scroll-mt-32 relative overflow-hidden bg-gradient-to-br from-lime-200 via-amber-100 to-emerald-200 border-y border-lime-300">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <Eyebrow>Programme agroforestier</Eyebrow>
              <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">Intégrer les plantes de grandes vertus dans les exploitations agricoles</h2>
              <p className="mt-4 font-semibold text-slate-800">Produire, préserver et diversifier les ressources de chaque exploitation.</p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                ZOUN-MIN s’intègre également au dispositif agricole <strong className="text-emerald-800">AAGRO</strong> à travers un programme de développement de parcelles agroforestières et de plantations de plantes à grandes vertus. Les producteurs et membres du réseau agricole participent à la constitution progressive d’un patrimoine végétal intégré à leurs exploitations.
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Dans le cadre de ce programme, une superficie comprise entre <strong className="text-emerald-800">5 et 10 % de la parcelle agricole</strong> est consacrée aux plantations botaniques et aux espèces sélectionnées.
              </p>
            </div>
            <div className="grid grid-cols-5 gap-3">
              <div className="col-span-3 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[3/4] bg-emerald-800">
                <ImageWithFallback src={IMG.farmer} alt="Producteur entretenant ses cultures" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="col-span-2 self-end relative rounded-2xl overflow-hidden shadow-lg aspect-[3/4] bg-emerald-700">
                <ImageWithFallback src={IMG.seedlings} alt="Jeunes plants prêts à être plantés" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Simulateur */}
          <div className="mt-12 grid lg:grid-cols-5 gap-5">
            <div className="lg:col-span-3 bg-white rounded-3xl border border-lime-300 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-800 font-semibold"><Layers className="w-5 h-5" /> Simulez votre parcelle botanique</div>
              <label className="mt-6 block">
                <span className="flex items-end justify-between text-sm text-slate-600">
                  Superficie de l’exploitation
                  <span className="text-2xl font-bold text-teal-900">{hectares.toLocaleString('fr-FR')} ha</span>
                </span>
                <input type="range" min={0.5} max={20} step={0.5} value={hectares} onChange={(e) => setHectares(+e.target.value)} className="mt-3 w-full accent-emerald-700" aria-label="Superficie en hectares" />
                <span className="mt-1 flex justify-between text-[11px] text-slate-400"><span>0,5 ha</span><span>20 ha</span></span>
              </label>
              <div className="mt-6 text-sm text-slate-600">Part consacrée aux plantations botaniques</div>
              <div className="mt-2 inline-flex p-1 rounded-full bg-slate-100 border border-slate-200">
                {([5, 10] as const).map((v) => (
                  <button key={v} onClick={() => setShare(v)} aria-pressed={share === v} className={`px-5 py-2 rounded-full text-sm font-semibold transition ${share === v ? 'bg-emerald-700 text-white shadow' : 'text-slate-600 hover:text-emerald-800'}`}>{v} %</button>
                ))}
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                  <div className="text-xs uppercase tracking-wide text-emerald-700 font-semibold">Surface botanique</div>
                  <div className="mt-1 text-3xl font-bold text-teal-900">{m2.toLocaleString('fr-FR')} m²</div>
                  <div className="text-xs text-slate-500">soit {(m2 / 100).toLocaleString('fr-FR')} ares</div>
                </div>
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
                  <div className="text-xs uppercase tracking-wide text-amber-700 font-semibold">Fourchette du programme</div>
                  <div className="mt-1 text-lg font-bold text-slate-800">{Math.round(area * 0.05).toLocaleString('fr-FR')} – {Math.round(area * 0.1).toLocaleString('fr-FR')} m²</div>
                  <div className="text-xs text-slate-500">entre 5 % et 10 % de {hectares.toLocaleString('fr-FR')} ha</div>
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-500">Exemple du programme : pour 2 hectares, 5 % représentent 1 000 m² et 10 % représentent 2 000 m² consacrés aux plantations botaniques.</p>
            </div>
            <div className="lg:col-span-2 bg-white rounded-3xl border border-lime-300 p-6 sm:p-8 shadow-sm flex flex-col">
              <div className="text-sm font-semibold text-slate-700">Visualisation de la parcelle</div>
              <div className="mt-4 grid grid-cols-10 gap-1 aspect-square" role="img" aria-label={`${share} cases sur 100 consacrées aux plantations botaniques`}>
                {Array.from({ length: 100 }).map((_, i) => (
                  <span key={i} className={`rounded-[3px] transition-colors duration-300 ${i < share ? 'bg-emerald-600' : 'bg-amber-100 border border-amber-200'}`} />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-emerald-600" /> Plantations botaniques</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-100 border border-amber-200" /> Cultures de l’exploitation</span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid lg:grid-cols-2 gap-5">
            <div className="bg-white/80 rounded-3xl border border-emerald-300 p-6">
              <h3 className="font-bold text-teal-900">Les plantations envisagées peuvent notamment intégrer</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {SPECIES.map((s) => <span key={s} className="px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-sm text-emerald-900 inline-flex items-center gap-1.5"><Sprout className="w-3.5 h-3.5" /> {s}</span>)}
              </div>
            </div>
            <div className="bg-white/80 rounded-3xl border border-emerald-300 p-6">
              <h3 className="font-bold text-teal-900">Une sélection adaptée à chaque territoire</h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">Les espèces sont sélectionnées en fonction du climat, de la nature des sols, de la disponibilité en eau, des besoins de conservation et des perspectives de valorisation.</p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">Le programme s’inscrit dans une perspective de développement pluriannuel, avec une attention particulière portée à l’implantation, à l’entretien, à la croissance et à la valorisation des plantations.</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <button onClick={() => joinAs('producteur')} className={btnSmall}>Intégrer le programme agroforestier <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* ================= PROFILS ================= */}
      <section id="profils" className="scroll-mt-32 max-w-6xl mx-auto px-4 py-12 sm:py-24">
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <Eyebrow>Une approche adaptée à chaque profil</Eyebrow>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">Quelle est votre place dans ZOUN-MIN ?</h2>
        </div>
        <div role="tablist" aria-label="Profils" className="flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PROFILES.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={profile === p.id}
              onClick={() => setProfile(p.id)}
              className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border transition ${profile === p.id ? 'bg-emerald-700 text-white border-emerald-700 shadow-md' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-400'}`}
            >
              <p.Icon className="w-4 h-4" /> {p.tab}
            </button>
          ))}
        </div>
        <article key={current.id} className="mt-6 bg-white rounded-3xl border border-slate-300 overflow-hidden shadow-sm grid md:grid-cols-2 animate-in fade-in duration-300">
          <div className="relative min-h-[280px] bg-emerald-100">
            <ImageWithFallback src={current.img} alt={current.alt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent" />
            <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-white/95 backdrop-blur flex items-center justify-center text-emerald-800 shadow-md"><current.Icon className="w-6 h-6" /></div>
          </div>
          <div className="p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-teal-900">{current.question}</h3>
            <p className="mt-3 font-semibold text-slate-800">{current.lead}</p>
            {current.text.map((t) => <p key={t} className="mt-3 text-sm text-slate-600 leading-relaxed">{t}</p>)}
            <button onClick={() => joinAs(current.id)} className="mt-6 w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition">
              {current.cta} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* ================= TRANSMISSION & MÉMOIRE ================= */}
      <section id="bibliotheque" className="scroll-mt-32 relative overflow-hidden bg-gradient-to-br from-amber-200 via-yellow-100 to-orange-100 border-y border-amber-300">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <Eyebrow>Transmission et mémoire</Eyebrow>
              <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">Un patrimoine à documenter pour les générations futures</h2>
              <p className="mt-4 font-semibold text-slate-800">Les connaissances d’hier constituent une source d’inspiration pour les innovations de demain.</p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                ZOUN-MIN ambitionne de constituer un véritable almanach des ressources naturelles et des connaissances botaniques africaines. Cette bibliothèque évolutive rassemble des fiches descriptives, des photographies, des vidéos, des observations de terrain, des témoignages et des travaux scientifiques.
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Les contenus sont organisés par espèces, familles botaniques, territoires, caractéristiques, usages traditionnels et résultats de recherche. La transmission intergénérationnelle occupe une place centrale dans cette démarche.
              </p>
            </div>
            <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-amber-50">
              <ImageWithFallback src={IMG.library} alt="Planche botanique d’herbier" className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-white/90 text-xs font-semibold text-amber-900 inline-flex items-center gap-1.5"><Library className="w-3.5 h-3.5" /> Almanach botanique</span>
            </div>
          </div>

          {/* Aperçu de la bibliothèque */}
          <div className="mt-12 bg-white rounded-3xl border border-amber-300 p-5 sm:p-7 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher une espèce, une famille, un territoire…"
                  aria-label="Rechercher dans la bibliothèque botanique"
                  className="w-full h-12 pl-11 pr-4 rounded-full bg-slate-50 border border-slate-300 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {LIBRARY_FILTERS.map((f) => (
                  <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`flex-shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition ${filter === f ? 'bg-amber-500 border-amber-500 text-white' : 'bg-white border-slate-300 text-slate-700 hover:border-amber-400'}`}>{f}</button>
                ))}
              </div>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {fiches.map((f) => (
                <article key={f.latin} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 hover:border-emerald-300 hover:bg-white hover:shadow-md transition">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 text-white flex items-center justify-center font-bold">{f.name.charAt(0)}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${f.status === 'Documentée' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{f.status === 'Documentée' ? 'Fiche documentée' : 'En cours de documentation'}</span>
                  </div>
                  <h3 className="mt-3 font-bold text-teal-900">{f.name}</h3>
                  <div className="text-sm italic text-slate-500">{f.latin}</div>
                  <dl className="mt-3 space-y-1 text-xs text-slate-600">
                    <div className="flex gap-1.5"><dt className="font-semibold text-slate-700 whitespace-nowrap">Famille :</dt><dd>{f.family}</dd></div>
                    <div className="flex gap-1.5"><dt className="font-semibold text-slate-700"><MapPin className="w-3 h-3 inline -mt-0.5" aria-label="Territoire" /></dt><dd>{f.territory}</dd></div>
                    <div className="flex gap-1.5"><dt className="font-semibold text-slate-700 whitespace-nowrap">Usages :</dt><dd>{f.uses}</dd></div>
                  </dl>
                </article>
              ))}
              {fiches.length === 0 && <p className="sm:col-span-2 lg:col-span-4 text-center text-sm text-slate-500 py-6">Aucune fiche ne correspond à votre recherche pour le moment.</p>}
            </div>
            <p className="mt-5 text-xs text-slate-500">Les fiches présentent des usages traditionnels documentés à titre informatif. Elles ne constituent pas un avis médical.</p>
            <div className="mt-6">
              <button onClick={() => joinAs('tradipraticien')} className={btnSmall}>Accéder à la bibliothèque botanique <ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= NOTRE ENGAGEMENT ================= */}
      <section id="engagement" className="scroll-mt-32 max-w-6xl mx-auto px-4 py-12 sm:py-24">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <Eyebrow>Notre engagement</Eyebrow>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-teal-900">Préserver la nature, valoriser la vie</h2>
          <p className="mt-4 font-semibold text-slate-800">Retrouver sa place au sein de la nature, c’est apprendre à comprendre ses équilibres et à participer à leur préservation.</p>
          <p className="mt-3 text-slate-600">ZOUN-MIN repose sur une vision globale qui associe l’être humain, le monde végétal, la faune, les ressources minérales et les écosystèmes. Notre engagement s’articule autour de cinq priorités :</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COMMITMENTS.map((c, i) => {
            const v = VIVID[i % VIVID.length];
            return (
              <div key={c.title} className={`${v.bg} rounded-2xl border ${v.border} p-5 hover:shadow-lg transition flex flex-col`}>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${v.icon} text-white flex items-center justify-center shadow-sm`}><c.Icon className="w-5 h-5" /></div>
                <div className={`mt-3 text-lg font-bold ${v.text}`}>{c.title}</div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{c.text}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-10 text-center text-slate-700 max-w-2xl mx-auto">
          Chaque initiative contribue à une <strong className="text-emerald-800">économie du vivant</strong> fondée sur la connaissance, la préservation et la valorisation responsable du patrimoine naturel.
        </p>
      </section>

      {/* ================= REJOIGNEZ L'UNIVERS ZOUN-MIN ================= */}
      <section id="rejoindre" className="scroll-mt-32 max-w-6xl mx-auto px-4 pb-12 sm:pb-24">
        <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-emerald-700 via-teal-700 to-lime-700 p-6 sm:p-12 lg:p-14 text-white shadow-2xl">
          <ImageWithFallback src={IMG.canopy} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity" />
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/15 blur-3xl rounded-full" />
          <div className="absolute -bottom-24 -right-16 w-80 h-80 bg-amber-300/20 blur-3xl rounded-full" />
          <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/30 text-xs font-bold tracking-[0.22em]"><Trees className="w-4 h-4" /> ZOUN-MIN</span>
              <h2 className="mt-5 text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-white">Rejoignez l’univers ZOUN-MIN</h2>
              <p className="mt-4 font-semibold text-white">La richesse de la nature prend toute sa valeur lorsque nous apprenons à la préserver et à la partager.</p>
              <p className="mt-3 text-white/90 leading-relaxed">
                Que vous soyez producteur, chercheur, étudiant, tradipraticien, professionnel ou simple passionné de nature, votre participation peut contribuer au développement de cet écosystème.
              </p>
              <p className="mt-3 text-white/90 leading-relaxed">
                Ensemble, faisons des ressources naturelles africaines un patrimoine vivant, documenté, préservé et valorisé.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={() => document.getElementById('zm-name')?.focus()} className="px-7 py-3.5 bg-white text-emerald-800 hover:bg-emerald-50 rounded-full font-semibold inline-flex items-center gap-2 shadow-lg">
                  Rejoindre ZOUN-MIN <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={() => { setForm((f) => ({ ...f, profile: 'nutrition' })); document.getElementById('zm-name')?.focus(); }} className="px-7 py-3.5 bg-white/15 backdrop-blur hover:bg-white/25 rounded-full font-semibold inline-flex items-center gap-2 border border-white/30">
                  <Handshake className="w-4 h-4" /> Devenir partenaire
                </button>
              </div>
              <button onClick={() => goTo('profils')} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white">
                Participer à nos programmes <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); if (form.name.trim() && /\S+@\S+\.\S+/.test(form.email)) setSent(true); }}
              className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl"
              aria-label="Formulaire d’adhésion ZOUN-MIN"
            >
              {sent ? (
                <div className="py-8 text-center" role="status">
                  <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center"><CheckCircle2 className="w-7 h-7" /></div>
                  <h3 className="mt-4 text-xl font-bold text-teal-900">Merci {form.name.split(' ')[0]} !</h3>
                  <p className="mt-2 text-sm text-slate-600">Votre demande « {PROFILES.find((p) => p.id === form.profile)?.cta} » a bien été enregistrée. L’équipe ZOUN-MIN vous recontacte par e-mail.</p>
                  <button type="button" onClick={() => { setSent(false); setForm({ name: '', email: '', profile: 'producteur', message: '' }); }} className="mt-5 text-sm font-semibold text-emerald-700 underline underline-offset-4">Envoyer une autre demande</button>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-bold text-teal-900">Je souhaite contribuer</h3>
                  <div className="mt-4 grid gap-3">
                    <label className="text-sm">
                      <span className="text-slate-600">Nom complet</span>
                      <input id="zm-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full h-11 px-4 rounded-xl border border-slate-300 bg-slate-50 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" />
                    </label>
                    <label className="text-sm">
                      <span className="text-slate-600">E-mail</span>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full h-11 px-4 rounded-xl border border-slate-300 bg-slate-50 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" />
                    </label>
                    <label className="text-sm">
                      <span className="text-slate-600">Je suis</span>
                      <select value={form.profile} onChange={(e) => setForm({ ...form, profile: e.target.value as ProfileId })} className="mt-1 w-full h-11 px-3 rounded-xl border border-slate-300 bg-slate-50 outline-none focus:border-emerald-500">
                        {PROFILES.map((p) => <option key={p.id} value={p.id}>{p.tab}</option>)}
                      </select>
                    </label>
                    <label className="text-sm">
                      <span className="text-slate-600">Message (facultatif)</span>
                      <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Votre territoire, vos espèces, votre projet…" className="mt-1 w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none" />
                    </label>
                  </div>
                  <button type="submit" className="mt-5 w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full font-semibold inline-flex items-center justify-center gap-2 shadow-md">
                    <Send className="w-4 h-4" /> {PROFILES.find((p) => p.id === form.profile)?.cta}
                  </button>
                  <p className="mt-3 text-[11px] text-slate-500">Vos informations servent uniquement à vous recontacter au sujet de ZOUN-MIN.</p>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      <LandingFooter accent="emerald" onStart={onStart} />
    </div>
  );
}
