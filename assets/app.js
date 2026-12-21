/* TOBE — affichage d'une fiche produit à partir de data/products.js.
   Pas besoin de modifier ce fichier pour changer le contenu. */
(function () {
  "use strict";
  var DATA = window.TOBE || { brand: {}, products: [] };
  var root = document.getElementById("app");
  var slug = document.body.getAttribute("data-product");
  var base = document.body.getAttribute("data-root") || "../../";
  var p = DATA.products.filter(function (x) { return x.slug === slug; })[0];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  if (!p) {
    root.innerHTML = '<div class="sheet"><h2>Ce cookie est introuvable</h2><p>Vérifiez l\'adresse ou scannez à nouveau le QR code de l\'emballage.</p></div>';
    return;
  }
  var t = p.theme || {};
  if (t.deep) document.documentElement.style.setProperty("--deep", t.deep);
  if (t.accent) document.documentElement.style.setProperty("--accent", t.accent);
  document.title = p.name + " — " + (DATA.brand.name || "TOBE");

  /* Ingrédients (sans quantités), allergènes en gras */
  var inci = (p.ingredients || []).map(function (x) {
    var s = x.allergen ? "<b>" + esc(x.label) + "</b>" : esc(x.label);
    if (x.extra) {
      var e = x.extra.replace(/[()]/g, "").trim();
      s += /^(lait|œufs?|blé|soja)$/i.test(e) ? " (<b>" + esc(e) + "</b>)" : " (" + esc(e) + ")";
    }
    return s;
  }).join(", ");
  inci = inci.charAt(0) === "<" ? inci.replace(/^<b>(.)/, function (m, c) { return "<b>" + c.toUpperCase(); }) : inci.charAt(0).toUpperCase() + inci.slice(1);

  /* Valeurs nutritionnelles */
  var nu = p.nutrition || {};
  var hasPortion = !!nu.portionGrams;
  var fmt = function (v, unit) {
    if (v === null || v === undefined || v === "") return "—";
    return esc(String(v).replace(".", ",")) + " " + unit;
  };
  var rows = [
    ["Énergie", "energy"], ["Matières grasses", "fat", "g"], ["dont acides gras saturés", "saturates", "g", 1],
    ["Glucides", "carbohydrate", "g"], ["dont sucres", "sugars", "g", 1], ["Fibres alimentaires", "fibre", "g"],
    ["Protéines", "protein", "g"], ["Sel", "salt", "g"]
  ];
  var cell = function (row, col) {
    if (row[1] === "energy") return fmt((nu.energyKj || {})[col], "kJ") + "<br>" + fmt((nu.energyKcal || {})[col], "kcal");
    return fmt((nu[row[1]] || {})[col], row[2]);
  };
  var body = rows.map(function (r) {
    return "<tr" + (r[3] ? ' class="sub"' : "") + '><th scope="row">' + r[0] + "</th><td>" + cell(r, "per100") + "</td>" +
      (hasPortion ? "<td>" + cell(r, "perPortion") + "</td>" : "") + "</tr>";
  }).join("");

  root.innerHTML =
    '<main class="sheet">' +
      (p.image ? '<div class="photo"><img src="' + base + "images/" + esc(p.image) + '" alt="' + esc(p.imageAlt || p.name) + '" width="729" height="748"></div>' : "") +
      "<h1>" + esc(p.name) + "</h1>" +
      '<section aria-labelledby="h-ing"><h2 id="h-ing">Ingrédients</h2><p class="inci">' + inci + '.</p>' +
        '<p class="legend">Allergènes en gras.</p></section>' +
      '<section aria-labelledby="h-nut"><h2 id="h-nut">Nutrition facts</h2>' +
        '<div class="label"><table><caption class="sr">Valeurs nutritionnelles moyennes</caption><thead><tr><th scope="col">Valeurs moyennes</th><th scope="col">Pour 100 g</th>' +
        (hasPortion ? '<th scope="col">Par cookie (' + esc(nu.portionGrams) + " g)</th>" : "") + "</tr></thead><tbody>" + body + "</tbody></table></div>" +
      "</section>" +
    "</main>";
})();
