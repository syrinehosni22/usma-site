// Catalogue des spécialités médicales proposées par USMA.
// Photos : Pexels (licence libre, usage commercial autorisé) — client/public/images/specialites/
// Pour remplacer une photo par celle d'une clinique partenaire, gardez le même nom de fichier
// (<slug>.webp pour la grande, <slug>-sm.webp pour la vignette).

export const CATEGORIES = ['Chirurgie', 'Médecine', 'Esthétique', 'Biologie & imagerie']

export const SPECIALTY_CATALOG = [
  // ---------------- Chirurgie ----------------
  {
    slug: 'chirurgie-infantile',
    name: 'Chirurgie infantile',
    category: 'Chirurgie',
    icon: 'Baby',
    tagline: 'Des soins chirurgicaux adaptés aux enfants, dans un cadre rassurant.',
    description:
      "La chirurgie pédiatrique prend en charge les nourrissons, les enfants et les adolescents, avec des équipes et un matériel spécifiquement adaptés à leur âge. Nous vous orientons vers des chirurgiens pédiatres expérimentés et des services où les parents peuvent rester auprès de leur enfant tout au long de l'hospitalisation.",
    procedures: [
      'Hernies inguinales et ombilicales',
      'Ectopie testiculaire',
      'Malformations congénitales',
      'Chirurgie viscérale pédiatrique',
      'Orthopédie pédiatrique'
    ]
  },
  {
    slug: 'chirurgie-maxillo-faciale',
    name: 'Chirurgie maxillo-faciale',
    category: 'Chirurgie',
    icon: 'Smile',
    tagline: 'Fonction et harmonie du visage, de la mâchoire et des dents.',
    description:
      "Le chirurgien maxillo-facial intervient sur les os de la face, les mâchoires et l'articulation temporo-mandibulaire. Ces interventions améliorent à la fois la fonction (mastication, respiration, élocution) et l'équilibre esthétique du visage, en coordination avec l'orthodontiste lorsque c'est nécessaire.",
    procedures: [
      'Chirurgie orthognathique (correction des mâchoires)',
      'Génioplastie',
      'Greffes osseuses pré-implantaires',
      "Traitement de l'articulation temporo-mandibulaire",
      'Traumatologie faciale'
    ]
  },
  {
    slug: 'chirurgie-orale',
    name: 'Chirurgie orale',
    aliases: ['Chirurgie orale & implantologie'],
    category: 'Chirurgie',
    icon: 'SmilePlus',
    tagline: "Implants, extractions et chirurgie de la cavité buccale.",
    description:
      "La chirurgie orale regroupe les interventions sur les dents, les gencives et les os de la mâchoire. Nos cliniques dentaires partenaires disposent d'équipements d'imagerie 3D (cone beam) pour planifier précisément chaque geste, notamment la pose d'implants.",
    procedures: [
      'Implants dentaires',
      'Extraction des dents de sagesse',
      'Sinus lift et greffes osseuses',
      'Chirurgie parodontale',
      'Kystes et lésions de la cavité buccale'
    ]
  },
  {
    slug: 'orthopedie',
    name: 'Chirurgie orthopédique',
    aliases: ['Chirurgie orthopédique & traumatologique', 'Orthopédie'],
    category: 'Chirurgie',
    icon: 'Bone',
    tagline: 'Retrouver mobilité et autonomie : prothèses, arthroscopie, rachis.',
    description:
      "L'orthopédie traite les affections des os, des articulations, des ligaments et de la colonne vertébrale. Les chirurgiens avec lesquels nous travaillons pratiquent les techniques actuelles, dont la chirurgie mini-invasive, et un programme de rééducation est organisé dès les premiers jours suivant l'intervention.",
    procedures: [
      'Prothèse totale de hanche',
      'Prothèse totale de genou',
      'Arthroscopie du genou et de l’épaule',
      'Ligamentoplastie (LCA)',
      'Chirurgie du rachis',
      'Chirurgie de la main et du pied'
    ]
  },
  {
    slug: 'chirurgie-cardiovasculaire',
    name: 'Chirurgie cardiovasculaire',
    aliases: ['Chirurgie thoracique & cardiovasculaire'],
    category: 'Chirurgie',
    icon: 'HeartPulse',
    tagline: 'Chirurgie du cœur et des gros vaisseaux par des équipes spécialisées.',
    description:
      "La chirurgie cardiaque et thoracique fait appel à des équipes pluridisciplinaires : chirurgiens, anesthésistes-réanimateurs et cardiologues. Les centres partenaires disposent de blocs opératoires dédiés et d'unités de soins intensifs pour assurer une surveillance étroite après l'intervention.",
    procedures: [
      'Pontage aorto-coronarien',
      'Remplacement et réparation valvulaire',
      'Chirurgie des cardiopathies congénitales',
      "Chirurgie de l'aorte thoracique",
      'Chirurgie thoracique et pulmonaire'
    ]
  },
  {
    slug: 'chirurgie-vasculaire',
    name: 'Chirurgie vasculaire',
    category: 'Chirurgie',
    icon: 'Droplet',
    tagline: 'Artères et veines : techniques ouvertes et endovasculaires.',
    description:
      "Le chirurgien vasculaire traite les maladies des artères et des veines, en dehors du cœur. De nombreuses interventions se font aujourd'hui par voie endovasculaire, moins invasive, ce qui permet souvent une hospitalisation plus courte.",
    procedures: [
      'Traitement des varices (laser, radiofréquence)',
      'Chirurgie des carotides',
      "Anévrisme de l'aorte abdominale",
      'Angioplastie et pose de stent',
      'Fistules artério-veineuses pour dialyse'
    ]
  },
  {
    slug: 'chirurgie-digestive',
    name: 'Chirurgie viscérale & digestive',
    aliases: ['Chirurgie viscérale & digestive', 'Chirurgie digestive'],
    category: 'Chirurgie',
    icon: 'Activity',
    tagline: 'Chirurgie de l’abdomen, très souvent par cœlioscopie.',
    description:
      "La chirurgie viscérale concerne les organes de l'abdomen : estomac, intestins, foie, vésicule biliaire, pancréas, paroi abdominale. La cœlioscopie, pratiquée par petites incisions, est privilégiée chaque fois que possible pour limiter la douleur et accélérer la récupération.",
    procedures: [
      'Chirurgie bariatrique (sleeve, bypass)',
      'Cholécystectomie (vésicule biliaire)',
      'Cure de hernie et d’éventration',
      'Chirurgie colorectale',
      'Chirurgie du reflux gastro-œsophagien'
    ]
  },
  {
    slug: 'gynecologie-obstetrique',
    name: 'Gynécologie-obstétrique',
    category: 'Chirurgie',
    icon: 'Venus',
    tagline: 'Santé de la femme, suivi de grossesse et chirurgie gynécologique.',
    description:
      "Nos gynécologues partenaires accompagnent les femmes à chaque étape : bilans, suivi de grossesse, accouchement et chirurgie gynécologique. Les interventions sont réalisées autant que possible par voie mini-invasive (cœlioscopie, hystéroscopie).",
    procedures: [
      'Suivi de grossesse et accouchement',
      'Fibromes utérins (myomectomie)',
      'Endométriose',
      'Hystérectomie par cœlioscopie',
      'Bilan gynécologique complet'
    ]
  },
  {
    slug: 'neurochirurgie',
    name: 'Neurochirurgie',
    category: 'Chirurgie',
    icon: 'Brain',
    tagline: 'Chirurgie du cerveau, de la moelle épinière et du rachis.',
    description:
      "La neurochirurgie traite les pathologies du système nerveux central et périphérique ainsi que de la colonne vertébrale. Les centres partenaires sont équipés de microscopes opératoires et de systèmes de neuronavigation pour une précision maximale.",
    procedures: [
      'Hernie discale lombaire et cervicale',
      'Canal lombaire étroit',
      'Tumeurs cérébrales',
      'Hydrocéphalie',
      'Chirurgie des nerfs périphériques'
    ]
  },
  {
    slug: 'ophtalmologie',
    name: 'Ophtalmologie',
    category: 'Chirurgie',
    icon: 'Eye',
    tagline: 'Cataracte, chirurgie réfractive et maladies de l’œil.',
    description:
      "Les centres ophtalmologiques avec lesquels nous travaillons réalisent un bilan complet de la vue avant toute intervention. La plupart des actes, comme la chirurgie de la cataracte ou la correction de la myopie au laser, se font en ambulatoire.",
    procedures: [
      'Chirurgie de la cataracte',
      'Chirurgie réfractive (LASIK, PKR)',
      'Traitement du glaucome',
      'Chirurgie de la rétine',
      'Kératocône (cross-linking)'
    ]
  },
  {
    slug: 'orl',
    name: 'Oto-rhino-laryngologie (ORL)',
    aliases: ['ORL'],
    category: 'Chirurgie',
    icon: 'Ear',
    tagline: 'Oreilles, nez, gorge : diagnostic et chirurgie.',
    description:
      "Le médecin ORL prend en charge les troubles de l'audition, des sinus, de la gorge et du cou. Les interventions sont souvent réalisées par voie endoscopique, sans cicatrice visible.",
    procedures: [
      'Chirurgie des sinus (endoscopique)',
      'Septoplastie et rhinoplastie fonctionnelle',
      'Amygdalectomie',
      "Chirurgie de l'oreille (tympanoplastie)",
      'Chirurgie de la thyroïde'
    ]
  },
  {
    slug: 'urologie',
    name: 'Urologie',
    category: 'Chirurgie',
    icon: 'ShieldPlus',
    tagline: 'Voies urinaires et appareil génital masculin.',
    description:
      "L'urologue traite les reins, la vessie, la prostate et l'appareil génital masculin. Les techniques endoscopiques et le laser permettent de traiter de nombreuses pathologies avec une hospitalisation courte.",
    procedures: [
      'Calculs rénaux (laser, lithotritie)',
      'Hypertrophie bénigne de la prostate',
      'Bilan et chirurgie de la prostate',
      'Incontinence urinaire',
      'Andrologie'
    ]
  },
  {
    slug: 'fiv',
    name: 'FIV — Fécondation in vitro',
    aliases: ['FIV', 'Fécondation in vitro'],
    category: 'Chirurgie',
    icon: 'FlaskConical',
    highlight: true,
    tagline: 'Un accompagnement humain et discret dans votre projet de parentalité.',
    description:
      "La Tunisie dispose de centres de procréation médicalement assistée reconnus. Après l'étude de votre dossier par un spécialiste de la fertilité, un protocole personnalisé est proposé. Nous organisons votre séjour en fonction du calendrier du traitement, en toute confidentialité.",
    procedures: [
      'Bilan de fertilité du couple',
      'Fécondation in vitro (FIV)',
      'ICSI (micro-injection)',
      'Insémination artificielle',
      "Congélation d'embryons et d'ovocytes"
    ]
  },

  // ---------------- Médecine ----------------
  {
    slug: 'cardiologie',
    name: 'Cardiologie',
    category: 'Médecine',
    icon: 'Heart',
    tagline: 'Bilans cardiaques complets et cardiologie interventionnelle.',
    description:
      "Le cardiologue évalue le fonctionnement du cœur et des vaisseaux grâce à des examens non invasifs, puis propose un traitement adapté. Certaines interventions, comme la pose de stent, sont réalisées par voie interventionnelle sans ouvrir le thorax.",
    procedures: [
      'Bilan cardiaque (ECG, échographie, épreuve d’effort)',
      'Holter rythmique et tensionnel',
      'Coronarographie et angioplastie',
      'Pose de pacemaker',
      'Suivi de l’hypertension artérielle'
    ]
  },
  {
    slug: 'medecine-interne',
    name: 'Médecine interne',
    category: 'Médecine',
    icon: 'Stethoscope',
    tagline: 'Une vision globale de votre santé et des bilans complets.',
    description:
      "L'interniste est le spécialiste des diagnostics complexes et des maladies touchant plusieurs organes. C'est souvent le bon point de départ pour un check-up complet ou lorsque les symptômes sont difficiles à rattacher à une seule spécialité.",
    procedures: [
      'Check-up médical complet',
      'Bilan de symptômes inexpliqués',
      'Maladies auto-immunes et systémiques',
      'Suivi des maladies chroniques',
      'Second avis médical'
    ]
  },
  {
    slug: 'endocrinologie',
    name: 'Endocrinologie',
    category: 'Médecine',
    icon: 'Dna',
    tagline: 'Diabète, thyroïde, hormones et métabolisme.',
    description:
      "L'endocrinologue traite les troubles hormonaux et métaboliques. Un bilan complet, associant consultation, analyses et imagerie, permet de mettre en place un traitement et un suivi adaptés, qui pourront être poursuivis avec votre médecin à votre retour.",
    procedures: [
      'Diabète de type 1 et 2',
      'Maladies de la thyroïde',
      'Obésité et bilan métabolique',
      'Troubles hormonaux',
      'Ostéoporose'
    ]
  },
  {
    slug: 'pneumologie',
    name: 'Pneumologie',
    category: 'Médecine',
    icon: 'Wind',
    tagline: 'Poumons, respiration et troubles du sommeil.',
    description:
      "Le pneumologue diagnostique et traite les maladies des poumons et des voies respiratoires. Les explorations fonctionnelles respiratoires et l'imagerie thoracique permettent un bilan précis en quelques jours.",
    procedures: [
      'Explorations fonctionnelles respiratoires',
      'Asthme et BPCO',
      'Apnée du sommeil (polygraphie)',
      'Fibroscopie bronchique',
      'Bilan de nodules pulmonaires'
    ]
  },
  {
    slug: 'neurologie',
    name: 'Neurologie',
    category: 'Médecine',
    icon: 'Brain',
    tagline: 'Diagnostic et suivi des maladies du système nerveux.',
    description:
      "Le neurologue prend en charge les maladies du cerveau, de la moelle épinière et des nerfs. Les examens (IRM, EEG, EMG) peuvent être regroupés sur un même séjour pour un diagnostic rapide.",
    procedures: [
      'Migraines et céphalées',
      'Épilepsie',
      'Maladie de Parkinson',
      'Sclérose en plaques',
      'Électroencéphalogramme et électromyogramme'
    ]
  },
  {
    slug: 'rhumatologie',
    name: 'Rhumatologie',
    category: 'Médecine',
    icon: 'Bone',
    tagline: 'Articulations, os et douleurs chroniques.',
    description:
      "Le rhumatologue traite les maladies des articulations, des os et des tendons, qu'elles soient inflammatoires ou liées à l'usure. Il travaille en lien avec les kinésithérapeutes et les chirurgiens orthopédistes lorsque c'est nécessaire.",
    procedures: [
      'Arthrose',
      'Polyarthrite rhumatoïde',
      'Lombalgies et sciatiques',
      'Ostéoporose (densitométrie)',
      'Infiltrations articulaires'
    ]
  },
  {
    slug: 'dermatologie',
    name: 'Dermatologie',
    category: 'Médecine',
    icon: 'Bandage',
    tagline: 'Santé de la peau, des cheveux et des ongles.',
    description:
      "Le dermatologue diagnostique et traite les affections de la peau, du cuir chevelu et des ongles. Les cabinets partenaires disposent de dermatoscopes numériques pour le dépistage et le suivi des grains de beauté.",
    procedures: [
      'Dépistage des grains de beauté',
      'Acné et cicatrices',
      'Psoriasis et eczéma',
      'Chute de cheveux',
      'Chirurgie dermatologique'
    ]
  },
  {
    slug: 'pediatrie',
    name: 'Pédiatrie',
    category: 'Médecine',
    icon: 'Baby',
    tagline: 'Le suivi médical de l’enfant, de la naissance à l’adolescence.',
    description:
      "Le pédiatre suit la croissance et le développement de l'enfant et prend en charge ses maladies. Nous vous orientons vers des pédiatres et des services hospitaliers spécialisés, selon les besoins de votre enfant.",
    procedures: [
      'Bilan de santé de l’enfant',
      'Allergologie pédiatrique',
      'Pneumologie pédiatrique',
      'Troubles de la croissance',
      'Avis spécialisé et second avis'
    ]
  },
  {
    slug: 'geriatrie',
    name: 'Gériatrie',
    category: 'Médecine',
    icon: 'Accessibility',
    tagline: 'Des soins adaptés et bienveillants pour les seniors.',
    description:
      "La gériatrie prend en charge les personnes âgées dans leur globalité : santé physique, mémoire, autonomie et traitements. Nous veillons à un séjour adapté : transferts accompagnés, hébergement accessible et présence d'un proche si vous le souhaitez.",
    procedures: [
      'Évaluation gériatrique globale',
      'Troubles de la mémoire',
      'Prévention des chutes',
      'Révision des traitements',
      'Rééducation et convalescence'
    ]
  },

  // ---------------- Esthétique ----------------
  {
    slug: 'medecine-esthetique',
    name: 'Médecine esthétique',
    category: 'Esthétique',
    icon: 'Syringe',
    tagline: 'Des résultats naturels, sans chirurgie.',
    description:
      "La médecine esthétique utilise des techniques non chirurgicales pour atténuer les signes de l'âge et améliorer la qualité de la peau. Chaque traitement est précédé d'une consultation pour définir avec le médecin un résultat naturel et adapté à votre visage.",
    procedures: [
      'Injections de toxine botulique',
      "Acide hyaluronique (rides, lèvres, volumes)",
      'Peelings médicaux',
      'Mésothérapie et PRP',
      'Lasers esthétiques'
    ]
  },
  {
    slug: 'chirurgie-plastique',
    name: 'Chirurgie plastique & esthétique',
    aliases: ['Chirurgie esthétique / plastique', 'Chirurgie plastique'],
    category: 'Esthétique',
    icon: 'Wand2',
    tagline: 'Chirurgie du visage et de la silhouette par des chirurgiens qualifiés.',
    description:
      "La Tunisie est une destination reconnue pour la chirurgie esthétique. Nous travaillons avec des chirurgiens plasticiens qualifiés qui exercent dans des cliniques agréées. Une consultation préalable, à distance puis sur place, permet de valider le projet et d'en expliquer les bénéfices, les limites et les risques.",
    procedures: [
      'Rhinoplastie',
      'Blépharoplastie (paupières)',
      'Augmentation ou réduction mammaire',
      'Liposuccion',
      'Abdominoplastie',
      'Lifting du visage'
    ]
  },
  {
    slug: 'greffe-cheveux',
    name: 'Greffe de cheveux',
    category: 'Esthétique',
    icon: 'Scissors',
    tagline: 'Techniques FUE et DHI pour un résultat naturel et durable.',
    description:
      "La greffe de cheveux consiste à prélever des follicules dans une zone donneuse pour les réimplanter dans les zones dégarnies. L'intervention se déroule sous anesthésie locale, généralement en une journée, et le résultat définitif apparaît progressivement au fil des mois.",
    procedures: [
      'Greffe FUE',
      'Greffe DHI',
      'Greffe de barbe et de sourcils',
      'Traitement PRP du cuir chevelu',
      'Bilan de la chute de cheveux'
    ]
  },
  {
    slug: 'dentisterie-esthetique',
    name: 'Dentisterie esthétique',
    category: 'Esthétique',
    icon: 'SmilePlus',
    tagline: 'Facettes, blanchiment et réhabilitation du sourire.',
    description:
      "La dentisterie esthétique améliore l'apparence du sourire tout en respectant la santé des dents. Un bilan et une simulation sont réalisés avant tout traitement. Le nombre de rendez-vous nécessaires est précisé dès le devis pour organiser votre séjour.",
    procedures: [
      'Facettes dentaires',
      'Couronnes céramique et zircone',
      'Blanchiment dentaire',
      'Réhabilitation complète du sourire',
      'Alignement par gouttières'
    ]
  },
  {
    slug: 'soins-peau',
    name: 'Soins de la peau',
    category: 'Esthétique',
    icon: 'Leaf',
    tagline: 'Des soins médicaux pour une peau éclatante.',
    description:
      "Réalisés en cabinet médical, ces soins améliorent l'éclat, la texture et l'uniformité de la peau. Ils peuvent compléter un séjour de thalassothérapie ou de convalescence, pour allier soins et bien-être.",
    procedures: [
      'Hydrafacial et nettoyage de peau',
      'Microneedling',
      'Traitement des taches pigmentaires',
      'Épilation laser',
      'Soins anti-âge'
    ]
  },

  // ---------------- Biologie & imagerie ----------------
  {
    slug: 'analyses-biologiques',
    name: 'Analyses biologiques',
    category: 'Biologie & imagerie',
    icon: 'TestTube',
    tagline: 'Des laboratoires modernes et des résultats rapides.',
    description:
      "Les laboratoires partenaires réalisent l'ensemble des analyses de biologie médicale. Les prélèvements peuvent être organisés dès votre arrivée et les résultats sont transmis rapidement au médecin qui vous suit.",
    procedures: [
      'Bilan sanguin complet',
      'Bilans hormonaux',
      'Marqueurs tumoraux',
      'Sérologies et bilans infectieux',
      'Bilan pré-opératoire'
    ]
  },
  {
    slug: 'imagerie-medicale',
    name: 'Imagerie médicale',
    category: 'Biologie & imagerie',
    icon: 'ScanLine',
    tagline: 'IRM, scanner, échographie : un diagnostic précis.',
    description:
      "Les centres d'imagerie partenaires sont équipés d'appareils récents. Les examens sont interprétés par des radiologues, et les images vous sont remises sur support numérique pour votre médecin traitant.",
    procedures: [
      'IRM',
      'Scanner (TDM)',
      'Échographie et Doppler',
      'Mammographie',
      'Radiologie conventionnelle'
    ]
  },
  {
    slug: 'genetique',
    name: 'Génétique médicale',
    category: 'Biologie & imagerie',
    icon: 'Dna',
    tagline: 'Consultation et analyses génétiques.',
    description:
      "La génétique médicale aide à diagnostiquer certaines maladies héréditaires et à évaluer un risque familial. Une consultation avec un médecin généticien précède et accompagne toujours la réalisation des analyses.",
    procedures: [
      'Consultation de génétique',
      'Caryotype',
      'Analyses génétiques ciblées',
      'Conseil génétique familial',
      'Bilan avant une grossesse'
    ]
  },
  {
    slug: 'anatomo-pathologie',
    name: 'Anatomo-pathologie',
    category: 'Biologie & imagerie',
    icon: 'Microscope',
    tagline: "L'analyse des tissus pour un diagnostic fiable.",
    description:
      "L'anatomo-pathologiste examine au microscope les prélèvements de tissus (biopsies, pièces opératoires). Son analyse est essentielle pour confirmer un diagnostic et guider le traitement. Un second avis sur des lames existantes peut également être organisé.",
    procedures: [
      'Analyse de biopsies',
      'Examen des pièces opératoires',
      'Cytologie',
      'Immunohistochimie',
      "Second avis sur lames"
    ]
  }
]

export const specialtyBySlug = (slug) => SPECIALTY_CATALOG.find((s) => s.slug === slug)

// Tous les libellés qui désignent une spécialité (nom + anciens libellés)
export const specialtyLabels = (s) => [s.name, ...(s.aliases || [])]

// Retrouve la spécialité correspondant à un libellé (ex. celui d'un avis ou d'un devis)
export function specialtyFromLabel(label) {
  if (!label) return null
  const l = label.trim().toLowerCase()
  return SPECIALTY_CATALOG.find((s) => specialtyLabels(s).some((x) => x.toLowerCase() === l)) || null
}

export const specialtyImage = (slug, small = false) => `/images/specialites/${slug}${small ? '-sm' : ''}.webp`
