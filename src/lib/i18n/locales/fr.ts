import type { Dictionary } from "../index";

export const fr: Dictionary = {
  app: {
    title: "Moteur de recherche pour l’interopérabilité des métadonnées musicales",
    language: "Langue",
    status: { running: "en cours", ready: "prêt" },
    theme: { toLight: "Passer en mode clair", toDark: "Passer en mode sombre" },
  },
  conversation: {
    label: "Langage naturel",
    generateNow: "Générer maintenant",
    reset: "Nouveau",
    refinedQuery: "Requête affinée",
    approveYes: "✓ Oui, rechercher ceci",
    needsAdjustment: "À ajuster",
    refinements_one: "{count} ajustement",
    refinements_other: "{count} ajustements",
    placeholderChange: "Que souhaitez-vous modifier ?",
    placeholderAnswer: "Saisissez votre réponse ou choisissez une option ci-dessus…",
    placeholderDefault:
      "Trouver le lieu de naissance du compositeur ayant le plus d’œuvres dans RISM",
    sendFeedback: "Envoyer le commentaire",
    sendAnswer: "Envoyer la réponse",
    translate: "Traduire en SPARQL",
    generating: "Génération",
    thinking: "Réflexion",
    refine: "Affiner",
    send: "Envoyer",
    generate: "Générer",
    examples: "Exemples",
    tryExample: "Essayez un exemple",
    starters: [
      {
        label: "Concert vivant vs. musique enregistrée",
        query:
          "Décennie par décennie, comparez le nombre de concerts publics dans la base de concerts musiconn avec le nombre d'enregistrements musicaux publiés dans MusicBrainz, afin de retracer le passage du concert vivant à la musique enregistrée.",
      },
      {
        label: "Œuvres d'un compositeur en concert",
        query:
          "Quelles œuvres de Clara Schumann figurent dans les programmes de concerts musiconn ?",
      },
      {
        label: "Répertoire du théâtre de la cour",
        query:
          "Quelles œuvres ont été jouées au théâtre de la cour de Detmold dans les années 1830 ?",
      },
      {
        label: "Premiers enregistrements de terrain",
        query:
          "Afficher les enregistrements de terrain arabes de musique vocale collectés avant 1950",
      },
      {
        label: "Interprètes nés dans une ville",
        query:
          "Quels compositeurs ayant joué lors de concerts documentés par musiconn sont nés à Vienne ?",
      },
    ],
  },
  editor: {
    title: "Éditeur SPARQL",
    runQuery: "Exécuter",
    runQueryAria: "Exécuter la requête",
    running: "Exécution",
    placeholder:
      "SELECT ?subject ?predicate ?object\nWHERE {\n  ?subject ?predicate ?object\n}\nLIMIT 25",
    hideError: "Masquer l’erreur",
    showError: "Afficher l’erreur",
    invalidSparql: "SPARQL invalide",
    explanation: "Explication",
    explaining: "Explication…",
    reExplain: "Réexpliquer",
    explain: "Expliquer",
    emptyState: "Écrivez ou générez une requête SPARQL pour voir son explication ici.",
    clickPrefix: "Cliquez sur",
    clickSuffix: "pour comprendre cette requête.",
    explanationFailed: "Échec de l’explication",
    askPlaceholder: "Posez une question sur cette requête…",
    send: "Envoyer",
    regenerate: "Régénérer le SPARQL avec ces ajustements ↑",
    thinking: "Réflexion…",
  },
  credits: {
    title: "Crédits et téléchargements des données",
    intro:
      "LinkedMusic Database 1.1 adapte les métadonnées de ces douze collections. La publication comprend les fichiers RDF et les consignes de citation détaillées dans NOTICE.md. Les images, partitions et enregistrements liés ont leurs propres conditions.",
    release: "Consulter LinkedMusic Database 1.1 sur Zenodo",
    downloadWeimar: "Télécharger les données de Weimar (.ttl)",
    sources: {
      cantusDb:
        "Créditez Ruth Steiner, Terence Bailey et Debra Lacoste à la direction, Jan Koláček et McGill DDMAL au développement, et Digital Analysis of Chant Transmission (DACT), dirigé par Jennifer Bain. Pour un inventaire, citez les responsables de son indexation et de son édition, son permalien et la date de consultation. Partagez les adaptations à des fins non commerciales sous la même licence.",
      cantusIndex:
        "Créditez Debra Lacoste, Jan Koláček, le DACT, les bases partenaires et les personnes ayant contribué aux notices. Conservez les identifiants Cantus et les liens vers les sources. Partagez les adaptations à des fins non commerciales sous la même licence.",
      diamm:
        "DIAMM a autorisé LinkedMusic à publier cet export du catalogue sur Zenodo. Citez DIAMM et donnez les liens des notices utilisées. Pour toute autre réutilisation, contactez DIAMM. Pour les images de manuscrits, contactez l’établissement détenteur.",
      digThatLick:
        "Créditez Dig That Lick et citez Dixon et al. (2021), History of Recorded Jazz: DTL1000, 1920–2020. Les métadonnées des solos et des pistes sont soumises aux conditions du jeu de données d’origine.",
      jukebox:
        "Créditez le Global Jukebox, l’Association for Cultural Equity, Alan Lomax et les chercheurs à l’origine des données. Citez les jeux de données utilisés et Wood et al. (2022), avec l’URL du projet et la date de consultation. CC BY s’applique aux métadonnées descriptives.",
      musicBrainz:
        "Créditez MusicBrainz et ses contributeurs via la MetaBrainz Foundation. Les données de base relèvent de CC0. Les attributions de genres par les utilisateurs relèvent de CC BY-NC-SA 3.0. Indiquez les modifications et partagez leurs adaptations à des fins non commerciales sous la même licence.",
      apSearch:
        "Créditez NFDI4Culture, Arab Phonogram Search, la BBAW et les archives contributrices, dont l’Endangered Languages Archive et les Staatliche Museen zu Berlin. CC0 couvre les métadonnées intégrées. Consultez les droits de la ressource dans sa notice.",
      detmold:
        "Créditez NFDI4Culture et le projet Detmolder Hoftheater du Musikwissenschaftliches Seminar Detmold/Paderborn. CC0 couvre les métadonnées intégrées. Consultez les droits de la ressource dans sa notice.",
      musiconn:
        "Créditez NFDI4Culture, musiconn.performance et la SLUB Dresden. CC0 couvre les métadonnées intégrées. Consultez les droits de la ressource dans sa notice.",
      rism: "Citez le RISM lorsque vous publiez les données du catalogue ou des résultats de requête. Précisez le type de notice, son identifiant, son permalien et, si possible, le sigle de l’établissement et la cote.",
      simssa:
        "SIMSSA a autorisé LinkedMusic à diffuser cet export du catalogue. Créditez le projet SIMSSA Database et conservez les crédits et conditions des catalogues d’origine. Vérifiez la licence de chaque partition ou fichier lié.",
      weimar:
        "Contient des informations de la Weimar Jazz Database, © 2012–2017 The Jazzomat Research Project. L’adaptation RDF de LinkedMusic relève de l’ODbL 1.0 et les contenus individuels de la DbCL 1.0. Pour un usage public des résultats, citez Weimar, donnez un lien vers l’ODbL et proposez le dérivé ou les modifications prévues à l’article 4.6.",
    },
  },
  results: {
    searchNotes: "Remarques et limites de la recherche",
    title: "Résultats",
    emptyState: "Exécutez une requête pour explorer les métadonnées musicales",
    queryFailed: "Échec de la requête",
    noResults: "La requête n’a renvoyé aucun résultat",
    rows_one: "{count} ligne",
    rows_other: "{count} lignes",
  },
  entity: {
    close: "Fermer",
    loading: "Recherche…",
    loadError: "Impossible de charger les détails pour {qid}.",
    openWikidata: "Ouvrir dans Wikidata",
  },
  steps: {
    translating: "Traduction…",
    complete: "Terminé",
    failed: "Échec",
    counter: "Étape {current} sur {total}",
    showDetail: "Afficher le détail : {stage}",
    closeDetail: "Fermer le détail",
    notRun: "Pas encore exécuté.",
    noDetail: "Aucun détail supplémentaire.",
    clickNode: "Cliquez sur une étape pour les détails",
    result: "Résultat",
    retrying: "nouvelle tentative",
    viewQuery: "Voir la requête",
    hideQuery: "Masquer la requête",
    writing: "écriture…",
    status: { running: "En cours", done: "Terminé", error: "Erreur", pending: "En attente" },
    stages: {
      intake: { short: "Analyse", friendly: "Compréhension de votre question" },
      retrieve: { short: "Contexte", friendly: "Récupération du schéma" },
      generate: { short: "Générer", friendly: "Rédaction de la requête SPARQL" },
      validate: { short: "Valider", friendly: "Vérification de la validité" },
      execute: { short: "Exécuter", friendly: "Exécution sur la base de données" },
      judge: { short: "Vérifier", friendly: "Vérification de la réponse" },
    },
    judgeDescription:
      "Compare la requête et un échantillon des résultats à la question que vous avez approuvée. Utilise les descriptions des bases de données pour repérer les limites et estimer la confiance.",
    confidence: {
      high: { label: "Confiance élevée", hint: "Semble exact." },
      medium: { label: "Confiance moyenne", hint: "Probablement correct — à vérifier." },
      low: {
        label: "Confiance faible",
        hint: "Peut être incorrect — vérifiez avant de vous y fier.",
      },
    },
    phrases: {
      intake: [
        "Prise en compte de votre question",
        "Compréhension de votre intention",
        "Lecture entre les lignes",
        "Décryptage de votre demande",
        "Interprétation de la formulation",
        "Identification de ce que vous cherchez",
        "Clarification de l’intention",
        "Cartographie de votre demande",
        "Saisie des détails",
        "Écoute attentive",
      ],
      retrieve: [
        "Exploration des bases de données musicales",
        "Récupération du bon schéma",
        "Recherche des éléments pertinents",
        "Consultation de l’ontologie",
        "Suivi des connexions",
        "Alignement des entités",
        "Collecte du contexte",
        "Parcours des catalogues",
        "Correspondance des noms aux enregistrements",
        "Assemblage du contexte",
      ],
      generate: [
        "Composition de votre SPARQL",
        "Assemblage de la requête",
        "Traduction de votre intention",
        "Mise en forme du SPARQL",
        "Connexion des triplets",
        "Rédaction de la requête",
        "Élaboration des motifs de graphe",
        "Transformation des mots en SPARQL",
        "Esquisse de la requête",
        "Construction de la requête",
      ],
      validate: [
        "Vérification de la requête",
        "Contrôle de la cohérence",
        "Relecture du SPARQL",
        "Vérification de la syntaxe",
        "Recherche de fautes",
        "Vérification de la structure",
        "Test par rapport aux règles",
        "Nettoyage de la requête",
        "Confirmation de l’analyse",
        "Dernière vérification",
      ],
      execute: [
        "Recherche dans les bases de données",
        "Récupération de vos résultats",
        "Interrogation du triplestore",
        "Exécution de la recherche",
        "Parcours des enregistrements",
        "Collecte des correspondances",
        "Communication avec le triplestore",
        "Extraction des données",
        "Analyse des graphes",
        "Récupération des lignes",
      ],
      judge: [
        "Examen des résultats",
        "Comparaison des résultats avec votre question",
        "Mesure de la confiance",
        "Pondération des correspondances",
        "Contrôle de cohérence du résultat",
        "Jugement de la qualité",
        "Inspection des lignes",
        "Notation de la réponse",
        "Vérification de la pertinence",
        "Évaluation des résultats",
      ],
    },
  },
};
