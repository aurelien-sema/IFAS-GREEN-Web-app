/**
 * Base de données exhaustive de recommandations biologiques hors-ligne ("Offline Recos")
 * Utilisé en secours si le serveur FastAPI / Gemini n'est pas joignable, ou
 * pour accompagner un rapport d'analyse statique généré sur le terrain (sans internet).
 */

export const OfflineRecommendations = {
  "mildiou": {
    "titre": "Traitement Anti-Mildiou (Bio)",
    "description": "Le mildiou est une maladie fongique dévastatrice favorisée par l'humidité.",
    "niveau_alerte": "danger",
    "causes": ["Excès d'humidité", "Plantes trop rapprochées", "Arrosage excessif du feuillage"],
    "traitements": [
      {
        "nom": "Bouillie Bordelaise",
        "description": "Traitement préventif et curatif léger à base de cuivre (autorisé en bio).",
        "dosage": "15g à 20g par litre d'eau",
        "frequence": "Tous les 15 jours, à renouveler cas de forte pluie."
      },
      {
        "nom": "Décoction de Prêle",
        "description": "Riche en silice, elle renforce l'immunité structurelle de la plante face aux champignons.",
        "dosage": "Dilution à 10%",
        "frequence": "En pulvérisation foliaire tous les 10 jours."
      }
    ],
    "actions_immediates": [
      "Couper et détruire (brûler, hors compost) toutes les feuilles atteintes.",
      "Aérer la plantation en taillant l'excès de feuillage.",
      "Arrêter tout arrosage par aspersion, passer au goutte-à-goutte."
    ]
  },

  "rouille": {
    "titre": "Traitement de la Rouille Foliaire",
    "description": "Maladie cryptogamique formant de petites pustules orange/rousses sur les feuilles.",
    "niveau_alerte": "warning",
    "causes": ["Chaleur combinée à l'humidité", "Carence en potassium"],
    "traitements": [
      {
        "nom": "Purin d'ortie et de consoude",
        "description": "Renforce la plante et apporte un coup de fouet nutritif.",
        "dosage": "Dilution à 10% dans l'eau d'arrosage",
        "frequence": "1 fois par semaine."
      },
      {
        "nom": "Soufre mouillable",
        "description": "Fongicide naturel reconnu en agriculture biologique.",
        "dosage": "5g par litre d'eau",
        "frequence": "À l'apparition des premiers symptômes, hors plein soleil."
      }
    ],
    "actions_immediates": [
      "Retirer méticuleusement les feuilles atteintes.",
      "Surveiller les plants voisins."
    ]
  },

  "carence": {
    "titre": "Correction de Carence Nutritive",
    "description": "Pigmentation anormale (jaune, violette) ou atrophie du feuillage sans signes fongiques.",
    "niveau_alerte": "warning",
    "causes": ["Sol appauvri", "Lessivage par de fortes pluies", "Déséquilibre pH"],
    "traitements": [
      {
        "nom": "Apport de Compost mûr",
        "description": "Enrichissement direct du sol en matière organique complexe.",
        "dosage": "2 à 3 kg par m²",
        "frequence": "Immédiat, puis renouveler en début de saison."
      },
      {
        "nom": "Cendre de bois",
        "description": "Apport rapide en potasse et calcium (corrige les tons violets).",
        "dosage": "Une poignée par pied",
        "frequence": "À griffer légèrement dans la terre, 1 seule fois."
      }
    ],
    "actions_immediates": [
      "Faire une analyse de pH si possible.",
      "Appliquer un paillage organique pour retenir les nutriments."
    ]
  },

  "tache_noire": {
    "titre": "Gestion des Taches Noires (Alternariose)",
    "description": "Taches sombres concentriques, souvent dues à des semences infectées ou des débris.",
    "niveau_alerte": "danger",
    "causes": ["Températures chaudes et pluie", "Résidus de la saison précédente"],
    "traitements": [
      {
        "nom": "Huile essentielle de Thym à linalol",
        "description": "Puissant antifongique biologique.",
        "dosage": "20 gouttes / Litre avec un tensioactif (savon noir)",
        "frequence": "Pulvériser tous les 7 à 10 jours."
      }
    ],
    "actions_immediates": [
      "Ne pas laisser de débris végétaux au sol (source principale de réinfection)."
    ]
  },

  "brulure": {
    "titre": "Brûlure Folière (Soleil / Bactérienne)",
    "description": "Zones desséchées grises ou brunes, souvent sur le bord de la feuille.",
    "niveau_alerte": "warning",
    "causes": ["Arrosage en plein soleil", "Infection bactérienne (Xanthomonas)"],
    "traitements": [
      {
        "nom": "Macération d'ail",
        "description": "Effet antibactérien éprouvé.",
        "dosage": "100g d'ail écrasé dans 1L d'eau (24h de repos)",
        "frequence": "Dilué à 20% en pulvérisation."
      }
    ],
    "actions_immediates": [
      "Ajuster le calendrier d'irrigation à tôt le matin ou en soirée."
    ]
  },
  
  "chenilles_insectes_criquets": {
    "titre": "Gestion Naturelle des Invasions",
    "description": "Prédateurs naturels limitant la consommation de feuillage. Interdiction stricte de produits chimiques.",
    "niveau_alerte": "warning",
    "causes": ["Saison des éclosions", "Monoculture déséquilibrée sans prédateurs"],
    "traitements": [
      {
        "nom": "Huile de Neem",
        "description": "Perturbateur endocrinien biologique pour les insectes. Bloque leur appétit.",
        "dosage": "1 cl par litre + 1 cuillère de savon noir",
        "frequence": "Traiter le soir, tous les 10 jours."
      },
      {
        "nom": "Pièges à Phéromones",
        "description": "Capture massive des papillons/adultes pour bloquer la reproduction.",
        "dosage": "1 piège pour 100m²",
        "frequence": "Permanent durant la saison."
      }
    ],
    "actions_immediates": [
      "Ramassage manuel si l'invasion est localisée.",
      "Implantation de nichoirs à mésanges et perchoirs pour rapaces."
    ]
  }
};

/**
 * Fonction utilitaire pour récupérer des conseils selon le diagnostic IA.
 */
export function getOfflineRecommendation(label) {
  const reco = OfflineRecommendations[label];
  if (reco) return reco;
  
  // Si c'est "sain", on retourne un encouragement.
  if (label === 'sain') {
    return {
      titre: "Culture Saine",
      description: "Aucune anomalie détectée sur la zone ciblée.",
      niveau_alerte: "success",
      traitements: [],
      actions_immediates: ["Continuer l'observation régulière.", "Maintenir le plan d'irrigation actuel."]
    };
  }
  return null;
}
