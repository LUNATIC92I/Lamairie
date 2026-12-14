/**
 * Données initiales du portail.
 * IMPORTANT : tous les contenus marqués `isPlaceholder: true` sont des EXEMPLES destinés à illustrer
 * le fonctionnement du site. Ils sont signalés comme tels sur le site public et doivent être remplacés
 * par les informations officielles depuis l'administration.
 *
 * Exécution : npm run db:seed (idempotent : ne recrée pas ce qui existe déjà)
 */
import { PrismaClient, type Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import sharp from "sharp";
import path from "node:path";

const prisma = new PrismaClient();
const daysAgo = (n: number) => new Date(Date.now() - n * 86400_000);

async function dims(url: string) {
  try {
    const m = await sharp(path.join(process.cwd(), "public", url)).metadata();
    return { width: m.width ?? null, height: m.height ?? null };
  } catch {
    return { width: null, height: null };
  }
}

async function main() {
  // --- Super-administrateur ------------------------------------------------
  const email = (process.env.SEED_ADMIN_EMAIL || "admin@mairie-ndjamena.td").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "ChangezMoi!2026";
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Administrateur du portail", role: "SUPER_ADMIN", passwordHash: await bcrypt.hash(password, 12) },
  });

  // --- Organisation (structure provisoire, à valider) ------------------------
  if ((await prisma.orgUnit.count()) === 0) {
    const exec = await prisma.orgUnit.create({
      data: {
        name: "Maire de la Ville de N'Djamena", type: "EXECUTIF", headTitle: "Maire de la Ville", headName: "Senoussi Hassana", order: 0,
        description: "Le Maire de la Ville, assisté de ses adjoints, met en œuvre les délibérations du conseil municipal et dirige l'administration communale.",
        missions: "Exécution des délibérations du conseil\nDirection de l'administration municipale\nOfficier d'état civil et de police administrative\nReprésentation de la Commune",
      },
    });
    await prisma.orgUnit.create({
      data: {
        name: "Conseil municipal", type: "CONSEIL", headTitle: "Président", headName: "[À compléter]", order: 1,
        description: "Assemblée délibérante de la Commune : elle règle par ses délibérations les affaires de la Ville, vote le budget et contrôle l'exécutif.",
        missions: "Vote du budget et du compte administratif\nAdoption des délibérations\nCréation des commissions\nContrôle de l'action de l'exécutif",
      },
    });
    const level1Raw: Omit<Prisma.OrgUnitCreateManyInput, "parentId">[] = [
      { name: "Cabinet du Maire", type: "CABINET", headTitle: "Directeur de cabinet", order: 1, description: "Assiste le Maire dans ses fonctions politiques, protocolaires et de communication institutionnelle." },
      { name: "Secrétariat général", type: "CABINET", headTitle: "Secrétaire général", order: 2, description: "Coordonne l'ensemble des directions et assure la continuité du service public municipal." },
      { name: "Direction de l'état civil et des affaires administratives", type: "DIRECTION", order: 3, description: "Tenue des registres d'état civil, délivrance des actes, légalisations et autorisations administratives.", missions: "Enregistrement des naissances, mariages et décès\nDélivrance des copies et extraits d'actes\nLégalisation des signatures et copies conformes\nAutorisations administratives" },
      { name: "Direction des services techniques et de la voirie", type: "DIRECTION", order: 4, description: "Entretien et réhabilitation de la voirie communale, éclairage public et ouvrages d'art.", missions: "Entretien des voies communales\nÉclairage public\nSignalisation\nSuivi des chantiers municipaux" },
      { name: "Direction de l'hygiène, de l'assainissement et de l'environnement", type: "DIRECTION", order: 5, description: "Salubrité publique, gestion des déchets, curage des caniveaux et espaces verts.", missions: "Collecte et évacuation des déchets\nCurage des caniveaux et drainage\nContrôle d'hygiène\nEspaces verts et plantations" },
      { name: "Direction de l'urbanisme et des domaines", type: "DIRECTION", order: 6, description: "Instruction des autorisations de construire, lotissements et gestion du domaine public communal.", missions: "Permis de construire\nPlan d'aménagement\nOccupation du domaine public\nContrôle des constructions" },
      { name: "Direction des affaires économiques et des marchés", type: "DIRECTION", order: 7, description: "Organisation et gestion des marchés municipaux, appui aux activités économiques locales.", missions: "Gestion des marchés municipaux\nAttribution des places\nDroits de place\nAppui au commerce de proximité" },
      { name: "Direction des finances et des recettes", type: "DIRECTION", order: 8, description: "Préparation et exécution du budget communal, recouvrement des recettes municipales." },
      { name: "Direction de la communication et des relations citoyennes", type: "DIRECTION", order: 9, description: "Information du public, gestion du portail et traitement des demandes citoyennes." },
      { name: "Mairies d'arrondissement", type: "ARRONDISSEMENT", headTitle: "Maires d'arrondissement", order: 10, description: "Les dix mairies d'arrondissement assurent les services de proximité, notamment l'état civil." },
    ];
    const level1 = level1Raw.map((u) => ({ ...u, parentId: exec.id }));
    await prisma.orgUnit.createMany({ data: level1 });

    const ec = await prisma.orgUnit.findFirstOrThrow({ where: { name: { startsWith: "Direction de l'état civil" } } });
    const tech = await prisma.orgUnit.findFirstOrThrow({ where: { name: { startsWith: "Direction des services techniques" } } });
    const hyg = await prisma.orgUnit.findFirstOrThrow({ where: { name: { startsWith: "Direction de l'hygiène" } } });
    const arr = await prisma.orgUnit.findFirstOrThrow({ where: { type: "ARRONDISSEMENT" } });
    await prisma.orgUnit.createMany({
      data: [
        { name: "Service des naissances", type: "SERVICE", parentId: ec.id, order: 1 },
        { name: "Service des mariages", type: "SERVICE", parentId: ec.id, order: 2 },
        { name: "Service des décès", type: "SERVICE", parentId: ec.id, order: 3 },
        { name: "Bureau des légalisations", type: "SERVICE", parentId: ec.id, order: 4 },
        { name: "Service de la voirie", type: "SERVICE", parentId: tech.id, order: 1 },
        { name: "Service de l'éclairage public", type: "SERVICE", parentId: tech.id, order: 2 },
        { name: "Service de la salubrité", type: "SERVICE", parentId: hyg.id, order: 1 },
        { name: "Service des espaces verts", type: "SERVICE", parentId: hyg.id, order: 2 },
        ...Array.from({ length: 10 }, (_, i) => ({ name: `Mairie du ${i + 1}${i === 0 ? "er" : "e"} arrondissement`, type: "ARRONDISSEMENT" as const, parentId: arr.id, order: i + 1 })),
      ],
    });
  }

  // --- Services municipaux (fiches provisoires) -------------------------------
  const hours = "Lundi – jeudi : 7h30 – 15h30 · Vendredi : 7h30 – 12h00 (à confirmer)";
  const services: Omit<Prisma.ServiceCreateInput, "isPlaceholder">[] = [
    {
      slug: "etat-civil", title: "État civil : informations générales", category: "ETAT_CIVIL", order: 0,
      summary: "Où et comment effectuer vos démarches d'état civil : déclarations, copies d'actes, rectifications.",
      description: "## Le service de l'état civil\n\nL'état civil constate officiellement les événements de la vie des personnes : naissance, mariage, décès. Les actes sont établis et conservés par les officiers d'état civil des mairies d'arrondissement.\n\n**Où s'adresser ?** À la mairie de l'arrondissement où l'événement a eu lieu ou a été enregistré.",
      conditions: "Être la personne concernée, un parent direct ou un mandataire dûment autorisé\nConnaître l'arrondissement d'enregistrement de l'acte",
      documents: "Pièce d'identité du demandeur\nRéférences de l'acte (numéro, date, arrondissement) si disponibles",
      procedure: "Identifier la mairie d'arrondissement compétente\nSe présenter au guichet de l'état civil avec les pièces requises\nRetirer le document à la date indiquée par l'agent",
      fees: "Selon la nature de l'acte — à confirmer", delay: "Variable selon la démarche", hours, office: "Mairie d'arrondissement", keywords: "etat civil acte registre extrait copie",
    },
    {
      slug: "actes-de-naissance", title: "Actes de naissance", category: "ETAT_CIVIL", order: 1,
      summary: "Déclarer une naissance et obtenir une copie intégrale ou un extrait d'acte de naissance.",
      description: "## Déclaration de naissance\n\nToute naissance survenue sur le territoire de la Commune doit être déclarée à l'officier d'état civil de l'arrondissement dans le délai légal.\n\n## Copie ou extrait d'acte\n\nLa copie intégrale ou l'extrait d'acte de naissance est délivré par la mairie d'arrondissement qui détient l'acte.\n\n> Les délais légaux de déclaration et les éventuels frais doivent être confirmés auprès du service.",
      conditions: "Déclaration par le père, la mère ou toute personne ayant assisté à la naissance\nRespect du délai légal de déclaration (à confirmer auprès du service)",
      documents: "Certificat d'accouchement délivré par la structure de santé\nPièces d'identité des parents\nActe de mariage des parents, le cas échéant",
      procedure: "Se présenter à la mairie de l'arrondissement de naissance\nRemettre les pièces justificatives à l'officier d'état civil\nVérifier les informations portées sur l'acte avant signature\nRetirer l'acte de naissance",
      fees: "À confirmer auprès du service", delay: "Délivrance indicative : quelques jours", hours, office: "Service des naissances — mairie d'arrondissement", keywords: "naissance bebe enfant declaration extrait copie integrale",
    },
    {
      slug: "actes-de-mariage", title: "Actes de mariage", category: "ETAT_CIVIL", order: 2,
      summary: "Constituer un dossier de mariage civil, publier les bans et obtenir l'acte de mariage.",
      description: "## Le mariage civil\n\nLe mariage est célébré par l'officier d'état civil, après dépôt d'un dossier complet et publication des bans.\n\n## Copie de l'acte de mariage\n\nLes époux peuvent obtenir une copie de leur acte auprès de la mairie d'arrondissement où le mariage a été célébré.",
      conditions: "Être en âge légal de se marier\nConsentement des deux futurs époux\nPublication préalable des bans",
      documents: "Actes de naissance des futurs époux\nPièces d'identité des futurs époux et des témoins\nCertificats de résidence\nCertificat médical prénuptial (à confirmer)",
      procedure: "Retirer et compléter le dossier de mariage\nDéposer le dossier complet à la mairie d'arrondissement\nPublication des bans\nCélébration du mariage et signature de l'acte",
      fees: "À confirmer auprès du service", delay: "Selon la durée de publication des bans", hours, office: "Service des mariages — mairie d'arrondissement", keywords: "mariage epoux noces bans union civil",
    },
    {
      slug: "actes-de-deces", title: "Actes de décès", category: "ETAT_CIVIL", order: 3,
      summary: "Déclarer un décès et obtenir un acte de décès pour les démarches de succession.",
      description: "## Déclaration de décès\n\nLe décès doit être déclaré à l'officier d'état civil de l'arrondissement où il est survenu, par un membre de la famille ou toute personne disposant des renseignements nécessaires.\n\nL'acte de décès est indispensable pour de nombreuses démarches : succession, pension, assurances.",
      conditions: "Déclaration par un proche ou toute personne connaissant l'état civil du défunt",
      documents: "Certificat médical de décès\nPièce d'identité du défunt\nPièce d'identité du déclarant",
      procedure: "Se présenter à la mairie de l'arrondissement du décès\nRemettre le certificat médical et les pièces d'identité\nRetirer l'acte de décès",
      fees: "À confirmer auprès du service", delay: "Délivrance indicative : quelques jours", hours, office: "Service des décès — mairie d'arrondissement", keywords: "deces mort defunt inhumation succession",
    },
    {
      slug: "legalisation-de-documents", title: "Légalisation de documents", category: "DEMARCHES", order: 1,
      summary: "Faire légaliser une signature ou certifier conforme la copie d'un document original.",
      description: "## Légalisation de signature\n\nLa légalisation authentifie la signature apposée sur un document par une personne, qui doit signer en présence de l'agent ou présenter sa pièce d'identité.\n\n## Copie certifiée conforme\n\nL'agent certifie qu'une copie est conforme au document original présenté.",
      conditions: "Présence du signataire (pour une légalisation de signature)\nPrésentation du document original (pour une copie conforme)",
      documents: "Document original\nPhotocopies à certifier\nPièce d'identité en cours de validité",
      procedure: "Se présenter au bureau des légalisations\nPrésenter l'original et les copies\nSigner en présence de l'agent si nécessaire\nRetirer les documents légalisés",
      fees: "Timbre ou droit fixe — à confirmer", delay: "Généralement le jour même", hours, office: "Bureau des légalisations", keywords: "legalisation signature copie conforme certifier authentifier",
    },
    {
      slug: "autorisations-administratives", title: "Autorisations administratives", category: "DEMARCHES", order: 2,
      summary: "Demander une autorisation pour un événement, une occupation temporaire de la voie publique ou une activité.",
      description: "## Quelles autorisations ?\n\n- Occupation temporaire du domaine public (chantier, terrasse, étal)\n- Organisation de manifestations ou cérémonies sur la voie publique\n- Installation d'enseignes et de panneaux publicitaires\n\nLa demande doit être déposée suffisamment à l'avance pour permettre son instruction.",
      conditions: "Demande écrite adressée au Maire de la Ville\nDépôt dans un délai suffisant avant la date souhaitée",
      documents: "Lettre de demande précisant l'objet, le lieu et la durée\nPièce d'identité ou statuts de l'organisme demandeur\nPlan de situation le cas échéant",
      procedure: "Adresser une demande écrite au Maire\nInstruction par le service compétent\nNotification de la décision\nPaiement des droits éventuels",
      fees: "Selon la nature et la durée de l'occupation — à confirmer", delay: "Variable selon la demande", hours, office: "Direction de l'état civil et des affaires administratives", keywords: "autorisation permis evenement manifestation occupation voie publique enseigne",
    },
    {
      slug: "gestion-des-marches", title: "Gestion des marchés", category: "ECONOMIE", order: 1,
      summary: "Obtenir une place dans un marché municipal et connaître les règles de fonctionnement des marchés.",
      description: "## Les marchés municipaux\n\nLa Commune organise et gère les marchés municipaux : attribution des places, perception des droits de place, salubrité et sécurité.\n\nLes commerçants souhaitant exercer dans un marché municipal doivent en faire la demande auprès de la direction compétente.",
      conditions: "Exercer une activité commerciale autorisée\nS'acquitter des droits de place",
      documents: "Demande écrite d'attribution de place\nPièce d'identité\nJustificatif d'activité (registre de commerce ou patente, le cas échéant)",
      procedure: "Déposer une demande auprès de la direction des marchés\nAttente d'une place disponible\nSignature de l'engagement et paiement des droits",
      fees: "Droits de place selon le marché — à confirmer", delay: "Selon disponibilités", hours, office: "Direction des affaires économiques et des marchés", keywords: "marche commercant etal place boutique droits",
    },
    {
      slug: "hygiene-et-assainissement", title: "Hygiène et assainissement", category: "CADRE_DE_VIE", order: 1,
      summary: "Collecte des déchets, curage des caniveaux, vidange et contrôle d'hygiène : ce que fait la Mairie et comment la solliciter.",
      description: "## Salubrité publique\n\nLa Mairie organise la collecte des ordures ménagères, le curage des caniveaux et le drainage des eaux pluviales, en particulier avant la saison des pluies.\n\n## Signaler un problème\n\nCaniveau bouché, dépôt sauvage, eaux stagnantes : utilisez l'[espace citoyen](/participation?type=ASSAINISSEMENT) pour alerter les services.",
      conditions: "Service ouvert à tous les habitants",
      documents: "Aucun document requis pour un signalement\nPour une prestation (vidange) : demande écrite et adresse précise",
      procedure: "Signaler le problème en ligne ou à la mairie d'arrondissement\nIntervention planifiée par le service de la salubrité\nSuivi de la demande avec votre numéro de référence",
      fees: "Signalement gratuit · prestations : tarif à confirmer", delay: "Selon la programmation des équipes", hours, office: "Direction de l'hygiène, de l'assainissement et de l'environnement", keywords: "dechets ordures poubelle caniveau inondation eau vidange salubrite moustiques",
    },
    {
      slug: "permis-de-construire", title: "Permis de construire", category: "URBANISME", order: 1,
      summary: "Constituer et déposer une demande d'autorisation de construire, d'agrandir ou de rénover un bâtiment.",
      description: "## Pourquoi un permis ?\n\nLe permis de construire garantit que le projet respecte les règles d'urbanisme, de sécurité et d'alignement en vigueur dans la capitale.\n\n## Instruction\n\nLe dossier est instruit par la direction de l'urbanisme, qui peut demander des pièces complémentaires ou une visite de terrain.",
      conditions: "Être propriétaire du terrain ou disposer d'un titre d'occupation\nRespect des règles d'urbanisme applicables à la zone",
      documents: "Demande de permis de construire\nTitre de propriété ou d'occupation\nPlans du projet (situation, masse, façades, coupes)\nPièce d'identité du demandeur",
      procedure: "Retirer le formulaire de demande\nDéposer le dossier complet\nInstruction technique et éventuelle visite\nDélivrance de l'autorisation et affichage sur le chantier",
      fees: "Selon la surface construite — à confirmer", delay: "Délai d'instruction à confirmer", hours, office: "Direction de l'urbanisme et des domaines", keywords: "permis construire maison batiment plan urbanisme travaux",
    },
    {
      slug: "urbanisme-et-amenagement", title: "Urbanisme et aménagement", category: "URBANISME", order: 2,
      summary: "Renseignements d'urbanisme, alignement, lotissements et règles d'aménagement de la capitale.",
      description: "## Renseignements d'urbanisme\n\nAvant d'acheter un terrain ou d'engager des travaux, vous pouvez solliciter des renseignements sur les règles applicables à une parcelle : alignement, servitudes, destination de la zone.\n\n## Aménagement\n\nLa direction de l'urbanisme accompagne la planification des quartiers et le suivi des lotissements.",
      conditions: "Disposer des références de la parcelle concernée",
      documents: "Demande écrite\nPlan de situation de la parcelle\nPièce d'identité",
      procedure: "Déposer la demande auprès de la direction de l'urbanisme\nInstruction et, le cas échéant, visite de terrain\nRemise du renseignement d'urbanisme",
      fees: "À confirmer auprès du service", delay: "À confirmer", hours, office: "Direction de l'urbanisme et des domaines", keywords: "urbanisme parcelle terrain lotissement alignement amenagement cadastre",
    },
    {
      slug: "gestion-des-espaces-publics", title: "Gestion des espaces publics", category: "CADRE_DE_VIE", order: 2,
      summary: "Places, jardins, éclairage et mobilier urbain : entretien, réservation et signalement des dégradations.",
      description: "## Des espaces partagés\n\nLa Mairie entretient les places publiques, jardins, plantations d'alignement, l'éclairage public et le mobilier urbain.\n\n## Utiliser un espace public\n\nL'organisation d'un événement sur une place publique nécessite une [autorisation administrative](/services/autorisations-administratives).",
      conditions: "Respect du règlement des espaces publics",
      documents: "Pour une réservation : demande écrite précisant date, lieu et objet",
      procedure: "Consulter la disponibilité auprès du service\nDéposer la demande écrite\nRecevoir l'autorisation",
      fees: "Selon l'usage — à confirmer", delay: "À confirmer", hours, office: "Direction des services techniques et de la voirie", keywords: "place jardin parc eclairage lampadaire mobilier espace vert arbre",
    },
  ];
  for (const s of services) await prisma.service.upsert({ where: { slug: s.slug }, update: {}, create: { ...s, isPlaceholder: true } });

  // --- Projets de démonstration (fictifs, clairement signalés) ---------------
  const demoNote = "> **Projet de démonstration.** Cette fiche illustre la présentation d'un projet municipal. Elle ne décrit pas un projet réel et doit être remplacée par les données officielles des services techniques.\n\n";
  const projects: Prisma.ProjectCreateInput[] = [
    {
      slug: "demo-rehabilitation-voirie-quartier", title: "Réhabilitation d'une voie de quartier", category: "VOIRIE", status: "EN_COURS", progress: 60,
      summary: "Exemple de fiche : bitumage d'une voie en terre, création de caniveaux latéraux et de trottoirs.",
      description: demoNote + "## Objectifs\n\n- Améliorer la circulation et l'accès aux services\n- Réduire la poussière en saison sèche et la boue en saison des pluies\n- Sécuriser les déplacements des piétons\n\n## Travaux prévus\n\nTerrassement, couche de roulement, caniveaux latéraux, trottoirs et signalisation.",
      location: "Quartier Moursal", district: "6e arrondissement", latitude: 12.0995, longitude: 15.0605,
      startDate: daysAgo(160), endDate: daysAgo(-120), budget: "[À préciser]", funding: "[À préciser]",
      coverImage: "/images/avenue-maldom-bada.webp", beforeImage: "/images/avenue-alifa-zezerty.webp", afterImage: "/images/avenue-maldom-bada.webp",
    },
    {
      slug: "demo-curage-drainage-pluvial", title: "Curage et drainage avant la saison des pluies", category: "ASSAINISSEMENT", status: "EN_COURS", progress: 35,
      summary: "Exemple de fiche : curage des caniveaux et dégagement des exutoires pour limiter les inondations.",
      description: demoNote + "## Contexte\n\nChaque année, les fortes pluies provoquent des stagnations d'eau dans plusieurs quartiers. Le curage préventif des ouvrages est essentiel.\n\n## Actions\n\n- Curage des caniveaux principaux\n- Évacuation des déchets extraits\n- Sensibilisation des riverains",
      location: "Quartier Chagoua", district: "7e arrondissement", latitude: 12.0925, longitude: 15.0835,
      startDate: daysAgo(40), endDate: daysAgo(-60), coverImage: "/images/berges-du-chari.webp",
    },
    {
      slug: "demo-eclairage-public-led", title: "Extension de l'éclairage public", category: "ECLAIRAGE", status: "PLANIFIE", progress: 0,
      summary: "Exemple de fiche : installation de lampadaires sur un axe structurant pour renforcer la sécurité nocturne.",
      description: demoNote + "## Enjeux\n\nUn éclairage public efficace améliore la sécurité des usagers et favorise l'activité économique en soirée.",
      location: "Axe Farcha", district: "1er arrondissement", latitude: 12.1265, longitude: 14.9955,
      startDate: daysAgo(-30), endDate: daysAgo(-210), coverImage: "/images/coucher-de-soleil-chari.webp",
    },
    {
      slug: "demo-amenagement-berges", title: "Aménagement paysager des berges", category: "ESPACES_VERTS", status: "PLANIFIE", progress: 5,
      summary: "Exemple de fiche : promenade plantée et espaces de détente le long du fleuve.",
      description: demoNote + "## Ambition\n\nValoriser les berges du fleuve comme lieu de promenade et de respiration pour les habitants.",
      location: "Berges du Chari", district: "2e arrondissement", latitude: 12.1095, longitude: 15.0335,
      coverImage: "/images/fleuve-chari.webp",
    },
    {
      slug: "demo-modernisation-marche", title: "Modernisation d'un marché de quartier", category: "EQUIPEMENTS", status: "ACHEVE", progress: 100,
      summary: "Exemple de fiche : réfection des étals, toiture, points d'eau et gestion des déchets.",
      description: demoNote + "## Réalisations\n\n- Réfection des étals et des allées\n- Installation de points d'eau\n- Organisation de la collecte des déchets",
      location: "Marché de Dembé", district: "6e arrondissement", latitude: 12.1105, longitude: 15.0795,
      startDate: daysAgo(400), endDate: daysAgo(60), coverImage: "/images/marche-gomme-arabique.webp",
    },
    {
      slug: "demo-guichet-etat-civil-numerique", title: "Numérisation des registres d'état civil", category: "MODERNISATION", status: "EN_COURS", progress: 25,
      summary: "Exemple de fiche : numérisation progressive des registres pour accélérer la délivrance des actes.",
      description: demoNote + "## Objectif\n\nRéduire les délais de délivrance des actes et mieux préserver les registres.",
      location: "Hôtel de Ville", district: "Centre-ville", latitude: 12.1068, longitude: 15.0462,
      startDate: daysAgo(90), coverImage: "/images/place-de-la-nation.webp",
    },
    {
      slug: "demo-appui-artisanat-local", title: "Appui à l'artisanat local", category: "ECONOMIE_LOCALE", status: "PLANIFIE", progress: 0,
      summary: "Exemple de fiche : espace d'exposition et de vente pour les artisans de la capitale.",
      description: demoNote + "## Principe\n\nOffrir aux artisans un lieu de vente visible et accessible, en lien avec les événements culturels de la ville.",
      location: "Quartier Diguel", district: "8e arrondissement", latitude: 12.1335, longitude: 15.0985,
      coverImage: "/images/artisanat-festival-dary.webp",
    },
  ];
  for (const p of projects) await prisma.project.upsert({ where: { slug: p.slug }, update: {}, create: { ...p, isPlaceholder: true } });

  // --- Actualités d'exemple ----------------------------------------------------
  const exNote = "_Publication d'exemple — ne constitue pas une information officielle._\n\n";
  const articles: Prisma.ArticleCreateInput[] = [
    {
      slug: "exemple-campagne-salubrite-saison-des-pluies", title: "Campagne de salubrité à l'approche de la saison des pluies", category: "SENSIBILISATION", featured: true, publishedAt: daysAgo(2),
      excerpt: "Exemple d'actualité : la Mairie appelle chaque habitant à garder les caniveaux dégagés pour limiter les inondations.",
      content: exNote + "À l'approche de la saison des pluies, les services municipaux intensifient le curage des caniveaux dans les dix arrondissements.\n\n## Les bons gestes\n\n- Ne pas jeter de déchets dans les caniveaux\n- Signaler les ouvrages obstrués via l'espace citoyen\n- Participer aux journées de salubrité de votre quartier\n\n> Une ville propre est l'affaire de tous.",
      coverImage: "/images/berges-du-chari.webp", coverAlt: "Berges verdoyantes du Chari",
    },
    {
      slug: "exemple-communique-fermeture-guichets", title: "Communiqué : organisation des guichets d'état civil", category: "COMMUNIQUE", publishedAt: daysAgo(6),
      excerpt: "Exemple de communiqué officiel : modalités d'accueil du public dans les mairies d'arrondissement.",
      content: exNote + "La Mairie de la Ville de N'Djamena informe le public des modalités d'accueil aux guichets d'état civil.\n\nLes usagers sont invités à se munir de l'ensemble des pièces requises, consultables dans la rubrique [Services municipaux](/services).",
      coverImage: "/images/place-de-la-nation.webp", coverAlt: "Place de la Nation",
    },
    {
      slug: "exemple-discours-ouverture-session-conseil", title: "Discours d'ouverture de la session du conseil municipal", category: "DISCOURS", publishedAt: daysAgo(12), eventPlace: "Hôtel de Ville",
      excerpt: "Exemple de discours : cette page illustre la publication des interventions officielles du Maire.",
      content: exNote + "## [Titre du discours]\n\n[Le texte intégral du discours sera publié par le Cabinet du Maire.]\n\nCette mise en page permet de publier les discours officiels avec leur date, leur lieu et, si besoin, une photographie de l'événement.",
      coverImage: "/images/ndjamena-vue-aerienne.webp",
    },
    {
      slug: "exemple-journee-citoyenne-quartiers", title: "Journée citoyenne de propreté dans les quartiers", category: "EVENEMENT", publishedAt: daysAgo(18), eventDate: daysAgo(-10), eventPlace: "Dans les dix arrondissements",
      excerpt: "Exemple d'événement : habitants, associations et agents municipaux mobilisés pour un cadre de vie plus sain.",
      content: exNote + "Les habitants sont invités à rejoindre les équipes municipales pour une matinée de nettoyage des espaces publics.\n\n## Programme\n\n1. Rassemblement devant la mairie d'arrondissement\n2. Répartition des équipes et du matériel\n3. Nettoyage des rues, places et caniveaux",
      coverImage: "/images/avenue-alifa-zezerty.webp",
    },
    {
      slug: "exemple-annonce-recensement-commercants", title: "Annonce : recensement des commerçants des marchés municipaux", category: "ANNONCE", publishedAt: daysAgo(25),
      excerpt: "Exemple d'annonce publique : les commerçants sont invités à se faire recenser auprès de la direction des marchés.",
      content: exNote + "Dans le cadre de l'amélioration de la gestion des marchés, un recensement des commerçants est organisé.\n\nConsultez la fiche [Gestion des marchés](/services/gestion-des-marches) pour connaître les pièces à présenter.",
      coverImage: "/images/marche-gomme-arabique.webp",
    },
    {
      slug: "exemple-portail-citoyen-en-ligne", title: "Le nouveau portail de la Mairie est en ligne", category: "ACTUALITE", publishedAt: daysAgo(30),
      excerpt: "Démarches détaillées, signalements avec numéro de suivi, projets cartographiés : le portail rapproche la Mairie des habitants.",
      content: exNote + "Le portail officiel de la Commune de la Ville de N'Djamena offre désormais :\n\n- des **fiches pratiques** pour chaque démarche administrative ;\n- un **espace citoyen** pour signaler un problème et suivre son traitement ;\n- une **carte interactive** des projets municipaux ;\n- les **publications officielles** de la Commune.",
      coverImage: "/images/ndjamena-panorama.webp",
    },
    {
      slug: "exemple-message-fetes-fin-annee", title: "Message du Maire à la population", category: "DISCOURS", publishedAt: daysAgo(45),
      excerpt: "Exemple de message officiel : emplacement réservé aux messages du Maire aux habitants de la capitale.",
      content: exNote + "[Le message officiel du Maire sera publié ici par le Cabinet.]",
      coverImage: "/images/coucher-de-soleil-chari.webp",
    },
  ];
  for (const a of articles) await prisma.article.upsert({ where: { slug: a.slug }, update: {}, create: { ...a, status: "PUBLISHED", isPlaceholder: true } });

  // --- Publications d'exemple -------------------------------------------------
  const pubs: Prisma.PublicationCreateInput[] = [
    { slug: "exemple-arrete-salubrite", title: "Arrêté municipal relatif à la salubrité publique (exemple)", type: "ARRETE", reference: "[N° à compléter]", description: "Exemple d'entrée : les arrêtés municipaux seront publiés ici au format PDF.", publishedAt: daysAgo(8) },
    { slug: "exemple-deliberation-budget", title: "Délibération portant adoption du budget primitif (exemple)", type: "DELIBERATION", reference: "[N° à compléter]", description: "Exemple d'entrée : délibérations adoptées par le conseil municipal.", publishedAt: daysAgo(20) },
    { slug: "exemple-budget-primitif", title: "Budget primitif de la Commune (exemple)", type: "BUDGET", description: "Exemple d'entrée : documents budgétaires de la Commune, pour la transparence de la gestion publique.", publishedAt: daysAgo(35) },
    { slug: "exemple-rapport-activite", title: "Rapport d'activité annuel (exemple)", type: "RAPPORT", description: "Exemple d'entrée : bilan annuel des actions de la Mairie.", publishedAt: daysAgo(60) },
    { slug: "exemple-avis-appel-offres", title: "Avis d'appel d'offres — travaux de voirie (exemple)", type: "AVIS", reference: "[Réf. à compléter]", description: "Exemple d'entrée : avis d'appels d'offres et de consultations publiques.", publishedAt: daysAgo(4) },
    { slug: "exemple-guide-etat-civil", title: "Guide pratique de l'état civil (exemple)", type: "GUIDE", description: "Exemple d'entrée : guides pratiques à destination des usagers.", publishedAt: daysAgo(90) },
  ];
  for (const p of pubs) await prisma.publication.upsert({ where: { slug: p.slug }, update: {}, create: { ...p, isPlaceholder: true } });

  // --- Galerie (photographies réelles sous licence libre) -----------------------
  if ((await prisma.galleryImage.count()) === 0) {
    const gallery = [
      { url: "/images/ndjamena-panorama.webp", title: "N'Djamena sous un ciel d'orage", category: "VILLE", credit: "Ken Doerr — CC BY 2.0" },
      { url: "/images/fleuve-chari.webp", title: "Le fleuve Chari", category: "VILLE", credit: "D-Stanley — CC BY 2.0" },
      { url: "/images/place-de-la-nation.webp", title: "Place de la Nation", category: "PATRIMOINE", credit: "Ismouz — CC BY 2.0" },
      { url: "/images/grande-mosquee-roi-faycal.webp", title: "Grande Mosquée Roi Fayçal", category: "PATRIMOINE", credit: "Mahmoud Sabir97 — CC BY-SA 4.0" },
      { url: "/images/avenue-maldom-bada.webp", title: "Avenue Maldom Bada (El Nimery)", category: "INFRASTRUCTURES", credit: "Korom10 — CC BY 4.0" },
      { url: "/images/coucher-de-soleil-chari.webp", title: "Coucher de soleil sur le Chari", category: "VILLE", credit: "Makia Annaelle Hyacinthe — CC0" },
      { url: "/images/ndjamena-vue-aerienne.webp", title: "Le centre-ville vu des hauteurs", category: "VILLE", credit: "Goldsztajn — CC BY-SA 4.0" },
      { url: "/images/hopital-la-renaissance.webp", title: "Hôpital La Renaissance", category: "INFRASTRUCTURES", credit: "Mahmood-td — CC BY 4.0" },
      { url: "/images/avenue-alifa-zezerty.webp", title: "Avenue Alifa Zezerty", category: "INFRASTRUCTURES", credit: "Korom10 — CC BY 4.0" },
      { url: "/images/artisanat-festival-dary.webp", title: "Artisanat au festival Dary", category: "PATRIMOINE", credit: "Legeekdunord — CC BY-SA 4.0" },
      { url: "/images/marche-gomme-arabique.webp", title: "Gomme arabique sur un étal", category: "ACTIVITES", credit: "Legeekdunord — CC BY-SA 4.0" },
      { url: "/images/fort-lamy-1955.webp", title: "Fort-Lamy en 1955", category: "PATRIMOINE", credit: "Touring Club Italiano — CC BY-SA 4.0" },
      { url: "/images/berges-du-chari.webp", title: "Berges du Chari", category: "VILLE", credit: "Makia Annaelle Hyacinthe — CC0" },
      { url: "/images/fleuve-logone.webp", title: "Les rives du Logone", category: "VILLE", credit: "Dreoindji Ines Service — CC0" },
    ] as const;
    let order = 0;
    for (const g of gallery) await prisma.galleryImage.create({ data: { ...g, order: order++, ...(await dims(g.url)) } });
  }

  console.log(`Seed terminé. Compte administrateur : ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
