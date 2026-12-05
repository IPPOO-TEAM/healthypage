import { createBrowserRouter, Navigate, Outlet, useLocation, useNavigate, useParams, RouterProvider } from 'react-router';
import { ComponentType, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Layout from './components/Layout';
import HomeScreen from './screens/HomeScreen';
import RdvActionScreen from './screens/RdvActionScreen';
import ProfileScreen from './screens/ProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';
import RdvScreen from './screens/RdvScreen';
import ExamensScreen from './screens/ExamensScreen';
import MedicamentsScreen from './screens/MedicamentsScreen';
import BienEtreScreen from './screens/BienEtreScreen';
import CenterDetailScreen from './screens/CenterDetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import MesRessentisScreen from './screens/MesRessentisScreen';
import MesRdvScreen from './screens/MesRdvScreen';
import MesPaiementsScreen from './screens/MesPaiementsScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import AlertesMedicalesScreen from './screens/AlertesMedicalesScreen';
import ChatMedicalScreen from './screens/ChatMedicalScreen';
import TeleconsultationScreen from './screens/TeleconsultationScreen';
import CarnetSanteScreen from './screens/CarnetSanteScreen';
import CoffreFortScreen from './screens/CoffreFortScreen';
import RappelsVaccinScreen from './screens/RappelsVaccinScreen';
import ProfilSanteScreen from './screens/ProfilSanteScreen';
import ProfilSanteSectionScreen from './screens/ProfilSanteSectionScreen';
import ParametresScreen from './screens/ParametresScreen';
import ConseilsPersonnalisesScreen from './screens/ConseilsPersonnalisesScreen';
import HistoriqueSoinsScreen from './screens/HistoriqueSoinsScreen';
import NutritionScreen from './screens/bienetre/NutritionScreen';
import SommeilScreen from './screens/bienetre/SommeilScreen';
import ActivitePhysiqueScreen from './screens/bienetre/ActivitePhysiqueScreen';
import GestionStressScreen from './screens/bienetre/GestionStressScreen';
import ExercicesRespirationScreen from './screens/bienetre/ExercicesRespirationScreen';
import YogaScreen from './screens/bienetre/YogaScreen';
import PosologieDetailScreen from './screens/ordonnances/PosologieDetailScreen';
import TraitementsEnCoursScreen from './screens/ordonnances/TraitementsEnCoursScreen';
import RenouvellementOrdonnanceScreen from './screens/ordonnances/RenouvellementOrdonnanceScreen';
import AssistanceScreen from './screens/AssistanceScreen';
import AssurancesScreen from './screens/AssurancesScreen';
import ParrainageScreen from './screens/ParrainageScreen';
import ChoixSpecialisteScreen from './screens/ChoixSpecialisteScreen';
import MedecinsScreen from './screens/MedecinsScreen';
import AnnuaireProsScreen from './screens/AnnuaireProsScreen';
import ProPublicProfileScreen from './screens/ProPublicProfileScreen';
import RoleSelectScreen, { Role } from './screens/RoleSelectScreen';
import SplashGridScreen from './screens/SplashGridScreen';
import LoginProScreen from './screens/pro/LoginProScreen';
import DashboardProScreen from './screens/pro/DashboardProScreen';
import DossierPatientScreen from './screens/pro/DossierPatientScreen';
import ProLayout, { ProTab } from './screens/pro/ProLayout';
import AgendaProScreen from './screens/pro/AgendaProScreen';
import PatientsProScreen from './screens/pro/PatientsProScreen';
import MessagerieProScreen from './screens/pro/MessagerieProScreen';
import ProfilProScreen from './screens/pro/ProfilProScreen';
import AdminBackoffice from './screens/admin/AdminBackoffice';
import AdminLoginScreen from './screens/admin/AdminLoginScreen';
import MaCarteScreen from './screens/MaCarteScreen';
import CentersMapScreen from './screens/CentersMapScreen';
import RateCenterScreen from './screens/RateCenterScreen';
import PharmacopeeScreen from './screens/PharmacopeeScreen';
import TriageScreen from './screens/TriageScreen';
import CarsHelfyScreen from './screens/CarsHelfyScreen';
import HotelBienEtreScreen from './screens/HotelBienEtreScreen';
import PedoSuiviScreen from './screens/PedoSuiviScreen';
import DiasporaScreen from './screens/DiasporaScreen';
import EntrepriseScreen from './screens/EntrepriseScreen';
import CarnetFemmesScreen from './screens/CarnetFemmesScreen';
import LaboratoireScreen from './screens/LaboratoireScreen';
import MetaphysiqueScreen from './screens/MetaphysiqueScreen';
import FondsScreen from './screens/FondsScreen';
import PharmacieScreen from './screens/PharmacieScreen';
import RuralScreen from './screens/RuralScreen';
import MicroCabineScreen from './screens/MicroCabineScreen';
import MobiliteSanteScreen from './screens/MobiliteSanteScreen';
import BoxAlimentairesScreen from './screens/BoxAlimentairesScreen';
import CarnetFamilialScreen from './screens/CarnetFamilialScreen';
import BibliothequeScreen from './screens/BibliothequeScreen';
import CompagnieScreen from './screens/CompagnieScreen';
import PsychocorporelScreen from './screens/PsychocorporelScreen';
import GuichetHospitalierScreen from './screens/GuichetHospitalierScreen';
import CoDiagnosticScreen from './screens/CoDiagnosticScreen';
import SemaineSanteScreen from './screens/SemaineSanteScreen';
import CategorieAdherentScreen from './screens/CategorieAdherentScreen';
import VoyageLoisirsScreen from './screens/VoyageLoisirsScreen';
import UrgencesScreen from './screens/UrgencesScreen';
import JeuxScreen from './screens/JeuxScreen';
import LandingScreen from './screens/LandingScreen';
import AboutScreen from './screens/AboutScreen';
import SpecialitesScreen from './screens/SpecialitesScreen';
import KitGrossesseScreen from './screens/KitGrossesseScreen';
import ScarificationScreen from './screens/ScarificationScreen';
import VoyagePublicScreen from './screens/VoyagePublicScreen';
import VoyageShell from './voyage/VoyageShell';
import VoyageExplorerScreen from './voyage/screens/ExplorerScreen';
import VoyageCarteScreen from './voyage/screens/CarteScreen';
import VoyageFavorisScreen from './voyage/screens/FavorisScreen';
import VoyageAvantagesScreen from './voyage/screens/AvantagesScreen';
import VoyageProfilScreen from './voyage/screens/ProfilScreen';
import VoyageLieuDetailScreen from './voyage/screens/LieuDetailScreen';
import VoyageRechercheScreen from './voyage/screens/RechercheScreen';
import VoyageCollectionScreen from './voyage/screens/CollectionScreen';
import VoyageInspirationsScreen from './voyage/screens/InspirationsScreen';
import VoyageExperiencesScreen from './voyage/screens/ExperiencesScreen';
import VoyageGuidesScreen from './voyage/screens/GuidesScreen';
import VoyageGuideDetailScreen from './voyage/screens/GuideDetailScreen';
import VoyageEvenementsScreen from './voyage/screens/EvenementsScreen';
import VoyageCommunauteScreen from './voyage/screens/CommunauteScreen';
import VoyageConciergerieScreen from './voyage/screens/ConciergerieScreen';
import VoyageReservationScreen from './voyage/screens/ReservationScreen';
import VoyageMesVoyagesScreen from './voyage/screens/MesVoyagesScreen';
import VoyageAvisScreen from './voyage/screens/AvisScreen';
import VoyageMessagesScreen from './voyage/screens/MessagesScreen';
import SejourDetailScreen from './screens/SejourDetailScreen';
import UrgencesPublicScreen from './screens/UrgencesPublicScreen';
import AssistanceJuridiquePublicScreen from './screens/AssistanceJuridiquePublicScreen';
import LegalShell from './legal/LegalShell';
import LegalAccueilScreen from './legal/screens/AccueilScreen';
import LegalDomainesScreen from './legal/screens/DomainesScreen';
import LegalDossiersScreen from './legal/screens/DossiersScreen';
import LegalProfilScreen from './legal/screens/ProfilScreen';
import LegalDomainDetailScreen from './legal/screens/DomainDetailScreen';
import LegalCentreDetailScreen from './legal/screens/CentreDetailScreen';
import JeuxPublicScreen from './screens/JeuxPublicScreen';
import HappyShell from './happy/HappyShell';
import HappyAccueilScreen from './happy/screens/AccueilScreen';
import HappyCatalogueScreen from './happy/screens/CatalogueScreen';
import HappyRecompensesScreen from './happy/screens/RecompensesScreen';
import HappyProfilScreen from './happy/screens/ProfilScreen';
import HappyGameDetailScreen from './happy/screens/GameDetailScreen';
import CarnetSantePresentationScreen from './screens/CarnetSantePresentationScreen';
import PodcastSanteScreen from './screens/PodcastSanteScreen';
import PodcastShell from './podcast/PodcastShell';
import PodcastHomeScreen from './podcast/screens/PodcastHomeScreen';
import PodcastForYouScreen from './podcast/screens/PodcastForYouScreen';
import PodcastDiscoverScreen from './podcast/screens/PodcastDiscoverScreen';
import PodcastSearchScreen from './podcast/screens/PodcastSearchScreen';
import PodcastLibraryScreen from './podcast/screens/PodcastLibraryScreen';
import PodcastProfileScreen from './podcast/screens/PodcastProfileScreen';
import LiveShell from './live/LiveShell';
import LiveHomeScreen from './live/screens/LiveHomeScreen';
import LiveRadioScreen from './live/screens/LiveRadioScreen';
import LiveTVScreen from './live/screens/LiveTVScreen';
import LiveScheduleScreen from './live/screens/LiveScheduleScreen';
import LiveFavoritesScreen from './live/screens/LiveFavoritesScreen';
import { useUniversalAuth, UniversalAuthScreen, completeAuthSession } from './auth/UniversalAuth';
import { ensureDemoSeed, getCurrentAccount, logoutAccount } from './components/accounts';
import { api } from './components/api';

// ---------- Storage helpers ----------
const ls = {
  get: (k: string) => { try { return window.localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { window.localStorage.setItem(k, v); } catch {} },
  del: (k: string) => { try { window.localStorage.removeItem(k); } catch {} }
};

// ---------- Patient screen-id → path mapping ----------
const PATIENT_PATHS: Record<string, string> = {
  home: '/patient/home',
  profile: '/patient/profile',
  favorites: '/patient/favorites',
  rdv: '/patient/rdv',
  examens: '/patient/examens',
  medicaments: '/patient/medicaments',
  bienetre: '/patient/bienetre',
  ressentis: '/patient/ressentis',
  mesrdv: '/patient/mesrdv',
  paiements: '/patient/paiements',
  notifications: '/patient/notifications',
  alertes: '/patient/alertes',
  chat: '/patient/chat',
  teleconsultation: '/patient/teleconsultation',
  carnet: '/patient/carnet',
  coffre: '/patient/coffre',
  vaccins: '/patient/vaccins',
  profilSante: '/patient/profil-sante',
  parametres: '/patient/parametres',
  conseils: '/patient/conseils',
  historique: '/patient/historique',
  nutrition: '/patient/nutrition',
  sommeil: '/patient/sommeil',
  activite: '/patient/activite',
  stress: '/patient/stress',
  respiration: '/patient/respiration',
  yoga: '/patient/yoga',
  posologie: '/patient/posologie',
  traitements: '/patient/traitements',
  renouvellement: '/patient/renouvellement',
  assistance: '/patient/assistance',
  assurances: '/patient/assurances',
  parrainage: '/patient/parrainage',
  carte: '/patient/carte',
  pharmacopee: '/patient/pharmacopee',
  triage: '/patient/triage',
  cars: '/patient/cars',
  hotel: '/patient/hotel',
  pedo: '/patient/pedo',
  diaspora: '/patient/diaspora',
  entreprise: '/patient/entreprise',
  femmes: '/patient/femmes',
  laboratoire: '/patient/laboratoire',
  metaphysique: '/patient/metaphysique',
  fonds: '/patient/fonds',
  pharmacie: '/patient/pharmacie',
  rural: '/patient/rural',
  microcabine: '/patient/microcabine',
  mobilite: '/patient/mobilite',
  box: '/patient/box',
  famille: '/patient/famille',
  bibliotheque: '/patient/bibliotheque',
  compagnie: '/patient/compagnie',
  psychocorporel: '/patient/psychocorporel',
  guichet: '/patient/guichet',
  codiag: '/patient/codiag',
  sas: '/patient/sas',
  categorie: '/patient/categorie',
  specialistes: '/patient/specialistes',
  medecins: '/patient/medecins',
  annuaire: '/patient/annuaire',
  macarte: '/patient/macarte',
  editProfile: '/patient/edit-profile',
  voyage: '/patient/voyage',
  urgences: '/patient/urgences',
  jeux: '/patient/jeux'
};

const TOP_TABS = new Set(['home', 'profile', 'favorites', 'rdv', 'examens', 'medicaments', 'bienetre']);

function usePatientNavigate() {
  const navigate = useNavigate();
  return (screen: string) => {
    const path = PATIENT_PATHS[screen];
    if (path) navigate(path);
    else console.warn('Unknown patient screen id:', screen);
  };
}

// ---------- Root gate (role + onboarding) ----------
function RootIndex() {
  useEffect(() => { ensureDemoSeed(); }, []);
  const role = ls.get('healthy-page:role') as Role | null;
  const { open, user } = useUniversalAuth();
  const [splashDone, setSplashDone] = useState<boolean>(() => ls.get('healthy-page:splash-seen') === '1');
  const [pickedRole, setPickedRole] = useState<Role | null>(null);

  useEffect(() => {
    if (user && !ls.get('healthy-page:role')) {
      ls.set('healthy-page:role', 'patient');
      ls.set('healthy-page:onboarded', 'true');
      window.location.href = '/patient/home';
    }
  }, [user]);

  if (typeof window !== 'undefined' && window.location.search.includes('admin')) {
    try { window.localStorage.removeItem('healthy-page:role'); } catch {}
    return <AdminLoginScreen
      onLogin={() => { window.location.href = '/admin'; }}
      onBack={() => { window.location.href = '/'; }}
    />;
  }
  if (role) return <Navigate to={roleHome(role)} replace />;

  if (!splashDone) {
    return <SplashGridScreen onDone={() => { ls.set('healthy-page:splash-seen', '1'); setSplashDone(true); }} />;
  }
  if (!pickedRole) {
    return <RoleSelectScreen onSelect={(r) => {
      if (r === 'admin') { window.location.href = '/?admin=1'; return; }
      if (r === 'pro') { window.location.href = '/pro/login'; return; }
      setPickedRole(r);
      // Sélection profil → directement à l'inscription/connexion (pas de landing).
      open({ from: 'Sélection profil' });
    }} />;
  }
  // Filet de sécurité : si l'auth ne s'ouvre pas, on tente à nouveau.
  return <RoleSelectScreen onSelect={(r) => {
    if (r === 'admin') { window.location.href = '/?admin=1'; return; }
    if (r === 'pro') { window.location.href = '/pro/login'; return; }
    setPickedRole(r);
    open({ from: 'Sélection profil' });
  }} />;
}

function roleHome(r: Role): string {
  if (r === 'admin') return '/admin';
  if (r === 'pro') return '/pro';
  return '/patient';
}

// ---------- Patient shell ----------
function PatientShell() {
  const role = ls.get('healthy-page:role');
  const onboarded = ls.get('healthy-page:onboarded') === 'true';
  const location = useLocation();
  const navigate = useNavigate();

  // Self-heal : un compte créé localement (acc_xxx) peut ne pas encore exister
  // côté backend si l'auth s'est terminée avant la sync. On crée le patient
  // backend et on met à jour patientId pour éviter les 404 sur /patients/acc_xxx.
  useEffect(() => {
    const pid = ls.get('healthy-page:patientId');
    if (!pid || !pid.startsWith('acc_')) return;
    const cur = getCurrentAccount();
    if (!cur || cur.id !== pid || cur.backendId) return;
    (async () => {
      try {
        const { ensureBackendPatient } = await import('./components/accounts');
        await ensureBackendPatient(cur.id);
      } catch {}
    })();
  }, []);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = ls.get('healthy-page:theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark'); else root.classList.remove('dark');
    ls.set('healthy-page:theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // scroll memory per route, hooks must run before any early return
  const scrollMem = useRef<Record<string, number>>({});
  const prevKey = useRef<string>(location.pathname);
  useLayoutEffect(() => {
    const el = document.getElementById('hp-scroll-area');
    if (!el) return;
    if (prevKey.current !== location.pathname) {
      scrollMem.current[prevKey.current] = el.scrollTop;
    }
    const saved = scrollMem.current[location.pathname];
    el.scrollTo({ top: saved ?? 0, behavior: saved != null ? 'auto' : 'smooth' });
    prevKey.current = location.pathname;
  }, [location.pathname]);

  if (!role) return <Navigate to="/" replace />;
  if (role !== 'patient') return <Navigate to={roleHome(role as Role)} replace />;
  // L'inscription est désormais minimaliste : on accède directement au tableau de bord
  // et on complète le profil depuis l'app si besoin.
  if (!onboarded) ls.set('healthy-page:onboarded', 'true');

  const segment = location.pathname.split('/')[2] || 'home';
  const activeTab = TOP_TABS.has(segment) ? segment : 'home';

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={(tab) => navigate(PATIENT_PATHS[tab] ?? '/patient/home')}
      darkMode={darkMode}
      onToggleDark={() => setDarkMode((d) => !d)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

// ---------- Patient route wrappers ----------
function HomeRoute() {
  const nav = usePatientNavigate();
  return <HomeScreen onNavigate={nav} />;
}
function ProfileRoute() {
  const nav = usePatientNavigate();
  return <ProfileScreen onNavigate={nav} />;
}
function FavoritesRoute() {
  const navigate = useNavigate();
  return <FavoritesScreen onBack={() => navigate('/patient/profile')} onSelectCenter={(id) => navigate(`/patient/center/${id}`)} />;
}
function RdvRoute() {
  const nav = usePatientNavigate();
  const navigate = useNavigate();
  return <RdvScreen onSelectCenter={(id) => navigate(`/patient/center/${id}`)} onNavigate={nav} />;
}
function ExamensRoute() { return <ExamensScreen />; }
function MedicamentsRoute() {
  const nav = usePatientNavigate();
  return <MedicamentsScreen onNavigate={nav} />;
}
function BienEtreRoute() {
  const nav = usePatientNavigate();
  return <BienEtreScreen onNavigate={nav} />;
}
function CenterRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <CenterDetailScreen centerId={Number(id)} onBack={() => navigate(-1)} onRate={() => navigate(`/patient/center/${id}/rate`)} />;
}
function CentersMapRoute() {
  const navigate = useNavigate();
  return <CentersMapScreen onBack={() => navigate(-1)} onSelectCenter={(id) => navigate(`/patient/center/${id}`)} />;
}
function RateCenterRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <RateCenterScreen centerId={Number(id)} onBack={() => navigate(-1)} />;
}

function withBack<P extends { onBack: () => void }>(Comp: ComponentType<P>, extra?: (nav: ReturnType<typeof usePatientNavigate>) => Partial<P>) {
  return function Wrapped() {
    const navigate = useNavigate();
    const nav = usePatientNavigate();
    const props = { onBack: () => navigate(-1), ...(extra ? extra(nav) : {}) } as P;
    return <Comp {...props} />;
  };
}

const RessentisRoute = withBack(MesRessentisScreen, (nav) => ({ onNavigate: nav }) as any);
const MesRdvRoute = withBack(MesRdvScreen, (nav) => ({ onNavigate: nav }) as any);
const MesPaiementsRoute = withBack(MesPaiementsScreen);
const NotificationsRoute = withBack(NotificationsScreen);
const AlertesRoute = withBack(AlertesMedicalesScreen, (nav) => ({ onNavigate: nav }) as any);
const ChatRoute = withBack(ChatMedicalScreen, (nav) => ({ onNavigate: nav }) as any);
const TeleconsultationRoute = withBack(TeleconsultationScreen, (nav) => ({ onNavigate: nav }) as any);
const CarnetRoute = withBack(CarnetSanteScreen);
const CoffreFortRoute = withBack(CoffreFortScreen);
const RappelsVaccinRoute = withBack(RappelsVaccinScreen);
const ProfilSanteRoute = withBack(ProfilSanteScreen);
const ProfilSanteSectionRoute = withBack(ProfilSanteSectionScreen);
const ParametresRoute = withBack(ParametresScreen);
const EditProfileRoute = withBack(EditProfileScreen);
const ConseilsRoute = withBack(ConseilsPersonnalisesScreen, (nav) => ({ onNavigate: nav }) as any);
const HistoriqueRoute = withBack(HistoriqueSoinsScreen);
const NutritionRoute = withBack(NutritionScreen);
const SommeilRoute = withBack(SommeilScreen);
const ActiviteRoute = withBack(ActivitePhysiqueScreen);
const StressRoute = withBack(GestionStressScreen, (nav) => ({ onNavigate: nav }) as any);
const RespirationRoute = withBack(ExercicesRespirationScreen);
const YogaRoute = withBack(YogaScreen);
const PosologieRoute = withBack(PosologieDetailScreen);
const TraitementsRoute = withBack(TraitementsEnCoursScreen, (nav) => ({ onNavigate: nav }) as any);
const RenouvellementRoute = withBack(RenouvellementOrdonnanceScreen);
const AssistanceRoute = withBack(AssistanceScreen);
const AssurancesRoute = withBack(AssurancesScreen);
const ParrainageRoute = withBack(ParrainageScreen);
const PharmacopeeRoute = withBack(PharmacopeeScreen);
const TriageRoute = withBack(TriageScreen);
const CarsHelfyRoute = withBack(CarsHelfyScreen);
const HotelRoute = withBack(HotelBienEtreScreen);
const PedoRoute = withBack(PedoSuiviScreen);
const DiasporaRoute = withBack(DiasporaScreen);
const EntrepriseRoute = withBack(EntrepriseScreen);
const FemmesRoute = withBack(CarnetFemmesScreen);
const LaboratoireRoute = withBack(LaboratoireScreen);
const MetaphysiqueRoute = withBack(MetaphysiqueScreen);
const FondsRoute = withBack(FondsScreen);
const PharmacieRoute = withBack(PharmacieScreen);
const RuralRoute = withBack(RuralScreen);
const MicroCabineRoute = withBack(MicroCabineScreen);
const MobiliteRoute = withBack(MobiliteSanteScreen);
const BoxRoute = withBack(BoxAlimentairesScreen);
const FamilleRoute = withBack(CarnetFamilialScreen);
const BibliothequeRoute = withBack(BibliothequeScreen);
const CompagnieRoute = withBack(CompagnieScreen);
const PsychocorporelRoute = withBack(PsychocorporelScreen);
const GuichetRoute = withBack(GuichetHospitalierScreen);
const CoDiagRoute = withBack(CoDiagnosticScreen);
const SasRoute = withBack(SemaineSanteScreen);
const CategorieRoute = withBack(CategorieAdherentScreen);
const VoyageRoute = withBack(VoyageLoisirsScreen);
const UrgencesRoute = withBack(UrgencesScreen);
const JeuxRoute = withBack(JeuxScreen);
function SpecialistesRoute() {
  const navigate = useNavigate();
  return <ChoixSpecialisteScreen onBack={() => navigate(-1)} onSelect={(s) => navigate(`/patient/medecins?specialty=${encodeURIComponent(s)}`)} />;
}

function AnnuaireProsRoute() {
  const navigate = useNavigate();
  const params = new URLSearchParams(useLocation().search);
  const initialSpecialty = params.get('specialty') ?? '';
  return <AnnuaireProsScreen
    onBack={() => navigate(-1)}
    onSelectPro={(id) => navigate(`/patient/pro/${id}`)}
    initialSpecialty={initialSpecialty}
  />;
}

function ProPublicProfileRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patientName, setPatientName] = useState<string>('Patient');
  useEffect(() => {
    const pid = ls.get('healthy-page:patientId');
    if (!pid) return;
    api.getPatient(pid).then(({ patient }) => {
      const name = `${patient?.firstName ?? ''} ${patient?.lastName ?? ''}`.trim();
      if (name) setPatientName(name);
    }).catch(() => {});
  }, []);
  return <ProPublicProfileScreen
    proId={id!}
    onBack={() => navigate(-1)}
    patientName={patientName}
  />;
}

function MedecinsRoute() {
  const navigate = useNavigate();
  const params = new URLSearchParams(useLocation().search);
  const initialQuery = params.get('specialty') ?? '';
  return <MedecinsScreen onBack={() => navigate(-1)} onBook={() => navigate('/patient/mesrdv')} initialQuery={initialQuery} />;
}

function MaCarteRoute() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const pid = ls.get('healthy-page:patientId');
    if (!pid) {
      setSubject({ id: 'demo', fullName: 'Patient démo', role: 'Patient', subtitle: 'Compte non synchronisé' });
      return;
    }
    api.getPatient(pid)
      .then(({ patient }) => {
        const fullName = `${patient.firstName ?? ''} ${patient.lastName ?? ''}`.trim() || 'Patient';
        setSubject({
          id: patient.id, fullName, role: 'Patient', photo: patient.photo ?? null,
          subtitle: [patient.city, patient.country].filter(Boolean).join(', '),
          meta: {
            'Date de naissance': patient.dob,
            'Groupe sanguin': patient.blood,
            'Téléphone': patient.phone,
            'Assurance': patient.insurer
          }
        });
      })
      .catch((e) => setError(e?.message ?? 'Erreur chargement'));
  }, []);
  if (error) return <div className="p-6 text-red-700">{error}</div>;
  if (!subject) return <div className="p-6 text-gray-500">Chargement de votre carte…</div>;
  return <MaCarteScreen subject={subject} onBack={() => navigate(-1)} />;
}

// ---------- Pro shell ----------
const PRO_TAB_BY_PATH: Record<string, ProTab> = {
  home: 'home', agenda: 'agenda', patients: 'patients', messages: 'messages', profil: 'profil'
};

function ProShell() {
  const role = ls.get('healthy-page:role');
  const proId = ls.get('healthy-page:proId');
  const location = useLocation();
  const navigate = useNavigate();

  if (!role) return <Navigate to="/" replace />;
  if (role !== 'pro') return <Navigate to={roleHome(role as Role)} replace />;
  if (!proId && !location.pathname.startsWith('/pro/login')) {
    return <Navigate to="/pro/login" replace />;
  }

  if (location.pathname.startsWith('/pro/login') || location.pathname.startsWith('/pro/patient/')) {
    return <Outlet />;
  }

  const seg = location.pathname.split('/')[2] || 'home';
  const tab = PRO_TAB_BY_PATH[seg] ?? 'home';

  return (
    <ProLayout active={tab} onChange={(t) => navigate(`/pro/${t === 'home' ? 'home' : t}`)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </ProLayout>
  );
}

function resetRoleAndGoHome(navigate: ReturnType<typeof useNavigate>) {
  ls.del('healthy-page:role');
  ls.del('healthy-page:proId');
  ls.del('healthy-page:proOwnerId');
  ls.del('healthy-page:patientId');
  ls.del('healthy-page:onboarded');
  ls.del('healthy-page:demo-patient');
  ls.del('healthy-page:demo-pro');
  logoutAccount();
  ls.del('healthy-page:demo-patientId');
  ls.del('healthy-page:demo-proId');
  navigate('/', { replace: true });
}

function ProLoginRoute() {
  const navigate = useNavigate();
  return (
    <div className="h-full overflow-y-auto bg-gradient-to-b from-slate-50 via-blue-50/30 to-indigo-50/30">
      <LoginProScreen
        onBack={() => resetRoleAndGoHome(navigate)}
        onComplete={(id) => { ls.set('healthy-page:proId', id); ls.set('healthy-page:proOwnerId', id); window.location.href = '/pro/home'; }}
      />
    </div>
  );
}
function ProHomeRoute() {
  const proId = ls.get('healthy-page:proId') as string;
  const navigate = useNavigate();
  return <DashboardProScreen
    proId={proId}
    onLogout={() => resetRoleAndGoHome(navigate)}
    onOpenPatient={(id) => navigate(`/pro/patient/${id}`)}
  />;
}
function ProAgendaRoute() {
  const proId = ls.get('healthy-page:proId') as string;
  return <AgendaProScreen proId={proId} />;
}
function ProPatientsRoute() {
  const navigate = useNavigate();
  const proId = ls.get('healthy-page:proId') as string;
  return <PatientsProScreen proId={proId} onOpenPatient={(id) => navigate(`/pro/patient/${id}`)} />;
}
function ProMessagesRoute() {
  const proId = ls.get('healthy-page:proId') as string;
  return <MessagerieProScreen proId={proId} />;
}
function ProProfilRoute() {
  const proId = ls.get('healthy-page:proId') as string;
  const navigate = useNavigate();
  return <ProfilProScreen proId={proId} onLogout={() => resetRoleAndGoHome(navigate)} />;
}
function ProDossierRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <div className="h-full overflow-y-auto">
      <DossierPatientScreen patientId={id!} onBack={() => navigate(-1)} />
    </div>
  );
}

function AuthRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const from = params.get('from') ?? undefined;
  const method = (params.get('method') as any) ?? undefined;
  return (
    <UniversalAuthScreen
      from={from}
      initialMethod={method}
      onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }}
      onSuccess={async (acc) => {
        await completeAuthSession(acc);
        if (!ls.get('healthy-page:role')) {
          ls.set('healthy-page:role', 'patient');
          ls.set('healthy-page:onboarded', 'true');
        }
        window.location.href = '/patient/home';
      }}
    />
  );
}

function AboutRoute() {
  const navigate = useNavigate();
  return (
    <div className="h-screen overflow-y-auto">
      <AboutScreen onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }} />
    </div>
  );
}

function SpecialitesRoute() {
  const navigate = useNavigate();
  return (
    <div className="h-screen overflow-y-auto">
      <SpecialitesScreen onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }} />
    </div>
  );
}

function KitGrossesseRoute() {
  const navigate = useNavigate();
  return (
    <div className="h-screen overflow-y-auto">
      <KitGrossesseScreen
        onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }}
        onStart={() => navigate('/')}
      />
    </div>
  );
}

function CarnetSantePresentationRoute() {
  const navigate = useNavigate();
  return (
    <div className="h-screen overflow-y-auto">
      <CarnetSantePresentationScreen
        onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }}
        onStart={() => navigate('/')}
      />
    </div>
  );
}

function PodcastSanteRoute() {
  const navigate = useNavigate();
  return (
    <div className="h-screen overflow-y-auto">
      <PodcastSanteScreen
        onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }}
        onStart={() => navigate('/')}
      />
    </div>
  );
}

function ScarificationRoute() {
  const navigate = useNavigate();
  return (
    <div className="h-screen overflow-y-auto">
      <ScarificationScreen
        onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }}
        onStart={() => navigate('/')}
      />
    </div>
  );
}

// ---------- Admin ----------
function AdminLoginRoute() {
  const navigate = useNavigate();
  return (
    <AdminLoginScreen
      onLogin={() => { window.location.href = '/admin'; }}
      onBack={() => navigate('/')}
    />
  );
}

function AdminRoute() {
  const role = ls.get('healthy-page:role');
  const navigate = useNavigate();
  if (!role || role !== 'admin') {
    return <AdminLoginScreen
      onLogin={() => { window.location.href = '/admin'; }}
      onBack={() => navigate('/')}
    />;
  }
  return (
    <div className="h-full overflow-y-auto">
      <AdminBackoffice onLogout={() => resetRoleAndGoHome(navigate)} />
    </div>
  );
}

// ---------- Router ----------
export const router = createBrowserRouter([
  { path: '/', index: true, Component: RootIndex },
  { path: '/landing', element: <LandingScreen onStart={() => { window.location.href = '/auth?from=Landing'; }} /> },
  { path: '/auth', Component: AuthRoute },
  { path: '/r/:token', Component: function RdvActionRoute() {
      const { token } = useParams();
      const navigate = useNavigate();
      return <RdvActionScreen token={token!} onDone={() => navigate('/')} />;
    } },
  { path: '/a-propos', element: <AboutRoute /> },
  { path: '/specialites', element: <SpecialitesRoute /> },
  { path: '/kit-grossesse', element: <KitGrossesseRoute /> },
  { path: '/scarification-tradition', element: <ScarificationRoute /> },
  { path: '/carnet-sante', element: <CarnetSantePresentationRoute /> },
  { path: '/podcast-sante', element: <PodcastSanteRoute /> },
  { path: '/voyage-loisirs/about', element: <VoyagePublicScreen /> },
  {
    path: '/voyage-loisirs',
    Component: VoyageShell,
    children: [
      { index: true, element: <Navigate to="/voyage-loisirs/explorer" replace /> },
      { path: 'explorer', Component: VoyageExplorerScreen },
      { path: 'carte', Component: VoyageCarteScreen },
      { path: 'favoris', Component: VoyageFavorisScreen },
      { path: 'avantages', Component: VoyageAvantagesScreen },
      { path: 'profil', Component: VoyageProfilScreen },
      { path: 'lieu/:id', Component: VoyageLieuDetailScreen },
      { path: 'recherche', Component: VoyageRechercheScreen },
      { path: 'collection/:id', Component: VoyageCollectionScreen },
      { path: 'inspirations', Component: VoyageInspirationsScreen },
      { path: 'experiences', Component: VoyageExperiencesScreen },
      { path: 'guides', Component: VoyageGuidesScreen },
      { path: 'guide/:country', Component: VoyageGuideDetailScreen },
      { path: 'evenements', Component: VoyageEvenementsScreen },
      { path: 'communaute', Component: VoyageCommunauteScreen },
      { path: 'conciergerie', Component: VoyageConciergerieScreen },
      { path: 'reservation/:id', Component: VoyageReservationScreen },
      { path: 'mes-voyages', Component: VoyageMesVoyagesScreen },
      { path: 'avis/:id', Component: VoyageAvisScreen },
      { path: 'messages', Component: VoyageMessagesScreen },
      { path: 'messages/:lieuId', Component: VoyageMessagesScreen },
    ],
  },
  { path: '/sejour/:sejourId', Component: function SejourRoute() {
      const { sejourId } = useParams();
      return <SejourDetailScreen sejourId={sejourId} />;
    }
  },
  { path: '/urgences-publiques', element: <UrgencesPublicScreen /> },
  { path: '/assistance-juridique/about', element: <AssistanceJuridiquePublicScreen /> },
  {
    path: '/assistance-juridique',
    Component: LegalShell,
    children: [
      { index: true, element: <Navigate to="/assistance-juridique/accueil" replace /> },
      { path: 'accueil', Component: LegalAccueilScreen },
      { path: 'domaines', Component: LegalDomainesScreen },
      { path: 'dossiers', Component: LegalDossiersScreen },
      { path: 'profil', Component: LegalProfilScreen },
      { path: 'domaine/:id', Component: LegalDomainDetailScreen },
      { path: 'centre/:id', Component: LegalCentreDetailScreen },
    ],
  },
  { path: '/jeux-bien-etre/about', element: <JeuxPublicScreen /> },
  {
    path: '/jeux-bien-etre',
    Component: HappyShell,
    children: [
      { index: true, element: <Navigate to="/jeux-bien-etre/accueil" replace /> },
      { path: 'accueil', Component: HappyAccueilScreen },
      { path: 'catalogue', Component: HappyCatalogueScreen },
      { path: 'recompenses', Component: HappyRecompensesScreen },
      { path: 'profil', Component: HappyProfilScreen },
      { path: 'jeu/:id', Component: HappyGameDetailScreen },
    ],
  },
  {
    path: '/patient',
    Component: PatientShell,
    children: [
      { index: true, element: <Navigate to="/patient/home" replace /> },
      { path: 'home', Component: HomeRoute },
      { path: 'profile', Component: ProfileRoute },
      { path: 'favorites', Component: FavoritesRoute },
      { path: 'rdv', Component: RdvRoute },
      { path: 'examens', Component: ExamensRoute },
      { path: 'medicaments', Component: MedicamentsRoute },
      { path: 'bienetre', Component: BienEtreRoute },
      { path: 'ressentis', Component: RessentisRoute },
      { path: 'mesrdv', Component: MesRdvRoute },
      { path: 'paiements', Component: MesPaiementsRoute },
      { path: 'notifications', Component: NotificationsRoute },
      { path: 'alertes', Component: AlertesRoute },
      { path: 'chat', Component: ChatRoute },
      { path: 'teleconsultation', Component: TeleconsultationRoute },
      { path: 'carnet', Component: CarnetRoute },
      { path: 'coffre', Component: CoffreFortRoute },
      { path: 'vaccins', Component: RappelsVaccinRoute },
      { path: 'profil-sante', Component: ProfilSanteRoute },
      { path: 'profil-sante/:section', Component: ProfilSanteSectionRoute },
      { path: 'parametres', Component: ParametresRoute },
      { path: 'edit-profile', Component: EditProfileRoute },
      { path: 'conseils', Component: ConseilsRoute },
      { path: 'historique', Component: HistoriqueRoute },
      { path: 'nutrition', Component: NutritionRoute },
      { path: 'sommeil', Component: SommeilRoute },
      { path: 'activite', Component: ActiviteRoute },
      { path: 'stress', Component: StressRoute },
      { path: 'respiration', Component: RespirationRoute },
      { path: 'yoga', Component: YogaRoute },
      { path: 'posologie', Component: PosologieRoute },
      { path: 'traitements', Component: TraitementsRoute },
      { path: 'renouvellement', Component: RenouvellementRoute },
      { path: 'assistance', Component: AssistanceRoute },
      { path: 'assurances', Component: AssurancesRoute },
      { path: 'parrainage', Component: ParrainageRoute },
      { path: 'specialistes', Component: SpecialistesRoute },
      { path: 'medecins', Component: MedecinsRoute },
      { path: 'annuaire', Component: AnnuaireProsRoute },
      { path: 'pro/:id', Component: ProPublicProfileRoute },
      { path: 'macarte', Component: MaCarteRoute },
      { path: 'center/:id', Component: CenterRoute },
      { path: 'center/:id/rate', Component: RateCenterRoute },
      { path: 'carte', Component: CentersMapRoute },
      { path: 'pharmacopee', Component: PharmacopeeRoute },
      { path: 'triage', Component: TriageRoute },
      { path: 'cars', Component: CarsHelfyRoute },
      { path: 'hotel', Component: HotelRoute },
      { path: 'pedo', Component: PedoRoute },
      { path: 'diaspora', Component: DiasporaRoute },
      { path: 'entreprise', Component: EntrepriseRoute },
      { path: 'femmes', Component: FemmesRoute },
      { path: 'laboratoire', Component: LaboratoireRoute },
      { path: 'metaphysique', Component: MetaphysiqueRoute },
      { path: 'fonds', Component: FondsRoute },
      { path: 'pharmacie', Component: PharmacieRoute },
      { path: 'rural', Component: RuralRoute },
      { path: 'microcabine', Component: MicroCabineRoute },
      { path: 'mobilite', Component: MobiliteRoute },
      { path: 'box', Component: BoxRoute },
      { path: 'famille', Component: FamilleRoute },
      { path: 'bibliotheque', Component: BibliothequeRoute },
      { path: 'compagnie', Component: CompagnieRoute },
      { path: 'psychocorporel', Component: PsychocorporelRoute },
      { path: 'guichet', Component: GuichetRoute },
      { path: 'codiag', Component: CoDiagRoute },
      { path: 'sas', Component: SasRoute },
      { path: 'categorie', Component: CategorieRoute },
      { path: 'voyage', Component: VoyageRoute },
      { path: 'urgences', Component: UrgencesRoute },
      { path: 'jeux', Component: JeuxRoute }
    ]
  },
  { path: '/patient/onboarding', element: <Navigate to="/patient/home" replace /> },
  {
    path: '/pro',
    Component: ProShell,
    children: [
      { index: true, element: <Navigate to="/pro/home" replace /> },
      { path: 'login', Component: ProLoginRoute },
      { path: 'home', Component: ProHomeRoute },
      { path: 'agenda', Component: ProAgendaRoute },
      { path: 'patients', Component: ProPatientsRoute },
      { path: 'messages', Component: ProMessagesRoute },
      { path: 'profil', Component: ProProfilRoute },
      { path: 'patient/:id', Component: ProDossierRoute }
    ]
  },
  {
    path: '/podcast',
    Component: PodcastShell,
    children: [
      { index: true, Component: PodcastHomeScreen },
      { path: 'pour-vous', Component: PodcastForYouScreen },
      { path: 'decouvrir', Component: PodcastDiscoverScreen },
      { path: 'recherche', Component: PodcastSearchScreen },
      { path: 'bibliotheque', Component: PodcastLibraryScreen },
      { path: 'profil', Component: PodcastProfileScreen },
    ],
  },
  {
    path: '/live',
    Component: LiveShell,
    children: [
      { index: true, Component: LiveHomeScreen },
      { path: 'radio', Component: LiveRadioScreen },
      { path: 'tv', Component: LiveTVScreen },
      { path: 'grille', Component: LiveScheduleScreen },
      { path: 'favoris', Component: LiveFavoritesScreen },
    ],
  },
  { path: '/fitness/*', lazy: async () => ({ Component: (await import('./fitness/FitnessApp')).default, HydrateFallback: () => null }) },
  { path: '/admin/login', Component: AdminLoginRoute },
  { path: '/admin', Component: AdminRoute },
  { path: '*', element: <Navigate to="/" replace /> }
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
