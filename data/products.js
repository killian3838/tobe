/* ==========================================================================
   TOBE — fiches produit
   C'est le SEUL fichier à modifier pour changer le contenu des pages.

   Ajouter un cookie :
     1. Copier le bloc { ... } du Cookies Matcha, le coller à la suite et
        changer slug, textes, couleurs et données.
     2. Dupliquer le dossier products/cookies-matcha et le renommer avec le
        nouveau slug (ex. products/cookie-pistachio). Dans son index.html,
        remplacer "cookies-matcha" par le nouveau slug (3 endroits).
     3. Générer son QR code vers https://<domaine>/products/<slug>

   Valeurs à compléter : laisser null tant qu'elles ne sont pas validées.
   La page affiche alors « — » et un message « en cours de validation ».
   ========================================================================== */

window.TOBE = {
  brand: {
    name: "TOBE",
    domain: "killian3838.github.io/tobe", // domaine actuel (GitHub Pages) ; à changer pour le domaine final, utilisé pour les liens et QR codes
    signature: "Cuit en petites fournées, pensé pour être savouré lentement.",
    contact: ""                    // ex. "hello@tobe.com" (laisser vide pour masquer)
  },

  products: [
    {
      slug: "cookies-matcha",
      number: "01",
      name: "Cookies Matcha",
      flavour: "Matcha et chocolat blanc",
      description:
        "Un cookie généreux à la pâte de matcha, associé à de délicieuses pépites de chocolat blanc. " +
        "Un équilibre entre les notes végétales et légèrement umami du matcha et la douceur du chocolat blanc.",
      notes: ["Végétal", "Légèrement umami", "Douceur du chocolat blanc"],

      /* Photo : déposer le fichier dans /images et indiquer son nom,
         ex. "cookies-matcha.jpg". Vide = illustration générée aux couleurs du cookie. */
      image: "cookies-matcha.webp",
      imageAlt: "Cookie matcha aux pépites de chocolat blanc, vu de dessus",

      /* Couleurs propres à ce cookie (chaque cookie a son univers) */
      theme: {
        paper: "#F2F3EB",   // fond de page
        cream: "#E7E2CF",   // surfaces claires
        disc:  "#A3B38F",   // grand disque du haut de page
        deep:  "#1F3527",   // textes et titres
        accent:"#7A9A3F",   // touches de couleur
        dough: "#8FA35E",   // couleur de la pâte (illustration)
        chip:  "#F4EEDC"    // couleur des pépites (illustration)
      },

      /* true = version de travail : un bandeau signale que des informations
         restent à valider. Passer à false une fois tout vérifié. */
      draft: false,

      /* ---- LISTE DES INGRÉDIENTS (information consommateur) ----
         Ordre pondéral décroissant. allergen: true = affiché en gras.
         todo: texte affiché comme « à compléter » tant qu'il n'est pas renseigné. */
      ingredients: [
        { label: "farine de blé", allergen: true },
        { label: "beurre", allergen: true, extra: "(lait)" },
        { label: "sucre de betterave" },
        { label: "chocolat blanc", extra: "(lait)" },
        { label: "œufs", allergen: true },
        { label: "matcha", extra: "4,2 %" },
        { label: "fécule de maïs" },
        { label: "poudre à lever" },
        { label: "extrait de vanille" },
        { label: "sel" }
      ],

      /* ---- RECETTE (quantités de fabrication pour une fournée) ---- */
      recipe: {
        show: false,  // true pour publier la recette (non affichée actuellement)
        intro: "Les proportions d'une fournée dans notre atelier. Elles servent à fabriquer plusieurs cookies et ne correspondent pas à la composition d'un cookie.",
        items: [
          { qty: "225 g", name: "beurre doux froid, coupé en dés" },
          { qty: "215 g", name: "sucre de betterave" },
          { qty: "40 g",  name: "matcha" },
          { qty: "50 g",  name: "œuf froid" },
          { qty: "5 g",   name: "extrait pur de vanille" },
          { qty: "335 g", name: "farine tout usage" },
          { qty: "20 g",  name: "fécule de maïs" },
          { qty: "6 g",   name: "levure chimique" },
          { qty: "4,5 g", name: "sel fin" },
          { qty: "160 g", name: "chocolat blanc en pépites ou en gros morceaux" }
        ],
        variant: "Variante : 120 g de chocolat blanc et 40 g de pistaches ou de noix de macadamia torréfiées et concassées. Elle ajoute des fruits à coque à la liste des allergènes."
      },

      /* ---- VALEURS NUTRITIONNELLES ----
         Ne rien inventer : remplir après calcul (logiciel ou laboratoire).
         portionGrams = poids d'un cookie en grammes (pour la colonne « par cookie »). */
      nutrition: {
        /* Calcul à partir de la recette (tables Ciqual/USDA, perte de cuisson estimée à 10 %).
           Arrondis selon le guide de la Commission européenne. */
        portionGrams: null,
        energyKj:      { per100: 2119 },
        energyKcal:    { per100: 506 },
        fat:           { per100: 26 },
        saturates:     { per100: 16 },
        carbohydrate:  { per100: 61 },
        sugars:        { per100: 33 },
        fibre:         { per100: 2.7 },
        protein:       { per100: 6.7 },
        salt:          { per100: "0.70" }
      },

      /* ---- ALLERGÈNES ----
         status : "contains" = contient / "traces" = peut contenir /
                  "check" = à vérifier (affiché seulement en version de travail) */
      allergens: [
        { name: "Gluten", detail: "blé", status: "contains" },
        { name: "Lait", detail: "beurre, chocolat blanc", status: "contains" },
        { name: "Œufs", status: "contains" },
        { name: "Soja", detail: "selon la composition du chocolat blanc (lécithine)", status: "check" }
      ],
      allergenNote: "Fabriqué dans un atelier qui peut manipuler d'autres allergènes. En cas d'allergie, référez-vous toujours à l'étiquette de l'emballage.",

      /* ---- INFORMATIONS PRATIQUES (facultatif, vide = masqué) ---- */
      info: [
        { label: "Poids net", value: "" },
        { label: "Conservation", value: "" },
        { label: "À consommer de préférence avant", value: "Voir l'emballage" },
        { label: "Fabriqué par", value: "" }
      ]
    }

    /* Exemple pour la suite (retirer les marques de commentaire et compléter) :
    ,{
      slug: "cookie-pistachio",
      number: "02",
      name: "Cookie Pistachio",
      ...
    }
    */
  ]
};
