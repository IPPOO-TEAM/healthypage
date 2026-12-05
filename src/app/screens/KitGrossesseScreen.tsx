import { useState } from 'react';
import {
  ArrowRight, CheckCircle2, CreditCard, Calendar, Phone, MessageCircle,
  Heart, Shirt, Milk, Moon, Stethoscope, BookOpen, Sparkles, Wallet,
  ShieldCheck, Globe2, Leaf, Users, Package, ShoppingBag, X,
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { LandingNav } from '../components/LandingNav';
import { LandingFooter } from '../components/LandingFooter';
import { CONTACTS, telHref, waHref } from '../components/contacts';

const SUPPORT_TEL = telHref(CONTACTS.supportPhone) ?? '#';
const SUPPORT_WA = waHref(CONTACTS.supportWhatsapp) ?? '#';
import { HealthyPage } from '../components/Brand';

interface Props { onBack?: () => void; onStart?: () => void }

// Chaque URL est unique — aucune image n'est réutilisée deux fois sur la page.
const U = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=${w}`;

const IMG = {
  // Héro — jolies futures mamans & bébés mignons (4 images = grille paire)
  hero: U('photo-1623669118847-9587296277e6', 1400),
  heroSecondary: U('photo-1623259669885-a5ba5a58fefe', 900),
  heroThird: U('photo-1662464101594-7c3af4e4d97c', 900),
  heroFourth: U('photo-1782478976984-f1c4e67d6ef4', 900),
  // Bandeau & CTA
  babyMother: U('photo-1689452790885-7a5156bbe265', 1600),
  finalCta: U('photo-1782478972004-886a427aa51a', 1200),
  // Catégories — bébés & mamans africains
  cat1: U('photo-1655682597146-eb8412ca7d1c', 1080),
  cat2: U('photo-1555093279-99bf405fe600', 1080),
  cat3: U('photo-1781263409297-77997e64f2e0', 1080),
  cat4: U('photo-1510602955109-0e2f29545fa8', 1080),
  cat5: U('photo-1640563166755-ade9414bbc3c', 1080),
  cat6: U('photo-1737648987004-2f724d30e6b7', 1080),
  // Galerie tendresse africaine (4 images = grille paire)
  gal1: U('photo-1662464101531-43ad33c66f92', 900),
  gal2: U('photo-1549069786-641f4cb652c7', 900),
  gal3: U('photo-1586489250207-b9e590d5d219', 900),
  gal4: U('photo-1580804733865-4a1985aa9557', 900),
  // Fonds des sections colorées
  bgConcept: U('flagged/photo-1551457457-699ff7c5d5f5', 1600),
  bgContenu: U('photo-1548101019-ec4610f40906', 1600),
  bgObjectif: U('photo-1548783102-9eed000b70ef', 1600),
};

const CATEGORIES = [
  { Icon: Heart, n: '01', title: 'Hygiène & soins', img: IMG.cat1, items: [
    'Couches nouveau-né en stock progressif',
    'Lingettes douces & coton bébé',
    'Savon, gel lavant & crème érythème',
    'Thermomètre & sérum physiologique',
    'Kit de premiers soins',
  ]},
  { Icon: Shirt, n: '02', title: 'Vêtements essentiels', img: IMG.cat2, items: [
    'Bodies naissance (0–3 mois)',
    'Pyjamas en coton doux',
    'Bonnet, chaussettes & gants',
    'Lange multifonction',
    'Couverture légère',
  ]},
  { Icon: Milk, n: '03', title: 'Alimentation & allaitement', img: IMG.cat3, items: [
    'Biberons & tétines nouveau-né',
    'Stérilisateur manuel',
    'Lait infantile (si non exclusif)',
    'Coussin d’allaitement',
    'Bavoirs (×3 minimum)',
  ]},
  { Icon: Moon, n: '04', title: 'Confort & sommeil', img: IMG.cat4, items: [
    'Matelas bébé & draps adaptés',
    'Couverture légère',
    'Nid de sommeil',
    'Veilleuse douce (option)',
  ]},
  { Icon: Stethoscope, n: '05', title: 'Maternité, pour la maman', img: IMG.cat5, items: [
    'Tenue d’hôpital confortable',
    'Soutien-gorge d’allaitement',
    'Serviettes & culottes post-partum',
    'Trousse hygiène intime',
    'Tisane post-partum (lactation)',
  ]},
  { Icon: BookOpen, n: '06', title: 'Suivi HEALTHY PAGE', img: IMG.cat6, items: [
    'Carnet de suivi grossesse & naissance',
    'Guide « préparer l’arrivée de bébé »',
    'Liste personnalisée par mois',
    'Conseils nutrition & guide d’urgence',
    'Accès WhatsApp / app / téléphone',
  ]},
];

// Bibliothèque produits — chaque élément a une vraie image et une description.
// Les images produits peuvent revenir d'un kit à l'autre : c'est le même article réel.
type Prod = { img: string; desc: string };
const P: Record<string, Prod> = {
  body:            { img: U('photo-1622290319146-7b63df48a635', 800), desc: 'Bodies en coton doux, ouverture pressionnée pour habiller bébé sans effort.' },
  pyjama:          { img: U('photo-1635278527692-2e8d33b74c99', 800), desc: 'Pyjamas coton respirant, coupe enveloppante pour des nuits confortables.' },
  ensemble:        { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Ensembles de jour assortis pour les sorties et les visites.' },
  brassiere:       { img: U('photo-1636905206149-bc3217e6a198', 800), desc: 'Brassière et gilet chauds pour les premières semaines.' },
  lange:           { img: U('photo-1545177251-1823393ad2bf', 800), desc: 'Langes multifonctions : emmaillotage, protection d’épaule, tapis d’appoint.' },
  langeSouvenir:   { img: U('photo-1606663719783-b669510ed4c3', 800), desc: 'Lange souvenir brodé au prénom de bébé, à garder précieusement.' },
  accessoires:     { img: U('photo-1604298044934-183b970aa1df', 800), desc: 'Bonnet, chaussettes et gants assortis pour garder bébé au chaud.' },
  bonnets:         { img: U('photo-1604298044934-183b970aa1df', 800), desc: 'Deux bonnets en coton doux, taille naissance.' },
  chaussons:       { img: U('photo-1768693602418-260d828b878d', 800), desc: 'Chaussons et moufles doux pour protéger extrémités fragiles.' },
  couverture:      { img: U('photo-1594363680465-a8327ad80b03', 800), desc: 'Couverture légère pour la maison, la poussette et les sorties.' },
  peauPeau:        { img: U('photo-1561567131-f7d83083aee0', 800), desc: 'Couverture peau à peau qui favorise le lien et la régulation thermique.' },
  soins:           { img: U('photo-1763103074871-b78c815fcbcf', 800), desc: 'Trousse de premiers soins complète, prête à l’emploi.' },
  tenueHopital:    { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Tenue d’hôpital confortable, ample et facile à ouvrir.' },
  chemiseNuit:     { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Chemises de nuit d’allaitement à ouverture discrète.' },
  postpartum:      { img: U('photo-1623504557008-5b62c1f53765', 800), desc: 'Serviettes et culottes post-accouchement ultra-absorbantes.' },
  toilette:        { img: U('photo-1766241883982-93328f309dc9', 800), desc: 'Nécessaire de toilette maman : l’essentiel pour la maternité.' },
  tenueBebe:       { img: U('photo-1675715760436-09925b384df2', 800), desc: 'Première tenue de bébé pour les premières photos.' },
  documents:       { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Pochette santé pour regrouper carnet, documents et ordonnances.' },
  couches:         { img: U('photo-1712842955521-55c8c01ef148', 800), desc: 'Couches nouveau-né douces, approvisionnement progressif.' },
  lingettes:       { img: U('photo-1623504557008-5b62c1f53765', 800), desc: 'Lingettes douces et coton bébé pour un change tout en douceur.' },
  gelLavant:       { img: U('photo-1669049710619-759425f48b3e', 800), desc: 'Gel lavant sans savon, respecte le film hydrolipidique de bébé.' },
  creme:           { img: U('photo-1764913672630-23e9fb7e6836', 800), desc: 'Crème change anti-érythème pour protéger le siège.' },
  serum:           { img: U('photo-1669049722859-454862ea1851', 800), desc: 'Sérum physiologique en dosettes pour le nez et les yeux.' },
  thermometre:     { img: U('photo-1712842954048-f23de09a71a0', 800), desc: 'Thermomètre digital à lecture rapide et fiable.' },
  coussinAllaitement:{ img: U('photo-1706953855939-22e0de78f73a', 800), desc: 'Coussin d’allaitement qui soulage le dos et cale bébé.' },
  coussinets:      { img: U('photo-1766241883982-93328f309dc9', 800), desc: 'Coussinets absorbants lavables, doux pour la peau.' },
  cremeMamelon:    { img: U('photo-1764913672630-23e9fb7e6836', 800), desc: 'Crème apaisante mamelons, sans rinçage avant la tétée.' },
  soutienGorge:    { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Soutiens-gorge d’allaitement à clips, maintien tout confort.' },
  tisane:          { img: U('photo-1734607404551-b7fe738caf96', 800), desc: 'Tisane lactation post-partum, plantes traditionnelles.' },
  guide:           { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Guide pratique HEALTHY PAGE, conseils étape par étape.' },
  biberon:         { img: U('photo-1623707430616-d9f956bcac2b', 800), desc: 'Biberons anti-coliques, débit adapté au nouveau-né.' },
  tetines:         { img: U('photo-1654220691322-5d7c45980865', 800), desc: 'Tétines débit lent, silicone souple physiologique.' },
  sterilisateur:   { img: U('photo-1669049710619-759425f48b3e', 800), desc: 'Stérilisateur manuel pour une hygiène irréprochable.' },
  goupillon:       { img: U('photo-1654220691322-5d7c45980865', 800), desc: 'Goupillon et égouttoir pour un nettoyage complet.' },
  doseuse:         { img: U('photo-1623707430616-d9f956bcac2b', 800), desc: 'Boîte doseuse de lait, pratique en déplacement.' },
  bavoirs:         { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Bavoirs en coton absorbant, lot de 6.' },
  matelas:         { img: U('photo-1637618003495-c5b0d81bc17a', 800), desc: 'Matelas bébé ferme + 2 draps-housses adaptés.' },
  nid:             { img: U('photo-1673710632162-4607362419f6', 800), desc: 'Nid de sommeil cocon qui rassure et sécurise bébé.' },
  gigoteuse:       { img: U('photo-1706953855939-22e0de78f73a', 800), desc: 'Gigoteuse légère pour dormir sans risque de découverture.' },
  veilleuse:       { img: U('photo-1787401189718-45fb2852cf29', 800), desc: 'Veilleuse douce à lumière tamisée pour les réveils nocturnes.' },
  doudou:          { img: U('photo-1787401189718-45fb2852cf29', 800), desc: 'Doudou en coton bio, compagnon rassurant de bébé.' },
  mobile:          { img: U('photo-1546094164-381e9487c464', 800), desc: 'Mobile musical pour éveiller et apaiser au coucher.' },
  matelasLanger:   { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Matelas à langer + housse lavable, rebords sécurisés.' },
  liniment:        { img: U('photo-1669049722859-454862ea1851', 800), desc: 'Liniment oléo-calcaire nettoyant et protecteur.' },
  cotonLavable:    { img: U('photo-1623504557008-5b62c1f53765', 800), desc: 'Coton et carrés lavables réutilisables, écologiques.' },
  sacCouches:      { img: U('photo-1768693602418-260d828b878d', 800), desc: 'Sac à couches nomade avec compartiments organisés.' },
  poubelle:        { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Poubelle à couches anti-odeur pour la chambre.' },
  baignoire:       { img: U('photo-1610122748280-d0ae76b10750', 800), desc: 'Baignoire bébé avec support ergonomique et anti-glisse.' },
  thermoBain:      { img: U('photo-1712842954048-f23de09a71a0', 800), desc: 'Thermomètre de bain pour une eau toujours à bonne température.' },
  cape:            { img: U('photo-1630305130592-210da48f151e', 800), desc: 'Cape de bain à capuche, coton éponge très absorbant.' },
  gants:           { img: U('photo-1623504557008-5b62c1f53765', 800), desc: 'Gants de toilette doux, lot de 2.' },
  jouetsBain:      { img: U('photo-1546094164-381e9487c464', 800), desc: 'Jouets de bain flottants pour un moment ludique.' },
  brosse:          { img: U('photo-1766241883982-93328f309dc9', 800), desc: 'Brosse et peigne bébé aux poils très doux.' },
  moucheBebe:      { img: U('photo-1669049710619-759425f48b3e', 800), desc: 'Mouche-bébé pour dégager le nez en douceur.' },
  pansements:      { img: U('photo-1763103074871-b78c815fcbcf', 800), desc: 'Pansements et compresses stériles pour les petits bobos.' },
  paracetamol:     { img: U('photo-1712842817380-8e2903f1053d', 800), desc: 'Paracétamol nourrisson, à utiliser sur avis médical.' },
  carnet:          { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Carnet de suivi santé pour noter poids, soins et rendez-vous.' },
  ceinture:        { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Ceinture de gaine post-partum pour soutenir le ventre.' },
  bouee:           { img: U('photo-1706953855939-22e0de78f73a', 800), desc: 'Coussin bouée d’assise pour un post-partum confortable.' },
  baume:           { img: U('photo-1764913672630-23e9fb7e6836', 800), desc: 'Baume cicatrisant apaisant pour la récupération.' },
  complements:     { img: U('photo-1712842817380-8e2903f1053d', 800), desc: 'Compléments fer et vitamines, à prendre sur avis médical.' },
  bodyPrema:       { img: U('photo-1622290319146-7b63df48a635', 800), desc: 'Bodies taille prématuré, coutures plates ultra-douces.' },
  tenueSortie:     { img: U('photo-1675715760436-09925b384df2', 800), desc: 'Tenue de sortie complète pour le grand jour du retour.' },
  nidAnge:         { img: U('photo-1561567131-f7d83083aee0', 800), desc: 'Nid d’ange / combi-pilote léger, chaud sans surchauffer.' },
  acideFolique:    { img: U('photo-1734607402858-a10164ded7a6', 800), desc: 'Acide folique et vitamines de grossesse, sur avis médical.' },
  journal:         { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Journal de grossesse pour garder chaque étape en mémoire.' },
  tisaneNausee:    { img: U('photo-1734607404551-b7fe738caf96', 800), desc: 'Tisanes anti-nausées douces pour le premier trimestre.' },
  coussinRepos:    { img: U('photo-1706953855939-22e0de78f73a', 800), desc: 'Coussin de repos pour soulager le dos et les jambes.' },
  suivi:           { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Accès au suivi HEALTHY PAGE : conseils, app, WhatsApp, téléphone.' },
  vetGrossesse:    { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Vêtements de grossesse évolutifs, coupe qui accompagne le ventre.' },
  cremeVergetures: { img: U('photo-1766241883982-93328f309dc9', 800), desc: 'Crème anti-vergetures nourrissante, à appliquer chaque jour.' },
  coussinMaternite:{ img: U('photo-1673710632162-4607362419f6', 800), desc: 'Coussin de maternité multi-positions pour mieux dormir.' },
  contention:      { img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Bas de contention pour favoriser la circulation.' },
  ceintureLombaire:{ img: U('photo-1579118515159-beb6f0f79b19', 800), desc: 'Ceinture de soutien lombaire pour soulager le bas du dos.' },
  checklist:       { img: U('photo-1650964336589-96b3f1719a7b', 800), desc: 'Check-list valise maternité, rien d’oublié le jour J.' },
  porteBebe:       { img: U('photo-1729356650188-c89c401ebc48', 800), desc: 'Porte-bébé physiologique qui respecte le dos de bébé.' },
  tshirtPeau:      { img: U('photo-1729356650250-83503d5b5a64', 800), desc: 'T-shirt peau à peau pensé pour l’implication du co-parent.' },
  photoSouvenir:   { img: U('photo-1547106254-ab97c6dea9ce', 800), desc: 'Kit photo souvenir pour immortaliser les premiers instants.' },
  biberonIso:      { img: U('photo-1654220691322-5d7c45980865', 800), desc: 'Biberon isotherme qui garde le lait à température en voyage.' },
  echarpe:         { img: U('photo-1729356650250-83503d5b5a64', 800), desc: 'Écharpe de portage pour garder bébé contre soi, mains libres.' },
  protection:      { img: U('photo-1764913672630-23e9fb7e6836', 800), desc: 'Protection soleil et moustiques adaptée à la peau des bébés.' },
  moustiquaire:    { img: U('photo-1545177251-1823393ad2bf', 800), desc: 'Moustiquaire de berceau, barrière essentielle contre les piqûres.' },
  brumisateur:     { img: U('photo-1669049710619-759425f48b3e', 800), desc: 'Brumisateur et lingettes fraîcheur pour les fortes chaleurs.' },
  chapeau:         { img: U('photo-1604298044934-183b970aa1df', 800), desc: 'Chapeau anti-UV pour protéger bébé au soleil.' },
  solaire:         { img: U('photo-1764913672630-23e9fb7e6836', 800), desc: 'Crème solaire nourrisson haute protection, minérale.' },
  gigoteuseEte:    { img: U('photo-1706953855939-22e0de78f73a', 800), desc: 'Gigoteuse d’été fine, respirante pour les nuits chaudes.' },
};

// Catalogue des kits — chaque kit a une image africaine unique (aucune répétition).
type Item = { label: string; p: string };
type Kit = {
  n: string;
  title: string;
  tagline: string;
  price: number;       // prix total en FCFA
  items: Item[];
  img: string;
  badge?: string;
  tone: 'rose' | 'emerald' | 'sky' | 'amber' | 'violet';
};

const fcfa = (n: number) => n.toLocaleString('fr-FR') + ' FCFA';
const it = (label: string, p: string): Item => ({ label, p });

const KITS: Kit[] = [
  { n: '01', title: 'Kit Naissance Essentiel', tagline: 'Le strict nécessaire pour accueillir bébé sereinement.', price: 45000, tone: 'rose', badge: 'Le plus choisi', img: U('photo-1580685333984-a2a813fe9887', 1080), items: [
    it('6 bodies naissance (0–3 mois)', 'body'), it('4 pyjamas coton doux', 'pyjama'), it('Lot de langes multifonctions', 'lange'), it('Bonnet, chaussettes & gants', 'accessoires'), it('Couverture légère', 'couverture'), it('Trousse de premiers soins', 'soins') ] },
  { n: '02', title: 'Kit Valise Maternité', tagline: 'Tout prêt pour le jour J, maman et bébé.', price: 55000, tone: 'violet', img: U('photo-1710897873816-6b304a644437', 1080), items: [
    it('Tenue d’hôpital confortable', 'tenueHopital'), it('2 chemises de nuit d’allaitement', 'chemiseNuit'), it('Serviettes & culottes post-partum', 'postpartum'), it('Nécessaire de toilette maman', 'toilette'), it('Première tenue de bébé', 'tenueBebe'), it('Documents & pochette santé', 'documents') ] },
  { n: '03', title: 'Kit Hygiène Nouveau-né', tagline: 'Une peau protégée du premier jour.', price: 38000, tone: 'sky', img: U('photo-1518200925927-aa63b1e57a84', 1080), items: [
    it('Couches nouveau-né (2 paquets)', 'couches'), it('Lingettes douces & coton bébé', 'lingettes'), it('Gel lavant sans savon', 'gelLavant'), it('Crème érythème fessier', 'creme'), it('Sérum physiologique (dosettes)', 'serum'), it('Thermomètre digital', 'thermometre') ] },
  { n: '04', title: 'Kit Allaitement Maternel', tagline: 'Accompagner un allaitement serein.', price: 42000, tone: 'amber', img: U('photo-1535932344604-a6eb6e2b4fc8', 1080), items: [
    it('Coussin d’allaitement', 'coussinAllaitement'), it('Coussinets absorbants lavables', 'coussinets'), it('Crème apaisante mamelons', 'cremeMamelon'), it('2 soutiens-gorge d’allaitement', 'soutienGorge'), it('Tisane lactation post-partum', 'tisane'), it('Guide des positions d’allaitement', 'guide') ] },
  { n: '05', title: 'Kit Biberon & Alimentation', tagline: 'Pour un relais biberon en toute hygiène.', price: 48000, tone: 'emerald', img: U('photo-1660841811567-210d7167911b', 1080), items: [
    it('4 biberons anti-coliques', 'biberon'), it('Tétines débit nouveau-né', 'tetines'), it('Stérilisateur manuel', 'sterilisateur'), it('Goupillon & égouttoir', 'goupillon'), it('Boîte doseuse de lait', 'doseuse'), it('6 bavoirs en coton', 'bavoirs') ] },
  { n: '06', title: 'Kit Sommeil & Confort', tagline: 'Des nuits paisibles pour bébé.', price: 60000, tone: 'violet', img: U('photo-1631954977603-3dd385a2cf7c', 1080), items: [
    it('Matelas bébé + 2 draps housse', 'matelas'), it('Nid de sommeil (cocon)', 'nid'), it('Gigoteuse légère', 'gigoteuse'), it('Veilleuse douce', 'veilleuse'), it('Doudou en coton bio', 'doudou'), it('Mobile musical', 'mobile') ] },
  { n: '07', title: 'Kit Change & Couches', tagline: 'Le change organisé, sans rupture.', price: 40000, tone: 'sky', badge: 'Réassort mensuel', img: U('photo-1607266746207-dd74330debc6', 1080), items: [
    it('Couches (approvisionnement 1 mois)', 'couches'), it('Matelas à langer + housse', 'matelasLanger'), it('Liniment oléo-calcaire', 'liniment'), it('Coton & carrés lavables', 'cotonLavable'), it('Sac à couches nomade', 'sacCouches'), it('Poubelle à couches', 'poubelle') ] },
  { n: '08', title: 'Kit Bain & Éveil', tagline: 'Le moment du bain, tendre et ludique.', price: 44000, tone: 'emerald', img: U('photo-1758739010635-72f9b0de5ef6', 1080), items: [
    it('Baignoire bébé + support', 'baignoire'), it('Thermomètre de bain', 'thermoBain'), it('Cape de bain à capuche', 'cape'), it('2 gants de toilette', 'gants'), it('Jouets de bain flottants', 'jouetsBain'), it('Brosse & peigne bébé', 'brosse') ] },
  { n: '09', title: 'Kit Vêtements 0–3 mois', tagline: 'Une garde-robe douce et complète.', price: 50000, tone: 'rose', img: U('photo-1623137124446-0cc256f96d6b', 1080), items: [
    it('8 bodies manches courtes/longues', 'body'), it('5 pyjamas coton', 'pyjama'), it('3 ensembles jour', 'ensemble'), it('Brassière & gilet', 'brassiere'), it('Chaussons & moufles', 'chaussons'), it('Bonnets (×2)', 'bonnets') ] },
  { n: '10', title: 'Kit Premiers Soins & Santé', tagline: 'Prêt à réagir aux petits maux.', price: 35000, tone: 'sky', img: U('photo-1651614928696-eaeb04df77ed', 1080), items: [
    it('Thermomètre frontal', 'thermometre'), it('Mouche-bébé', 'moucheBebe'), it('Sérum physiologique', 'serum'), it('Pansements & compresses', 'pansements'), it('Paracétamol nourrisson (sur avis)', 'paracetamol'), it('Carnet de suivi santé', 'carnet') ] },
  { n: '11', title: 'Kit Post-partum Maman', tagline: 'Prendre soin de soi après la naissance.', price: 46000, tone: 'amber', img: U('photo-1686902711018-03d075fbd77b', 1080), items: [
    it('Ceinture de gaine post-partum', 'ceinture'), it('Culottes & serviettes post-accouchement', 'postpartum'), it('Coussin bouée d’assise', 'bouee'), it('Baume cicatrisant', 'baume'), it('Compléments fer & vitamines (sur avis)', 'complements'), it('Tisane récupération', 'tisane') ] },
  { n: '12', title: 'Kit Prématuré', tagline: 'Adapté aux tout-petits fragiles.', price: 58000, tone: 'violet', img: U('photo-1630250207662-43eeb3965f6b', 1080), items: [
    it('Bodies taille prématuré', 'bodyPrema'), it('Pyjamas ultra-doux', 'pyjama'), it('Bonnet & chaussons miniatures', 'accessoires'), it('Couverture peau à peau', 'peauPeau'), it('Lange léger respirant', 'lange'), it('Guide soins prématuré', 'guide') ] },
  { n: '13', title: 'Kit Jumeaux', tagline: 'Doublé pour accueillir deux merveilles.', price: 95000, tone: 'emerald', badge: 'Édition double', img: U('photo-1647616927583-1d44a79a38a5', 1080), items: [
    it('12 bodies (×2 bébés)', 'body'), it('8 pyjamas assortis', 'pyjama'), it('Coussin d’allaitement double', 'coussinAllaitement'), it('6 biberons', 'biberon'), it('2 nids de sommeil', 'nid'), it('Sac à langer double compartiment', 'sacCouches') ] },
  { n: '14', title: 'Kit Sortie de Maternité', tagline: 'Une première tenue et un retour en douceur.', price: 39000, tone: 'rose', img: U('photo-1547226846-000337daf073', 1080), items: [
    it('Tenue de sortie complète', 'tenueSortie'), it('Nid d’ange / combi-pilote léger', 'nidAnge'), it('Couverture d’accueil', 'couverture'), it('Bonnet & moufles', 'accessoires'), it('Lange souvenir brodé', 'langeSouvenir'), it('Trousse change express', 'soins') ] },
  { n: '15', title: 'Kit 1er Trimestre', tagline: 'Bien démarrer la grossesse.', price: 30000, tone: 'sky', img: U('photo-1644099791405-12be0ba8dde4', 1080), items: [
    it('Acide folique & vitamines (sur avis)', 'acideFolique'), it('Journal de grossesse', 'journal'), it('Tisanes anti-nausées', 'tisaneNausee'), it('Guide nutrition 1er trimestre', 'guide'), it('Coussin de repos', 'coussinRepos'), it('Accès suivi HEALTHY PAGE', 'suivi') ] },
  { n: '16', title: 'Kit 2e Trimestre', tagline: 'Accompagner le ventre qui s’arrondit.', price: 34000, tone: 'amber', img: U('photo-1580804729548-1ea460324947', 1080), items: [
    it('Vêtements de grossesse (2 pièces)', 'vetGrossesse'), it('Crème anti-vergetures', 'cremeVergetures'), it('Coussin de maternité', 'coussinMaternite'), it('Bas de contention', 'contention'), it('Guide exercices doux', 'guide'), it('Playlist & fiches bien-être', 'suivi') ] },
  { n: '17', title: 'Kit 3e Trimestre', tagline: 'La dernière ligne droite, prête.', price: 40000, tone: 'violet', img: U('photo-1716263768545-0597f82fd7e8', 1080), items: [
    it('Coussin d’allaitement précoce', 'coussinAllaitement'), it('Ceinture de soutien lombaire', 'ceintureLombaire'), it('Check-list valise maternité', 'checklist'), it('Guide signes du travail', 'guide'), it('Contacts d’urgence pré-remplis', 'documents'), it('Séance de préparation à l’accouchement', 'suivi') ] },
  { n: '18', title: 'Kit Papa & Famille', tagline: 'Impliquer toute la famille.', price: 28000, tone: 'emerald', img: U('photo-1549068294-04a001ee0638', 1080), items: [
    it('Porte-bébé physiologique', 'porteBebe'), it('Guide « papa présent »', 'guide'), it('T-shirt peau à peau', 'tshirtPeau'), it('Carnet de rôles & tâches', 'carnet'), it('Kit photo souvenir', 'photoSouvenir'), it('Accès app pour co-parent', 'suivi') ] },
  { n: '19', title: 'Kit Voyage & Mobilité', tagline: 'Se déplacer avec bébé, l’esprit léger.', price: 52000, tone: 'sky', img: U('photo-1745335126374-0daeefe4428f', 1080), items: [
    it('Sac à langer nomade', 'sacCouches'), it('Matelas à langer pliable', 'matelasLanger'), it('Biberon isotherme', 'biberonIso'), it('Couches format voyage', 'couches'), it('Écharpe de portage', 'echarpe'), it('Protection soleil & moustiques', 'protection') ] },
  { n: '20', title: 'Kit Saison Chaude', tagline: 'Pensé pour le climat africain.', price: 36000, tone: 'amber', badge: 'Adapté climat', img: U('photo-1772723347879-46b5f522edee', 1080), items: [
    it('Bodies légers en coton respirant', 'body'), it('Moustiquaire berceau', 'moustiquaire'), it('Brumisateur & lingettes fraîcheur', 'brumisateur'), it('Chapeau anti-UV', 'chapeau'), it('Crème solaire nourrisson', 'solaire'), it('Gigoteuse d’été fine', 'gigoteuseEte') ] },
  { n: '21', title: 'Kit Solidaire Essentiel', tagline: 'L’indispensable, au prix le plus juste.', price: 22000, tone: 'rose', badge: 'Prix solidaire', img: U('photo-1697341619864-a2e715be60b7', 1080), items: [
    it('4 bodies naissance', 'body'), it('3 pyjamas', 'pyjama'), it('Lange multifonction', 'lange'), it('Couches (1 paquet)', 'couches'), it('Savon doux bébé', 'gelLavant'), it('Guide essentiel offert', 'guide') ] },
  { n: '22', title: 'Kit Premium Complet', tagline: 'Tout, absolument tout, du premier jour.', price: 150000, tone: 'violet', badge: 'Tout inclus', img: U('photo-1748531231258-f9ddfe848a77', 1080), items: [
    it('Contenu des kits Naissance + Hygiène', 'body'), it('Alimentation & allaitement complets', 'biberon'), it('Sommeil, bain & éveil', 'nid'), it('Post-partum maman', 'postpartum'), it('Suivi premium & téléconsultations', 'suivi'), it('Livraison prioritaire à domicile', 'documents') ] },
];

const TONES: Record<Kit['tone'], { chip: string; title: string; ring: string; btn: string }> = {
  rose:    { chip: 'bg-rose-50 text-rose-700',       title: 'text-rose-700',    ring: 'border-rose-200',    btn: 'bg-rose-700 hover:bg-rose-800' },
  emerald: { chip: 'bg-emerald-50 text-emerald-700', title: 'text-emerald-700', ring: 'border-emerald-200', btn: 'bg-emerald-700 hover:bg-emerald-800' },
  sky:     { chip: 'bg-sky-50 text-sky-700',         title: 'text-sky-700',     ring: 'border-sky-200',     btn: 'bg-sky-700 hover:bg-sky-800' },
  amber:   { chip: 'bg-amber-50 text-amber-800',     title: 'text-amber-800',   ring: 'border-amber-200',   btn: 'bg-amber-600 hover:bg-amber-700' },
  violet:  { chip: 'bg-violet-50 text-violet-700',   title: 'text-violet-700',  ring: 'border-violet-200',  btn: 'bg-violet-700 hover:bg-violet-800' },
};

const OBJECTIFS = [
  { Icon: ShieldCheck, t: 'Réduire les accouchements sans préparation matérielle' },
  { Icon: Wallet, t: 'Éviter les dettes d’urgence à l’hôpital ou en pharmacie' },
  { Icon: Heart, t: 'Permettre aux familles modestes d’accueillir un enfant dignement' },
  { Icon: Sparkles, t: 'Créer une culture de préparation responsable' },
  { Icon: Users, t: 'Renforcer la santé maternelle et infantile' },
];

export default function KitGrossesseScreen({ onStart }: Props) {
  const start = onStart ?? (() => {});
  const [openKit, setOpenKit] = useState<Kit | null>(null);
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <LandingNav onStart={start} />

      {/* Hero — éditorial mobile-first */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-200 via-yellow-100 to-orange-200 border-y border-amber-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-10 sm:pb-16">
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <h1 className="mt-4 text-[2rem] leading-[1.1] sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Préparer l'arrivée de bébé,<br className="hidden sm:block" />
                <span className="italic font-serif text-rose-700">en toute sérénité.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Pour les familles africaines qui veulent offrir à leur enfant une naissance digne, sans stress financier, mois après mois.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={start} className="px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-medium inline-flex items-center gap-2 shadow-sm">
                  Démarrer mon kit <ArrowRight className="w-4 h-4" />
                </button>
                <a href="#contenu" className="px-6 py-3.5 rounded-full bg-white border border-slate-200 hover:border-slate-300 font-medium inline-flex items-center gap-2 text-slate-800">
                  Voir le contenu
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-slate-600">
                <div>
                  <div className="text-2xl font-bold text-slate-900">4×</div>
                  <div className="text-xs">ou 12 mois</div>
                </div>
                <div className="h-10 w-px bg-slate-200" />
                <div>
                  <div className="text-2xl font-bold text-slate-900">6</div>
                  <div className="text-xs">catégories</div>
                </div>
                <div className="h-10 w-px bg-slate-200" />
                <div>
                  <div className="text-2xl font-bold text-slate-900">+50</div>
                  <div className="text-xs">essentiels</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                {[
                  { src: IMG.hero, alt: 'Future maman africaine' },
                  { src: IMG.heroSecondary, alt: 'Grossesse sereine' },
                  { src: IMG.heroThird, alt: 'Bébé africain souriant' },
                  { src: IMG.heroFourth, alt: 'Maman africaine en tenue traditionnelle' },
                ].map((im) => (
                  <div key={im.src} className="relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden shadow-md">
                    <ImageWithFallback src={im.src} alt={im.alt} className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concept — bande premium */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-200 via-pink-100 to-fuchsia-200 border-y border-rose-300">
        <ImageWithFallback src={IMG.bgConcept} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid sm:grid-cols-3 gap-6 sm:gap-10">
          {[
            { Icon: Sparkles, t: 'Concept', d: 'Une prévoyance familiale qui transforme l\'angoisse en sérénité, mois après mois.' },
            { Icon: Wallet, t: 'Accessible', d: 'Paiement échelonné. Chaque élément devient progressivement disponible.' },
            { Icon: Heart, t: 'Humain', d: 'Un accompagnement HEALTHY PAGE de bout en bout : conseils, suivi, urgence.' },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="flex gap-4 bg-white rounded-2xl p-5 border border-rose-300 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold tracking-tight text-rose-700">{t}</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bandeau image full-width — moment maman/bébé */}
      <section className="relative">
        <div className="relative h-[60vw] sm:h-[40vw] max-h-[520px] overflow-hidden">
          <ImageWithFallback src={IMG.babyMother} alt="Mère africaine et son enfant" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-slate-900/20 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pb-8 sm:pb-14">
              <p className="max-w-xl text-white text-xl sm:text-3xl font-serif italic leading-snug">
                « Chaque enfant mérite de naître entouré du strict nécessaire. »
              </p>
              <div className="mt-3 text-white/80 text-sm tracking-wider uppercase"><HealthyPage /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contenu du kit — éditorial */}
      <section id="contenu" className="relative overflow-hidden bg-gradient-to-br from-emerald-200 via-lime-100 to-green-200 border-y border-emerald-300">
        <ImageWithFallback src={IMG.bgContenu} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-emerald-700">Six catégories. <span className="italic font-serif text-lime-700">Zéro oubli.</span></h2>
          <p className="mt-4 text-slate-600 leading-relaxed">Chaque essentiel, du bain au sommeil, pour la maman comme pour bébé, pensé pour la réalité africaine.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-3 sm:gap-6">
          {CATEGORIES.map(({ Icon, n, title, items, img }) => (
            <article key={title} className="group bg-white rounded-3xl overflow-hidden border border-emerald-300 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithFallback src={img} alt={title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              </div>
              <div className="p-6 sm:p-7 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center"><Icon className="w-5 h-5" /></div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-emerald-700">{title}</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {items.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        </div>
      </section>

      {/* Mini-galerie tendresse africaine — masonry, images en pleine taille */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
          {[IMG.gal1, IMG.gal2, IMG.gal3, IMG.gal4].map((src, i) => (
            <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-2xl sm:rounded-3xl">
              <ImageWithFallback src={src} alt="" className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition duration-700" />
            </div>
          ))}
        </div>
      </section>

      {/* Catalogue des kits — 22 kits détaillés */}
      <section id="kits" className="relative overflow-hidden bg-gradient-to-br from-amber-100 via-rose-50 to-fuchsia-100 border-y border-rose-200">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-700 bg-white/70 rounded-full px-3 py-1">
              <Package className="w-3.5 h-3.5" /> 22 kits au choix
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">Composez le kit <span className="italic font-serif text-rose-700">qui vous ressemble.</span></h2>
            <p className="mt-4 text-slate-600 leading-relaxed">Du plus essentiel au plus complet, chaque kit est pensé pour une étape ou un besoin précis. Paiement échelonné disponible sur tous les kits.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
            {KITS.map((kit) => {
              const t = TONES[kit.tone];
              return (
                <article
                  key={kit.n}
                  onClick={() => setOpenKit(kit)}
                  className={`group flex flex-col h-full bg-white rounded-3xl overflow-hidden border ${t.ring} shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition cursor-pointer`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ImageWithFallback src={kit.img} alt={kit.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                    <span className="absolute top-3 left-3 text-[11px] font-mono tracking-wider text-white/90 bg-black/40 backdrop-blur rounded-full px-2.5 py-1">KIT {kit.n}</span>
                    {kit.badge && (
                      <span className={`absolute top-3 right-3 text-[11px] font-semibold rounded-full px-2.5 py-1 ${t.chip} shadow-sm`}>{kit.badge}</span>
                    )}
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${t.title}`}>{kit.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{kit.tagline}</p>
                    <ul className="mt-4 space-y-1.5">
                      {kit.items.map((item) => (
                        <li key={item.label} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item.label}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 group-hover:text-slate-800 transition">
                      Voir le détail des {kit.items.length} éléments <ArrowRight className="w-4 h-4" />
                    </div>
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-end justify-between gap-3">
                      <div>
                        <div className="text-xl font-bold text-slate-900">{fcfa(kit.price)}</div>
                        <div className="text-xs text-slate-500">ou 4× {fcfa(Math.round(kit.price / 4))}</div>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); start(); }} className={`px-4 py-2.5 rounded-full text-white text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm ${t.btn}`}>
                        <ShoppingBag className="w-4 h-4" /> Composer
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fiche détaillée d'un kit — modal */}
      {openKit && (() => {
        const t = TONES[openKit.tone];
        return (
          <div
            className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={openKit.title}
          >
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setOpenKit(null)} />
            <div className="relative w-full sm:max-w-3xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl">
              {/* En-tête image */}
              <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
                <ImageWithFallback src={openKit.img} alt={openKit.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <button
                  onClick={() => setOpenKit(null)}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono tracking-wider text-white/90 bg-black/40 backdrop-blur rounded-full px-2.5 py-1">KIT {openKit.n}</span>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">{openKit.title}</h3>
                  </div>
                  {openKit.badge && (
                    <span className={`text-[11px] font-semibold rounded-full px-2.5 py-1 ${t.chip} shadow-sm`}>{openKit.badge}</span>
                  )}
                </div>
              </div>

              {/* Corps */}
              <div className="p-5 sm:p-7">
                <p className="text-slate-600 leading-relaxed">{openKit.tagline}</p>

                <div className="mt-5 flex items-end justify-between gap-3 pb-5 border-b border-slate-100">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{fcfa(openKit.price)}</div>
                    <div className="text-xs text-slate-500">ou 4× {fcfa(Math.round(openKit.price / 4))} · {openKit.items.length} éléments inclus</div>
                  </div>
                  <button onClick={start} className={`px-5 py-3 rounded-full text-white text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm ${t.btn}`}>
                    <ShoppingBag className="w-4 h-4" /> Composer ce kit
                  </button>
                </div>

                <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500">Déclinaison complète</h4>
                <div className="mt-4 grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {openKit.items.map((item) => {
                    const prod = P[item.p];
                    return (
                      <div key={item.label} className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-3">
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden">
                          <ImageWithFallback src={prod?.img} alt={item.label} className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span className="font-semibold text-slate-800 leading-snug">{item.label}</span>
                          </div>
                          <p className="mt-1 text-sm text-slate-600 leading-relaxed">{prod?.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button onClick={start} className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-medium inline-flex items-center gap-2">
                    Démarrer mon kit <ArrowRight className="w-4 h-4" />
                  </button>
                  <a href={SUPPORT_WA} className="px-5 py-3 rounded-full border border-slate-200 hover:border-slate-300 font-medium inline-flex items-center gap-2 text-slate-800">
                    <MessageCircle className="w-4 h-4" /> Poser une question
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modalités — premium dark */}
      <section className="bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight">Un paiement <span className="italic font-serif text-rose-300">à votre rythme.</span></h2>
            <p className="mt-4 text-white/70 leading-relaxed">Choisissez la formule qui s'adapte à votre quotidien, sans pression, sans surprise.</p>
          </div>
          <div className="mt-8 sm:mt-10 grid md:grid-cols-2 gap-5">
            <div className="bg-white/5 backdrop-blur rounded-3xl p-7 border border-white/10 hover:bg-white/10 transition">
              <div className="flex items-center justify-between">
                <CreditCard className="w-7 h-7 text-rose-300" />
                <span className="text-xs font-mono tracking-wider text-white/60">OPTION 01</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight">Paiement en 4 fois</h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/85">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5" /> Versement initial</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5" /> 3 paiements mensuels ou bimensuels</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5" /> Livraison progressive ou totale</li>
              </ul>
            </div>
            <div className="bg-white/5 backdrop-blur rounded-3xl p-7 border border-white/10 hover:bg-white/10 transition">
              <div className="flex items-center justify-between">
                <Calendar className="w-7 h-7 text-rose-300" />
                <span className="text-xs font-mono tracking-wider text-white/60">OPTION 02</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight">Étalement sur 12 mois</h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/85">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5" /> Micro-paiement mensuel</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5" /> Constitution progressive du kit</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5" /> Remise avant ou après naissance</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button onClick={start} className="px-7 py-3.5 rounded-full bg-white text-slate-900 hover:bg-rose-50 font-semibold inline-flex items-center gap-2 shadow-sm">
              Choisir ma formule <ArrowRight className="w-4 h-4" />
            </button>
            <a href={SUPPORT_WA} className="px-6 py-3.5 rounded-full border border-white/20 hover:bg-white/10 font-medium inline-flex items-center gap-2 text-white">
              <MessageCircle className="w-4 h-4" /> Une question ? WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Objectif social */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-200 via-blue-100 to-cyan-200 border-y border-sky-300">
        <ImageWithFallback src={IMG.bgObjectif} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-sky-700">Un objectif <span className="italic font-serif text-violet-700">social,</span> pas commercial.</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Notre ambition : que <span className="font-medium text-slate-900">l'arrivée d'un enfant</span> ne soit jamais un événement de stress matériel, surtout pour les foyers les plus modestes.
            </p>
          </div>
          <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-3 sm:gap-4">
            {OBJECTIFS.map(({ Icon, t }) => (
              <li key={t} className="flex items-start gap-3 bg-white border border-sky-300 shadow-sm rounded-2xl p-4 sm:p-5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm text-slate-700 leading-relaxed mt-1">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </section>

      {/* Final CTA — éditorial avec image africaine */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-rose-700 text-white">
          <ImageWithFallback src={IMG.finalCta} alt="Couple africain attendant un enfant" className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-br from-rose-900/85 via-rose-700/70 to-fuchsia-700/60" />
          <div className="relative p-7 sm:p-12 lg:p-16 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <Leaf className="w-9 h-9 mb-4 text-rose-100" />
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">Préparez l'arrivée de votre bébé, <span className="italic font-serif">sereinement.</span></h2>
              <p className="mt-4 text-white/90 leading-relaxed max-w-md">Démarrez votre Kit Grossesse aujourd'hui. Constituez son contenu mois après mois, sans pression, sans surprise.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={start} className="px-7 py-3.5 bg-white text-rose-700 hover:bg-rose-50 rounded-full font-semibold inline-flex items-center gap-2 shadow-lg">
                  Souscrire au kit <ArrowRight className="w-4 h-4" />
                </button>
                <a href={SUPPORT_TEL} className="px-6 py-3.5 bg-white/15 backdrop-blur hover:bg-white/25 rounded-full font-medium inline-flex items-center gap-2 border border-white/20">
                  <Phone className="w-4 h-4" /> Être rappelé(e)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LandingFooter accent="rose" onStart={start} />
    </div>
  );
}
