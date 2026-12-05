import type { MedPlant } from './base';
import { pics } from './images';

/* ==========================================================================
   Afrique du Nord · Madagascar & océan Indien — 11 fiches
   ========================================================================== */

export const NORD_MADAGASCAR: MedPlant[] = [
  /* ------------------------------------------------------------ Nigelle */
  {
    slug: 'nigelle',
    name: 'Nigelle',
    latin: 'Nigella sativa',
    authority: 'L.',
    family: 'Ranunculaceae',
    tone: 'indigo',
    regions: ['Afrique du Nord', 'Afrique de l’Est'],
    tagline: 'La « graine de bénédiction », présente dans le tombeau de Toutânkhamon.',
    vernacular: ['Nigelle', 'Cumin noir', 'Habba sawda (arabe)', 'Sanouj', 'Tikur azmud (amharique)'],
    intro:
      'Petite plante annuelle aux fleurs bleu pâle, la nigelle produit des graines noires anguleuses au goût poivré. Cultivée de l’Égypte à l’Éthiopie et dans tout le Maghreb, elle est à la fois une épice du pain et une graine très présente dans les traditions de soin.',
    identity: [
      { label: 'Nom scientifique', value: 'Nigella sativa L.' },
      { label: 'Famille', value: 'Ranunculaceae' },
      { label: 'Port', value: 'Plante annuelle de 20 à 50 cm' },
      { label: 'Parties utilisées', value: 'Graines, huile des graines' },
      { label: 'Culture', value: 'Égypte, Éthiopie, Maghreb, Proche-Orient' },
      { label: 'Saveur', value: 'Poivrée, légèrement amère' },
    ],
    history: [
      'Des graines de nigelle ont été retrouvées dans le tombeau de Toutânkhamon, preuve de leur valeur dans l’Égypte ancienne. Les médecins grecs et arabes l’ont ensuite décrite comme une graine aux multiples usages.',
      'Dans la tradition musulmane, un hadith la présente comme « un remède à tout mal, sauf la mort », ce qui explique sa place dans les foyers du Maghreb, d’Égypte et de la Corne de l’Afrique.',
    ],
    milestones: [
      { when: 'XIVᵉ s. av. J.-C.', text: 'Graines déposées dans le tombeau de Toutânkhamon.' },
      { when: 'Moyen Âge', text: 'Décrite par Avicenne dans le Canon de la médecine.' },
      { when: 'Aujourd’hui', text: 'Objet de nombreux essais cliniques sur le métabolisme.' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en thymoquinone', text: 'L’huile des graines contient de la thymoquinone et des acides gras insaturés (linoléique, oléique).' },
      { level: 'clinique', title: 'Lipides et glycémie : effets modestes', text: 'Des méta-analyses d’essais cliniques suggèrent de légères baisses du cholestérol et de la glycémie ; la qualité des études est variable.' },
      { level: 'labo', title: 'Anti-inflammatoire et antioxydant', text: 'La thymoquinone montre des effets anti-inflammatoires et antioxydants en laboratoire.' },
      { level: 'tradition', title: 'Une graine pour tout', text: 'Elle est traditionnellement utilisée contre la toux, les troubles digestifs et pour fortifier.' },
    ],
    uses: [
      { tag: 'Cuisine', title: 'Pain et fromages', text: 'Elle parsème pains, galettes et fromages au Maghreb et en Égypte.' },
      { tag: 'Tradition', title: 'Mélangée au miel', text: 'Une cuillerée de graines moulues au miel est un remède familial répandu.' },
      { tag: 'Soins', title: 'Huile de massage', text: 'L’huile est appliquée sur la peau et le cuir chevelu.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Galette à la nigelle', parts: 'Graines', text: 'Parsemer une pâte à pain ou une galette de semoule d’une cuillerée de graines avant cuisson ; les griller à sec au préalable renforce leur parfum.', culinary: true },
      { method: 'Cuisine', title: 'Miel à la nigelle', parts: 'Graines moulues', text: 'Mélanger une cuillerée de graines finement moulues à quelques cuillerées de miel ; se déguste à la cuillère ou sur du pain.', culinary: true },
    ],
    research: [
      'La thymoquinone est l’un des composés naturels les plus étudiés du Proche-Orient et d’Afrique du Nord, pour ses effets métaboliques, anti-inflammatoires et antiprolifératifs en laboratoire.',
      'Les essais cliniques, nombreux mais souvent courts et de petite taille, montrent des effets modestes sur la glycémie, les lipides et la pression artérielle.',
    ],
    compounds: ['Thymoquinone', 'Thymohydroquinone', 'Acide linoléique', 'Nigellidine', 'Saponines'],
    culture: [
      { title: 'Semis', text: 'Semée en automne ou au printemps, en sol drainé et ensoleillé.' },
      { title: 'Récolte', text: 'Les capsules sont coupées avant ouverture complète puis battues.' },
    ],
    precautions: [
      'Aux doses culinaires, elle est bien tolérée. Les compléments concentrés peuvent faire baisser la glycémie et la pression artérielle : prudence en cas de traitement.',
      'Évitez les doses médicinales pendant la grossesse.',
      'L’huile appliquée sur la peau peut provoquer des eczémas de contact.',
    ],
    zounmin:
      'La nigelle est documentée par ZOUN-MIN comme exemple de graine à la fois culinaire et traditionnelle, très étudiée par la recherche clinique.',
    ...pics('nigelle'),
  },

  /* ------------------------------------------------------------ Fenugrec */
  {
    slug: 'fenugrec',
    name: 'Fenugrec',
    latin: 'Trigonella foenum-graecum',
    authority: 'L.',
    family: 'Fabaceae',
    tone: 'ocre',
    regions: ['Afrique du Nord', 'Afrique de l’Est'],
    tagline: 'La helba des boissons égyptiennes, citée dès le papyrus Ebers.',
    vernacular: ['Fenugrec', 'Helba (arabe)', 'Abish (amharique)'],
    intro:
      'Légumineuse annuelle, le fenugrec produit de petites graines dures, ocre, au parfum de sirop d’érable et de curry. En Égypte, au Maghreb et en Éthiopie, on le boit en infusion, on le mélange aux pains et aux épices et on le donne traditionnellement aux jeunes mères.',
    identity: [
      { label: 'Nom scientifique', value: 'Trigonella foenum-graecum L.' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Plante annuelle de 30 à 60 cm' },
      { label: 'Parties utilisées', value: 'Graines, feuilles' },
      { label: 'Culture', value: 'Égypte, Maghreb, Éthiopie, Inde' },
      { label: 'Parfum', value: 'Sirop d’érable (sotolon)' },
    ],
    history: [
      'Le papyrus Ebers, vers 1550 av. J.-C., mentionne déjà le fenugrec. En Égypte, la helba chaude reste une boisson populaire, servie dans les cafés du Caire.',
      'En Éthiopie, l’abish entre dans des préparations culinaires et dans le soin des accouchées ; au Maghreb, il est associé à l’appétit et à la prise de poids.',
    ],
    milestones: [
      { when: 'v. 1550 av. J.-C.', text: 'Mentionné dans le papyrus Ebers.' },
      { when: 'Moyen Âge', text: 'Cultivé dans les jardins carolingiens d’Europe.' },
      { when: 'Aujourd’hui', text: 'Monographie européenne pour la perte d’appétit (usage traditionnel).' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en fibres mucilagineuses', text: 'Les graines contiennent des galactomannanes, des saponines (diosgénine) et de la 4-hydroxyisoleucine.' },
      { level: 'clinique', title: 'Glycémie : effet modeste', text: 'Des méta-analyses suggèrent une légère baisse de la glycémie, liée en partie aux fibres ; les études sont hétérogènes.' },
      { level: 'clinique', title: 'Allaitement : données limitées', text: 'Quelques petits essais évoquent une hausse de la production de lait ; les preuves restent faibles.' },
      { level: 'officiel', title: 'Monographie européenne', text: 'L’Agence européenne du médicament reconnaît un usage traditionnel des graines contre la perte d’appétit et, en usage externe, pour les inflammations cutanées légères.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'Helba chaude', text: 'Graines bouillies, servies sucrées, parfois au lait.' },
      { tag: 'Cuisine', title: 'Épice et pain', text: 'Il entre dans les mélanges d’épices éthiopiens et dans certains pains.' },
      { tag: 'Tradition', title: 'Appétit et allaitement', text: 'Il est traditionnellement donné pour ouvrir l’appétit et aux jeunes mères.' },
    ],
    preparations: [
      { method: 'Décoction', title: 'Helba à l’égyptienne', parts: 'Graines', text: 'Faire bouillir une cuillerée de graines rincées dans une tasse d’eau pendant cinq minutes, laisser infuser, filtrer et sucrer au miel.', culinary: true },
      { method: 'Cuisine', title: 'Graines germées', parts: 'Graines', text: 'Faire tremper les graines une nuit, puis les rincer deux fois par jour : les jeunes pousses, légèrement amères, garnissent les salades.', culinary: true },
    ],
    research: [
      'Les galactomannanes ralentissent l’absorption des sucres ; la 4-hydroxyisoleucine est étudiée pour son effet sur la sécrétion d’insuline.',
      'Les recherches cliniques portent sur le diabète de type 2, les lipides et l’allaitement, avec des résultats encore modestes.',
    ],
    compounds: ['Galactomannanes', 'Diosgénine', '4-hydroxyisoleucine', 'Trigonelline', 'Sotolon'],
    culture: [
      { title: 'Semis', text: 'Culture rapide de trois à quatre mois, en sol drainé.' },
      { title: 'Fertilité', text: 'Comme toutes les légumineuses, il enrichit le sol en azote.' },
    ],
    precautions: [
      'Déconseillé pendant la grossesse aux doses supérieures à l’alimentation courante (effets sur l’utérus).',
      'Risque d’allergie croisée chez les personnes allergiques à l’arachide ou au pois chiche.',
      'Il peut renforcer l’effet des antidiabétiques et des anticoagulants : demandez conseil.',
      'Chez le nourrisson, il peut donner aux urines une odeur de sirop d’érable, à signaler au médecin.',
    ],
    zounmin:
      'Légumineuse alimentaire et traditionnelle, le fenugrec illustre pour ZOUN-MIN la continuité entre alimentation et soin dans les cultures d’Afrique du Nord et de l’Est.',
    ...pics('fenugrec'),
  },

  /* ------------------------------------------------------------ Arganier */
  {
    slug: 'arganier',
    name: 'Arganier',
    latin: 'Argania spinosa',
    authority: '(L.) Skeels',
    family: 'Sapotaceae',
    tone: 'karite',
    regions: ['Afrique du Nord'],
    tagline: 'L’arbre endémique du sud-ouest marocain, dont l’huile est le fruit du travail des coopératives féminines.',
    vernacular: ['Arganier', 'Argan (amazigh)'],
    intro:
      'Arbre épineux d’une grande longévité, l’arganier ne pousse naturellement que dans le sud-ouest du Maroc. Son huile, extraite à la main des amandes, est à la fois une huile alimentaire et un soin réputé. Les arganeraies sont reconnues réserve de biosphère par l’UNESCO.',
    identity: [
      { label: 'Nom scientifique', value: 'Argania spinosa (L.) Skeels (syn. Sideroxylon spinosum L.)' },
      { label: 'Famille', value: 'Sapotaceae' },
      { label: 'Port', value: 'Arbre épineux de 8 à 10 m, très longévif' },
      { label: 'Parties utilisées', value: 'Amandes (huile), feuilles et pulpe (fourrage)' },
      { label: 'Répartition', value: 'Sud-ouest du Maroc (Souss, Haha)' },
      { label: 'Patrimoine', value: 'Réserve de biosphère UNESCO (1998)' },
    ],
    history: [
      'Les populations amazighes du Souss utilisent l’huile d’argan depuis des siècles pour cuisiner, soigner la peau et les cheveux. L’extraction, longue et manuelle, est un savoir-faire féminin transmis de génération en génération.',
      'Depuis les années 1990, des coopératives de femmes structurent la filière ; en 2014, l’UNESCO inscrit les pratiques et savoir-faire liés à l’arganier au patrimoine culturel immatériel.',
    ],
    milestones: [
      { when: '1998', text: 'L’arganeraie devient réserve de biosphère de l’UNESCO.' },
      { when: '2014', text: 'Les savoir-faire liés à l’arganier sont inscrits au patrimoine immatériel.' },
      { when: '2021', text: 'L’ONU proclame le 10 mai Journée internationale de l’arganier.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une huile riche', text: 'Acides oléique et linoléique, tocophérols (surtout gamma) et stérols rares comme le schottenol.' },
      { level: 'clinique', title: 'Peau et lipides : petits essais', text: 'De petits essais suggèrent une amélioration de l’élasticité de la peau et du profil lipidique ; les données restent limitées.' },
      { level: 'officiel', title: 'Patrimoine reconnu', text: 'Réserve de biosphère et patrimoine culturel immatériel de l’UNESCO, indication géographique protégée au Maroc.' },
      { level: 'ecologie', title: 'Rempart contre le désert', text: 'Ses racines profondes fixent les sols et limitent l’érosion aux portes du Sahara.' },
    ],
    uses: [
      { tag: 'Cuisine', title: 'Huile torréfiée', text: 'Au goût de noisette, elle assaisonne salades, couscous et amlou.' },
      { tag: 'Soins', title: 'Huile cosmétique', text: 'Non torréfiée, elle nourrit la peau, les ongles et les cheveux.' },
      { tag: 'Économie', title: 'Coopératives féminines', text: 'La filière fait vivre des milliers de femmes rurales.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Amlou', parts: 'Huile d’argan torréfiée', text: 'Mixer des amandes grillées avec de l’huile d’argan alimentaire et du miel jusqu’à obtenir une pâte onctueuse, servie au petit-déjeuner avec du pain.', culinary: true },
      { method: 'Transformation', title: 'L’extraction traditionnelle', parts: 'Amandes', text: 'Les noix sont concassées à la pierre, les amandes torréfiées (pour l’huile alimentaire), moulues à la meule puis malaxées à la main avec un peu d’eau tiède jusqu’à séparation de l’huile.' },
    ],
    research: [
      'La composition originale de l’huile d’argan (stérols, tocophérols, polyphénols) suscite des travaux sur la santé cardiovasculaire et la peau.',
      'Les études écologiques montrent une régression des arganeraies sous l’effet du surpâturage et de la sécheresse.',
    ],
    compounds: ['Acide oléique', 'Acide linoléique', 'γ-tocophérol', 'Schottenol', 'Spinastérol'],
    culture: [
      { title: 'Régénération', text: 'La régénération naturelle est faible ; des programmes de plantation sont menés au Maroc.' },
      { title: 'Récolte', text: 'Les fruits sont ramassés au sol en été ; la cueillette sur l’arbre est déconseillée.' },
    ],
    precautions: [
      'Les allergies sont rares mais possibles, notamment chez les personnes allergiques aux fruits à coque.',
      'Distinguez l’huile alimentaire (torréfiée) de l’huile cosmétique, non destinée à la consommation.',
    ],
    zounmin:
      'L’arganier est pour ZOUN-MIN un modèle de valorisation d’une ressource endémique par des coopératives féminines, avec reconnaissance patrimoniale.',
    ...pics('arganier'),
  },

  /* ------------------------------------------------------------ Henné */
  {
    slug: 'henne',
    name: 'Henné',
    latin: 'Lawsonia inermis',
    authority: 'L.',
    family: 'Lythraceae',
    tone: 'terre',
    regions: ['Afrique du Nord', 'Afrique de l’Ouest', 'Afrique de l’Est'],
    tagline: 'L’arbuste des nuits de noces, dont les feuilles teintent mains et cheveux depuis l’Égypte ancienne.',
    vernacular: ['Henné', 'Hinna (arabe)', 'Fudën (wolof)', 'Lalle (haoussa)'],
    intro:
      'Arbuste aux petites fleurs blanches parfumées, le henné est cultivé du Maroc au Soudan et dans tout le Sahel. Ses feuilles séchées et réduites en poudre libèrent un pigment orangé, la lawsone, qui colore la peau, les ongles et les cheveux.',
    identity: [
      { label: 'Nom scientifique', value: 'Lawsonia inermis L.' },
      { label: 'Famille', value: 'Lythraceae' },
      { label: 'Port', value: 'Arbuste de 2 à 6 m' },
      { label: 'Parties utilisées', value: 'Feuilles (poudre), fleurs' },
      { label: 'Culture', value: 'Afrique du Nord, Sahel, Corne de l’Afrique' },
      { label: 'Pigment', value: 'Lawsone' },
    ],
    history: [
      'Des momies égyptiennes présentent des ongles et des cheveux teints au henné. Depuis, la plante accompagne les grandes étapes de la vie, du Maghreb au Sahel.',
      'La « nuit du henné », la veille du mariage, réunit les femmes autour de la mariée dont les mains et les pieds sont ornés de motifs. Au Sénégal ou au Niger, les dessins de henné accompagnent aussi les fêtes religieuses.',
    ],
    milestones: [
      { when: 'Égypte ancienne', text: 'Ongles et cheveux de momies teints au henné.' },
      { when: 'Tradition', text: 'Nuit du henné au Maghreb, motifs de fête au Sahel.' },
      { when: 'Aujourd’hui', text: 'La lawsone est évaluée et encadrée comme colorant capillaire en Europe.' },
    ],
    benefits: [
      { level: 'composition', title: 'La lawsone', text: 'Les feuilles contiennent la lawsone, une naphtoquinone qui se fixe sur la kératine.' },
      { level: 'labo', title: 'Activités antifongiques', text: 'Des extraits montrent des activités antifongiques et antibactériennes in vitro.' },
      { level: 'tradition', title: 'Rafraîchir la peau', text: 'Appliqué sur la plante des pieds, il est traditionnellement réputé rafraîchir et soigner les crevasses.' },
      { level: 'officiel', title: 'Colorant encadré', text: 'Les comités scientifiques européens ont évalué la lawsone pour son usage dans les colorations capillaires.' },
    ],
    uses: [
      { tag: 'Culture', title: 'Parures de fête', text: 'Motifs sur les mains et les pieds pour les mariages et les fêtes.' },
      { tag: 'Soins', title: 'Coloration capillaire', text: 'Teinture naturelle aux reflets cuivrés.' },
      { tag: 'Parfum', title: 'Fleurs odorantes', text: 'Les fleurs servent à parfumer huiles et vêtements.' },
    ],
    preparations: [
      { method: 'Usage externe', title: 'Pâte de henné', parts: 'Poudre de feuilles', text: 'Mélanger la poudre avec de l’eau tiède, du jus de citron ou un thé noir pour former une pâte ; la laisser reposer quelques heures avant de l’appliquer, puis la laisser poser plusieurs heures.' },
    ],
    research: [
      'La lawsone se lie aux protéines de la peau et des cheveux, ce qui explique la tenue de la coloration.',
      'Les recherches portent sur ses activités antimicrobiennes et sur la sécurité des produits, notamment le « henné noir » frelaté.',
    ],
    compounds: ['Lawsone', 'Flavonoïdes', 'Coumarines', 'Tanins'],
    culture: [
      { title: 'Culture', text: 'Bouturage ou semis ; plante de climat chaud et sec, supporte l’irrigation.' },
      { title: 'Récolte', text: 'Les feuilles sont coupées plusieurs fois par an, séchées puis réduites en poudre.' },
    ],
    precautions: [
      'Fuyez le « henné noir » : il contient souvent de la paraphénylènediamine (PPD), responsable d’allergies graves et de cicatrices.',
      'N’appliquez pas de henné aux nourrissons et aux personnes atteintes de déficit en G6PD : risque d’hémolyse.',
      'Le henné ne s’avale pas.',
    ],
    zounmin:
      'Le henné est documenté par ZOUN-MIN pour sa place dans les rituels de la vie, et pour sensibiliser aux dangers des produits frelatés.',
    ...pics('henne'),
  },

  /* ------------------------------------------------------------ Armoise blanche */
  {
    slug: 'armoise-blanche',
    name: 'Armoise blanche',
    latin: 'Artemisia herba-alba',
    authority: 'Asso',
    family: 'Asteraceae',
    tone: 'lichen',
    regions: ['Afrique du Nord'],
    tagline: 'Le chih des steppes du Maghreb, ajouté au thé pour son parfum puissant.',
    vernacular: ['Armoise blanche', 'Chih (arabe)', 'Armoise herbe-blanche'],
    intro:
      'Petit buisson argenté des steppes et des hauts plateaux, l’armoise blanche couvre de vastes étendues de l’Algérie au Maroc et en Tunisie. Son parfum camphré embaume les marchés ; une feuille dans le thé à la menthe suffit à le reconnaître.',
    identity: [
      { label: 'Nom scientifique', value: 'Artemisia herba-alba Asso' },
      { label: 'Famille', value: 'Asteraceae' },
      { label: 'Port', value: 'Sous-arbrisseau de 30 à 50 cm, feuillage gris' },
      { label: 'Parties utilisées', value: 'Parties aériennes' },
      { label: 'Répartition', value: 'Steppes du Maghreb, Proche-Orient' },
      { label: 'Parfum', value: 'Camphré, très aromatique' },
    ],
    history: [
      'Les pasteurs des steppes connaissent depuis toujours le chih, qui nourrit les troupeaux en hiver et parfume le lait des brebis. Les familles l’emploient en infusion pour la digestion.',
      'Il est aussi brûlé pour parfumer la maison, une pratique encore vivante au Maghreb.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Infusion digestive et fourrage des steppes.' },
      { when: 'Aujourd’hui', text: 'Étudiée pour ses effets sur la glycémie et menacée par le surpâturage.' },
    ],
    benefits: [
      { level: 'composition', title: 'Une huile essentielle variable', text: 'Selon les populations, elle contient thuyones, camphre, 1,8-cinéole ou davanone.' },
      { level: 'labo', title: 'Glycémie chez l’animal', text: 'Des extraits réduisent la glycémie chez l’animal ; aucune conclusion n’est possible chez l’être humain.' },
      { level: 'tradition', title: 'Digestion', text: 'L’infusion est traditionnellement prise contre les douleurs digestives et les ballonnements.' },
      { level: 'ecologie', title: 'Plante des steppes', text: 'Elle fixe les sols et nourrit le bétail en saison froide.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'Dans le thé', text: 'Un brin est ajouté au thé à la menthe en hiver.' },
      { tag: 'Pastoralisme', title: 'Fourrage d’hiver', text: 'Elle nourrit moutons et chèvres dans les steppes.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Thé au chih', parts: 'Un petit brin séché', text: 'Ajouter un petit brin au thé vert à la menthe pendant l’infusion ; son parfum puissant impose de rester très léger.', culinary: true },
    ],
    research: [
      'L’huile essentielle présente plusieurs chimiotypes ; ceux riches en thuyones posent des questions de toxicité.',
      'Les études sur la glycémie et les parasites restent au stade animal et in vitro.',
    ],
    compounds: ['α- et β-thuyone', 'Camphre', '1,8-cinéole', 'Davanone', 'Lactones sesquiterpéniques'],
    culture: [
      { title: 'Ressource', text: 'Essentiellement sauvage ; la cueillette doit épargner les souches.' },
      { title: 'Menace', text: 'Le surpâturage et l’arrachage réduisent les steppes à armoise.' },
    ],
    precautions: [
      'Les thuyones sont neurotoxiques à forte dose : usage occasionnel et très léger uniquement.',
      'À proscrire pendant la grossesse, l’allaitement, chez l’enfant et en cas d’épilepsie.',
      'L’huile essentielle ne doit jamais être ingérée.',
    ],
    zounmin:
      'L’armoise blanche est documentée par ZOUN-MIN comme exemple de plante traditionnelle dont l’usage exige une information précise sur les doses.',
    ...pics('armoise-blanche'),
  },

  /* ------------------------------------------------------------ Séné */
  {
    slug: 'sene',
    name: 'Séné',
    latin: 'Senna alexandrina',
    authority: 'Mill.',
    family: 'Fabaceae',
    tone: 'moringa',
    regions: ['Afrique du Nord', 'Afrique de l’Est'],
    tagline: 'Le séné d’Alexandrie, laxatif reconnu depuis les médecins arabes du Moyen Âge.',
    vernacular: ['Séné', 'Séné d’Alexandrie', 'Sana makki (arabe)'],
    intro:
      'Petit arbuste des régions arides de la vallée du Nil et du Soudan, le séné produit des folioles et des gousses riches en sennosides. Il compte parmi les rares plantes traditionnelles africaines dont l’efficacité laxative est solidement établie et encadrée par les autorités de santé.',
    identity: [
      { label: 'Nom scientifique', value: 'Senna alexandrina Mill.' },
      { label: 'Famille', value: 'Fabaceae' },
      { label: 'Port', value: 'Arbuste de 0,5 à 2 m' },
      { label: 'Parties utilisées', value: 'Folioles, gousses' },
      { label: 'Répartition', value: 'Soudan, Égypte, Arabie ; cultivé en Inde' },
      { label: 'Principes', value: 'Sennosides (anthraquinones)' },
    ],
    history: [
      'Les médecins arabes du IXᵉ siècle décrivent déjà le séné, exporté depuis le port d’Alexandrie, d’où son nom. Il est ensuite adopté par toute la pharmacie européenne.',
      'Au Soudan, la récolte du séné sauvage reste une activité saisonnière ; la plante est aussi cultivée en Inde pour l’industrie pharmaceutique.',
    ],
    milestones: [
      { when: 'IXᵉ siècle', text: 'Décrit par les médecins arabes.' },
      { when: 'XXᵉ siècle', text: 'Isolement des sennosides.' },
      { when: 'Aujourd’hui', text: 'Monographies de l’OMS et de l’Agence européenne du médicament.' },
    ],
    benefits: [
      { level: 'composition', title: 'Des sennosides', text: 'Folioles et gousses contiennent des sennosides A et B, transformés en principes actifs par les bactéries du côlon.' },
      { level: 'clinique', title: 'Constipation occasionnelle', text: 'Son efficacité contre la constipation occasionnelle est démontrée par des essais cliniques.' },
      { level: 'officiel', title: 'Usage bien établi', text: 'L’Agence européenne du médicament reconnaît un usage médical bien établi pour le traitement de courte durée de la constipation occasionnelle.' },
    ],
    uses: [
      { tag: 'Pharmacie', title: 'Laxatif de courte durée', text: 'Présent dans de nombreux médicaments et tisanes laxatives.' },
      { tag: 'Économie', title: 'Cueillette au Soudan', text: 'La récolte saisonnière procure un revenu aux populations des zones arides.' },
    ],
    preparations: [
      { method: 'Infusion', title: 'Infusion de folioles (documentaire)', parts: 'Folioles ou gousses', text: 'En pharmacie, le séné est délivré sous des formes dosées ; respecter la notice ou l’avis du pharmacien, sans dépasser une à deux semaines d’utilisation.' },
    ],
    research: [
      'Les sennosides stimulent la motricité du côlon et la sécrétion d’eau dans l’intestin ; l’effet apparaît en huit à douze heures.',
      'L’usage prolongé peut entraîner une perte de potassium et une dépendance aux laxatifs.',
    ],
    compounds: ['Sennoside A', 'Sennoside B', 'Rhéine', 'Aloe-émodine', 'Mucilages'],
    culture: [
      { title: 'Milieu', text: 'Zones arides, sols sableux ; peu exigeant en eau.' },
      { title: 'Récolte', text: 'Folioles et gousses récoltées à maturité puis séchées à l’ombre.' },
    ],
    precautions: [
      'Usage de courte durée uniquement (une à deux semaines au maximum) sans avis médical.',
      'Contre-indiqué en cas d’occlusion intestinale, de maladie inflammatoire de l’intestin, de douleurs abdominales inexpliquées, chez l’enfant de moins de 12 ans, pendant la grossesse et l’allaitement.',
      'Interactions avec la digoxine, les diurétiques et les corticoïdes (perte de potassium).',
    ],
    zounmin:
      'Le séné est présenté par ZOUN-MIN comme exemple de plante traditionnelle devenue médicament, avec un encadrement strict des doses et de la durée.',
    ...pics('sene'),
  },

  /* ------------------------------------------------------------ Jujubier épine-du-Christ */
  {
    slug: 'jujubier',
    name: 'Jujubier épine-du-Christ',
    latin: 'Ziziphus spina-christi',
    authority: '(L.) Desf.',
    family: 'Rhamnaceae',
    tone: 'sauge',
    regions: ['Afrique du Nord', 'Afrique de l’Est', 'Afrique de l’Ouest'],
    tagline: 'Le sidr des oasis, dont les feuilles lavent les cheveux et dont le miel est réputé.',
    vernacular: ['Jujubier épine-du-Christ', 'Sidr (arabe)', 'Nabq (fruit)', 'Kurna (haoussa)'],
    intro:
      'Arbre épineux des oasis, du Sahel et de la vallée du Nil, le jujubier épine-du-Christ porte de petits fruits jaunes à la saveur de pomme. Ses feuilles réduites en poudre servent de shampoing et de savon, et ses fleurs donnent le célèbre miel de sidr.',
    identity: [
      { label: 'Nom scientifique', value: 'Ziziphus spina-christi (L.) Desf.' },
      { label: 'Famille', value: 'Rhamnaceae' },
      { label: 'Port', value: 'Arbre épineux de 5 à 15 m' },
      { label: 'Parties utilisées', value: 'Feuilles, fruits, fleurs (miel)' },
      { label: 'Répartition', value: 'Sahel, vallée du Nil, Corne de l’Afrique, Proche-Orient' },
      { label: 'Fruit', value: 'Petite drupe jaune à brune, le nabq' },
    ],
    history: [
      'Des fruits de jujubier ont été retrouvés dans des tombes de l’Égypte ancienne. L’arbre, très résistant, ombrage les oasis et les cimetières.',
      'Dans la tradition musulmane, les feuilles de sidr sont utilisées pour la toilette rituelle, y compris celle des défunts. Au Soudan et au Yémen, son miel est l’un des plus recherchés.',
    ],
    milestones: [
      { when: 'Égypte ancienne', text: 'Fruits déposés dans les tombes.' },
      { when: 'Tradition', text: 'Feuilles de sidr pour la toilette et les rites funéraires.' },
      { when: 'Aujourd’hui', text: 'Miel de sidr et poudre de feuilles exportés.' },
    ],
    benefits: [
      { level: 'composition', title: 'Saponines des feuilles', text: 'Les feuilles contiennent des saponines (christinines), responsables de leur pouvoir lavant.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Des extraits de feuilles montrent des activités antibactériennes et antifongiques in vitro.' },
      { level: 'tradition', title: 'Cheveux et peau', text: 'La poudre de feuilles est traditionnellement utilisée pour laver et fortifier les cheveux.' },
      { level: 'ecologie', title: 'Arbre mellifère', text: 'Ses fleurs nourrissent les abeilles en saison sèche.' },
    ],
    uses: [
      { tag: 'Soins', title: 'Shampoing de sidr', text: 'La poudre délayée dans l’eau forme une pâte lavante.' },
      { tag: 'Alimentation', title: 'Fruits nabq', text: 'Mangés frais ou séchés, au goût de pomme.' },
      { tag: 'Apiculture', title: 'Miel de sidr', text: 'Un miel ambré très apprécié au Soudan et au Yémen.' },
    ],
    preparations: [
      { method: 'Usage externe', title: 'Pâte de sidr', parts: 'Poudre de feuilles', text: 'Délayer la poudre dans de l’eau tiède jusqu’à obtenir une pâte, l’appliquer sur les cheveux mouillés, laisser poser quelques minutes puis rincer.' },
    ],
    research: [
      'Les saponines et flavonoïdes des feuilles sont étudiés pour leurs effets antimicrobiens et sur la glycémie, chez l’animal.',
      'Aucun essai clinique de qualité n’a évalué ses usages médicinaux.',
    ],
    compounds: ['Christinines', 'Flavonoïdes', 'Alcaloïdes cyclopeptidiques', 'Tanins'],
    culture: [
      { title: 'Plantation', text: 'Très résistant à la sécheresse et à la salinité ; semis ou drageons.' },
      { title: 'Récolte', text: 'Feuilles cueillies et séchées à l’ombre avant d’être moulues.' },
    ],
    precautions: [
      'La poudre de feuilles s’emploie en usage externe ; évitez le contact avec les yeux.',
      'Les extraits concentrés sont à éviter pendant la grossesse.',
    ],
    zounmin:
      'Arbre des terres sèches aux usages multiples, le jujubier épine-du-Christ illustre pour ZOUN-MIN le lien entre soins, rites et apiculture.',
    ...pics('jujubier'),
  },

  /* ------------------------------------------------------------ Palmier doum */
  {
    slug: 'palmier-doum',
    name: 'Palmier doum',
    latin: 'Hyphaene thebaica',
    authority: '(L.) Mart.',
    family: 'Arecaceae',
    tone: 'argile',
    regions: ['Afrique du Nord', 'Afrique de l’Ouest', 'Afrique de l’Est'],
    tagline: 'Le palmier qui se ramifie, dont les fruits au goût de pain d’épices garnissaient la tombe de Toutânkhamon.',
    vernacular: ['Palmier doum', 'Doum (arabe)', 'Goruba (haoussa)', 'Palmier de Thèbes'],
    intro:
      'Rare palmier dont le tronc se divise en plusieurs branches, le palmier doum borde le Nil, les oueds sahariens et les mares du Sahel. Ses fruits brun-orangé ont une pulpe fibreuse au goût de pain d’épices ; ses feuilles fournissent nattes, paniers et cordes.',
    identity: [
      { label: 'Nom scientifique', value: 'Hyphaene thebaica (L.) Mart.' },
      { label: 'Famille', value: 'Arecaceae' },
      { label: 'Port', value: 'Palmier ramifié de 10 à 17 m' },
      { label: 'Parties utilisées', value: 'Fruits, feuilles, amande' },
      { label: 'Répartition', value: 'Vallée du Nil, Sahel, Afrique de l’Est' },
      { label: 'Saveur', value: 'Pulpe sucrée au goût de pain d’épices' },
    ],
    history: [
      'Des fruits de palmier doum ont été retrouvés dans la tombe de Toutânkhamon et dans de nombreuses sépultures égyptiennes. Les Égyptiens le considéraient comme un arbre sacré.',
      'Au Niger, au Nigeria ou au Tchad, ses fruits, appelés goruba, se vendent sur les marchés, et le tressage des feuilles fait vivre de nombreux artisans.',
    ],
    milestones: [
      { when: 'Égypte ancienne', text: 'Fruits déposés dans la tombe de Toutânkhamon.' },
      { when: 'Tradition', text: 'Tressage des feuilles et fruits de soudure au Sahel.' },
      { when: 'Aujourd’hui', text: 'Boisson de doum vendue dans les rues d’Égypte.' },
    ],
    benefits: [
      { level: 'composition', title: 'Riche en fibres', text: 'La pulpe contient des fibres, des sucres, du potassium et des polyphénols.' },
      { level: 'labo', title: 'Pistes cardiovasculaires', text: 'Des extraits de fruits ont abaissé la pression artérielle et la glycémie chez l’animal.' },
      { level: 'tradition', title: 'Digestion et tension', text: 'La boisson de doum est traditionnellement consommée pour la digestion et la tension.' },
      { level: 'ecologie', title: 'Palmier des milieux secs', text: 'Il stabilise les berges et les dunes et fournit ombre et ressources.' },
    ],
    uses: [
      { tag: 'Boisson', title: 'Jus de doum', text: 'Fruits concassés macérés dans l’eau, servis frais en Égypte.' },
      { tag: 'Artisanat', title: 'Tressage', text: 'Feuilles tressées en nattes, paniers, éventails et cordes.' },
      { tag: 'Alimentation', title: 'Goruba', text: 'La pulpe sèche se ronge ou se moud en farine.' },
    ],
    preparations: [
      { method: 'Macération', title: 'Boisson de doum', parts: 'Fruits secs concassés', text: 'Concasser les fruits, les faire tremper une nuit dans l’eau, filtrer et sucrer légèrement ; servir très frais.', culinary: true },
    ],
    research: [
      'Les études portent sur la composition nutritionnelle des fruits et sur leurs effets antioxydants et cardiovasculaires chez l’animal.',
      'L’amande durcie, appelée « ivoire végétal », a longtemps servi à fabriquer des boutons.',
    ],
    compounds: ['Fibres', 'Polyphénols', 'Flavonoïdes', 'Potassium'],
    culture: [
      { title: 'Plantation', text: 'Semis lent ; se plaît près des nappes peu profondes.' },
      { title: 'Récolte', text: 'Fruits cueillis secs et conservés plusieurs mois.' },
    ],
    precautions: [
      'Aliment généralement bien toléré ; la pulpe très fibreuse peut gêner la digestion en grande quantité.',
      'En cas d’hypertension ou de diabète, la boisson ne remplace pas le traitement prescrit.',
    ],
    zounmin:
      'Le palmier doum illustre pour ZOUN-MIN l’alliance entre alimentation, artisanat et adaptation aux milieux secs.',
    ...pics('palmier-doum'),
  },

  /* ------------------------------------------------------------ Pervenche de Madagascar */
  {
    slug: 'pervenche-de-madagascar',
    name: 'Pervenche de Madagascar',
    latin: 'Catharanthus roseus',
    authority: '(L.) G.Don',
    family: 'Apocynaceae',
    tone: 'bissap',
    regions: ['Madagascar & océan Indien'],
    tagline: 'Une fleur de Madagascar à l’origine de médicaments anticancéreux essentiels — mais toxique.',
    vernacular: ['Pervenche de Madagascar', 'Pervenche tropicale', 'Vonenina (malgache)'],
    intro:
      'Petite plante aux fleurs roses ou blanches, la pervenche de Madagascar est endémique de la Grande Île, aujourd’hui cultivée dans le monde entier. Son étude a conduit à la découverte de la vinblastine et de la vincristine, deux médicaments contre certains cancers. La plante elle-même est toxique.',
    identity: [
      { label: 'Nom scientifique', value: 'Catharanthus roseus (L.) G.Don' },
      { label: 'Famille', value: 'Apocynaceae' },
      { label: 'Port', value: 'Sous-arbrisseau de 30 à 80 cm' },
      { label: 'Parties utilisées', value: 'Feuilles et racines (industrie pharmaceutique)' },
      { label: 'Origine', value: 'Endémique de Madagascar' },
      { label: 'Toxicité', value: 'Élevée' },
    ],
    history: [
      'À Madagascar, la plante était employée traditionnellement, notamment contre le diabète. Dans les années 1950, des chercheurs canadiens l’étudient pour cet usage et découvrent que ses extraits font chuter les globules blancs.',
      'Cette observation conduit à l’isolement de la vinblastine puis de la vincristine, qui transforment le traitement de la leucémie de l’enfant et de la maladie de Hodgkin. L’histoire est aussi devenue un exemple des débats sur le partage des bénéfices avec les pays d’origine.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Usages traditionnels à Madagascar et dans l’océan Indien.' },
      { when: '1958', text: 'Isolement de la vinblastine au Canada.' },
      { when: 'Aujourd’hui', text: 'Vinblastine et vincristine figurent sur la liste des médicaments essentiels de l’OMS.' },
    ],
    benefits: [
      { level: 'composition', title: 'Plus de 130 alcaloïdes', text: 'La plante renferme des alcaloïdes indoliques, dont la vinblastine, la vincristine et la vindoline.' },
      { level: 'officiel', title: 'Médicaments essentiels', text: 'Vinblastine et vincristine, produites à partir de la plante, sont inscrites sur la liste des médicaments essentiels de l’OMS.' },
      { level: 'clinique', title: 'Chimiothérapies', text: 'Ces molécules, utilisées en milieu hospitalier, ont fait leurs preuves contre certaines leucémies et lymphomes.' },
      { level: 'tradition', title: 'Usages anciens', text: 'Les pharmacopées malgaches l’employaient notamment contre le diabète ; cet usage n’est pas recommandé en raison de sa toxicité.' },
    ],
    uses: [
      { tag: 'Médecine', title: 'Matière première', text: 'Cultivée pour l’extraction industrielle des alcaloïdes anticancéreux.' },
      { tag: 'Ornement', title: 'Fleur des jardins', text: 'Très résistante, elle fleurit toute l’année dans les jardins tropicaux.' },
    ],
    preparations: [
      { method: 'Avertissement', title: 'Aucune préparation domestique', parts: '—', text: 'En raison de sa toxicité, aucune préparation de pervenche de Madagascar ne doit être réalisée à domicile. Ses molécules ne s’utilisent que sous forme de médicaments, en milieu hospitalier.' },
    ],
    research: [
      'La vinblastine et la vincristine bloquent la division cellulaire en se fixant à la tubuline ; des dérivés semi-synthétiques (vinorelbine, vindésine) ont été développés.',
      'La plante est devenue un modèle pour l’étude de la biosynthèse des alcaloïdes végétaux.',
    ],
    compounds: ['Vinblastine', 'Vincristine', 'Vindoline', 'Catharanthine', 'Ajmalicine'],
    culture: [
      { title: 'Culture', text: 'Pousse facilement au soleil, en sol drainé ; se ressème seule.' },
      { title: 'Manipulation', text: 'Porter des gants lors de la taille et tenir hors de portée des enfants et des animaux.' },
    ],
    precautions: [
      'Plante toxique : ne jamais la consommer, ni en infusion ni en décoction.',
      'Ses molécules sont des médicaments de chimiothérapie, réservés à un usage hospitalier sous surveillance.',
    ],
    zounmin:
      'La pervenche de Madagascar illustre pour ZOUN-MIN l’apport des savoirs traditionnels à la médecine mondiale, et l’enjeu du partage équitable des bénéfices.',
    ...pics('pervenche-de-madagascar'),
  },

  /* ------------------------------------------------------------ Centella */
  {
    slug: 'centella',
    name: 'Centella',
    latin: 'Centella asiatica',
    authority: '(L.) Urb.',
    family: 'Apiaceae',
    tone: 'menthe',
    regions: ['Madagascar & océan Indien', 'Afrique australe', 'Afrique de l’Est'],
    tagline: 'Le talapetraka malgache, dont les molécules cicatrisantes portent le nom de Madagascar.',
    vernacular: ['Centella', 'Talapetraka (malgache)', 'Hydrocotyle', 'Gotu kola'],
    intro:
      'Petite plante rampante des zones humides, la centella pousse dans toute la zone tropicale, et abondamment à Madagascar. La Grande Île est l’un des premiers fournisseurs mondiaux de ses feuilles, dont sont extraits l’asiaticoside et le madécassoside, des molécules utilisées dans les crèmes cicatrisantes.',
    identity: [
      { label: 'Nom scientifique', value: 'Centella asiatica (L.) Urb.' },
      { label: 'Famille', value: 'Apiaceae' },
      { label: 'Port', value: 'Plante herbacée rampante, feuilles en éventail' },
      { label: 'Parties utilisées', value: 'Parties aériennes' },
      { label: 'Répartition', value: 'Zone tropicale, dont Madagascar et l’Afrique australe' },
      { label: 'Milieu', value: 'Rizières, berges, prairies humides' },
    ],
    history: [
      'À Madagascar, le talapetraka est employé de longue date pour soigner les plaies et les affections de la peau. Dans les années 1940, des chercheurs français en isolent l’asiaticoside, base de crèmes cicatrisantes.',
      'Le madécassoside, qui doit son nom à Madagascar (Madécasse), entre aujourd’hui dans de nombreux produits dermatologiques et cosmétiques.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Feuilles appliquées sur les plaies à Madagascar.' },
      { when: 'Années 1940', text: 'Isolement de l’asiaticoside à partir de plantes malgaches.' },
      { when: 'Aujourd’hui', text: 'Monographie européenne pour le soin des petites plaies.' },
    ],
    benefits: [
      { level: 'composition', title: 'Triterpènes cicatrisants', text: 'Asiaticoside, madécassoside, acide asiatique et acide madécassique.' },
      { level: 'clinique', title: 'Circulation veineuse', text: 'Des essais cliniques sur un extrait titré suggèrent une amélioration des symptômes de l’insuffisance veineuse.' },
      { level: 'officiel', title: 'Petites plaies', text: 'L’Agence européenne du médicament reconnaît un usage traditionnel en application locale pour favoriser la cicatrisation des petites plaies.' },
      { level: 'tradition', title: 'Peau et plaies', text: 'Les feuilles fraîches sont traditionnellement appliquées sur les plaies et consommées en salade.' },
    ],
    uses: [
      { tag: 'Soins', title: 'Crèmes cicatrisantes', text: 'Ses extraits entrent dans de nombreuses crèmes réparatrices.' },
      { tag: 'Alimentation', title: 'Brède', text: 'À Madagascar, ses feuilles se cuisinent parfois en brède.' },
      { tag: 'Économie', title: 'Filière malgache', text: 'La cueillette et la culture alimentent l’industrie cosmétique.' },
    ],
    preparations: [
      { method: 'Cuisine', title: 'Salade de feuilles', parts: 'Feuilles fraîches', text: 'Laver soigneusement les jeunes feuilles, les émincer et les mélanger à une salade de tomates et d’oignons, assaisonnée de citron.', culinary: true },
    ],
    research: [
      'Les triterpènes de la centella stimulent la synthèse du collagène et la réparation des tissus en laboratoire.',
      'Des recherches portent aussi sur les fonctions cognitives, avec des résultats encore insuffisants.',
    ],
    compounds: ['Asiaticoside', 'Madécassoside', 'Acide asiatique', 'Acide madécassique'],
    culture: [
      { title: 'Milieu', text: 'Sols humides, mi-ombre ; se multiplie par stolons.' },
      { title: 'Qualité', text: 'Récolter loin des eaux polluées, la plante accumulant les métaux lourds.' },
    ],
    precautions: [
      'Des cas d’atteinte du foie ont été rapportés avec des préparations orales : évitez l’usage prolongé sans avis médical.',
      'Possibles eczémas de contact en usage externe.',
      'Évitez l’usage médicinal pendant la grossesse et l’allaitement.',
    ],
    zounmin:
      'La centella illustre pour ZOUN-MIN la valorisation d’une plante commune des zones humides, du savoir traditionnel malgache à la dermatologie.',
    ...pics('centella'),
  },

  /* ------------------------------------------------------------ Harongana */
  {
    slug: 'harongana',
    name: 'Harongana',
    latin: 'Harungana madagascariensis',
    authority: 'Lam. ex Poir.',
    family: 'Hypericaceae',
    tone: 'kola',
    regions: ['Madagascar & océan Indien', 'Afrique centrale', 'Afrique de l’Est', 'Afrique de l’Ouest'],
    tagline: 'L’« arbre à sang » au latex orangé, reconnu en Europe pour les troubles digestifs.',
    vernacular: ['Harongana (malgache)', 'Arbre à sang', 'Harungana'],
    intro:
      'Arbre pionnier des lisières et des jachères, l’harongana se reconnaît à ses grandes inflorescences crème et à la sève orangée qui suinte de son écorce entaillée. À Madagascar comme sur le continent, son écorce et ses feuilles sont employées contre les troubles digestifs.',
    identity: [
      { label: 'Nom scientifique', value: 'Harungana madagascariensis Lam. ex Poir.' },
      { label: 'Famille', value: 'Hypericaceae' },
      { label: 'Port', value: 'Arbuste ou arbre de 4 à 15 m' },
      { label: 'Parties utilisées', value: 'Écorce, feuilles' },
      { label: 'Répartition', value: 'Madagascar et Afrique tropicale' },
      { label: 'Sève', value: 'Orangée à rouge' },
    ],
    history: [
      'À Madagascar, l’harongana est l’une des plantes les plus utilisées contre les troubles digestifs. Sa sève orangée lui vaut en Afrique le surnom d’« arbre à sang ».',
      'Au XXᵉ siècle, des extraits d’écorce et de feuilles ont été commercialisés en Europe ; la commission allemande d’évaluation des plantes médicinales a reconnu leur usage pour les troubles digestifs.',
    ],
    milestones: [
      { when: 'Tradition', text: 'Remède digestif à Madagascar et en Afrique tropicale.' },
      { when: 'XXᵉ siècle', text: 'Monographie de la Commission E allemande.' },
    ],
    benefits: [
      { level: 'composition', title: 'Anthranoïdes', text: 'Écorce et feuilles contiennent des anthranoïdes (harunganine, madagascine) et des flavonoïdes.' },
      { level: 'officiel', title: 'Troubles digestifs', text: 'La Commission E allemande a évalué favorablement l’écorce et les feuilles pour certains troubles digestifs.' },
      { level: 'labo', title: 'Activités antimicrobiennes', text: 'Des extraits montrent des activités antibactériennes et antiplasmodiales in vitro.' },
      { level: 'ecologie', title: 'Arbre pionnier', text: 'Il recolonise rapidement les terrains défrichés.' },
    ],
    uses: [
      { tag: 'Pharmacopée', title: 'Écorce et feuilles', text: 'Utilisées en décoction contre les troubles digestifs.' },
      { tag: 'Paysage', title: 'Jachères', text: 'Arbre familier des lisières et des terrains en friche.' },
    ],
    preparations: [
      { method: 'Décoction', title: 'Décoction (documentaire)', parts: 'Écorce ou feuilles', text: 'Dans la tradition malgache, l’écorce ou les feuilles sont bouillies et la décoction prise en petites quantités. Préparation décrite à titre documentaire.' },
    ],
    research: [
      'Les anthranoïdes de l’harongana, apparentés à ceux du millepertuis, sont étudiés pour leurs effets digestifs et antimicrobiens.',
      'Comme ceux du millepertuis, certains de ces composés peuvent rendre la peau plus sensible au soleil.',
    ],
    compounds: ['Harunganine', 'Madagascine', 'Dérivés de l’hypéricine', 'Flavonoïdes'],
    culture: [
      { title: 'Croissance', text: 'Très rapide ; se resème seul dans les espaces ouverts.' },
    ],
    precautions: [
      'Risque de photosensibilisation : évitez l’exposition au soleil en cas d’usage.',
      'Contre-indiqué en cas de pancréatite aiguë, de maladie grave du foie, de calculs biliaires ou d’obstruction des voies biliaires.',
      'À éviter pendant la grossesse et l’allaitement.',
    ],
    zounmin:
      'L’harongana illustre pour ZOUN-MIN un savoir malgache reconnu par une autorité européenne, avec des précautions précises.',
    ...pics('harongana'),
  },
];
