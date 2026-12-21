# TOBE — fiches produit par QR code

Site statique (HTML, CSS, JavaScript), sans base de données ni outil de construction.
Il s'héberge sur n'importe quel hébergeur de fichiers : Netlify, Vercel, OVH, o2switch, GitHub Pages…

## Arborescence

```
index.html                         Page « Nos cookies » (liste automatique)
products/cookies-matcha/index.html Fiche du Cookies Matcha  -> /products/cookies-matcha
data/products.js                   LE fichier à modifier : textes, ingrédients, nutrition, allergènes, couleurs
assets/tobe.css                    Styles communs
assets/app.js                      Affichage des fiches (pas besoin d'y toucher)
images/                            Photos des cookies
qr/cookies-matcha.svg | .png       QR code vers https://killian3838.github.io/tobe/m
m/index.html                       Adresse courte du QR code, qui redirige vers la fiche
apercu-cookies-matcha.html         Copie autonome de la fiche, pour l'essayer sur téléphone (à ne pas mettre en ligne)
```

## Modifier une fiche

Tout se fait dans `data/products.js`. Chaque champ est commenté.

- **Photo** : déposer la photo dans `images/` (cookie détouré sur fond transparent, environ 900 px, WebP ou PNG), puis renseigner son nom dans `image`.
- **Valeurs nutritionnelles** : point pour les décimales (ex. `21.4`). Pour afficher la colonne « par cookie », renseigner `portionGrams` et les valeurs `perPortion`.
- **Allergènes** : ils apparaissent en gras dans la liste des ingrédients (`allergen: true`).
- La page affiche uniquement la photo, le nom, les ingrédients (sans quantités) et le tableau nutritionnel.

## Ajouter un cookie

1. Dans `data/products.js`, copier le bloc du Cookies Matcha et l'adapter (`slug`, textes, `theme`, données).
2. Dupliquer `products/cookies-matcha/` en `products/<nouveau-slug>/` et remplacer `cookies-matcha` par le nouveau slug dans son `index.html` (attribut `data-product`, balise `canonical` et `og:url`). Changer aussi le titre et la description.
3. Générer le QR code vers `https://<domaine>/products/<nouveau-slug>`.

La page d'accueil liste automatiquement tous les cookies déclarés.

## Mise en ligne

Le site est publié avec GitHub Pages depuis la branche `main` de ce dépôt. Chaque modification poussée sur `main` est en ligne en une à deux minutes.

Pour un autre hébergeur :

1. Envoyer tout le dossier (sauf `apercu-cookies-matcha.html`, `apercu-*.png`, `tobe-site.zip` et ce fichier) à la racine du site.
2. Vérifier que `https://<domaine>/products/cookies-matcha` s'ouvre. La plupart des hébergeurs servent automatiquement `index.html` dans le dossier.
3. Scanner le QR code avec plusieurs téléphones avant d'imprimer.

## QR code

- `qr/cookies-matcha.svg` : vectoriel, à utiliser pour l'impression sur l'emballage.
- Il encode une adresse courte (`/m`), ce qui donne un QR code simple (29 × 29 modules) lisible en petit.
- Correction d'erreur moyenne (niveau M), noir sur blanc pour un contraste maximal.
- Taille imprimée : 1,5 cm de côté minimum (2 cm conseillé), en gardant la marge blanche autour.
- Pour un autre cookie : créer un dossier court (ex. `p/`) avec la même redirection que `m/index.html`.
- **Il pointe vers l'adresse GitHub Pages** (`killian3838.github.io/tobe`). Si vous passez à votre propre domaine, il faudra régénérer le QR code avant impression et mettre à jour le `domain` dans `data/products.js` et les balises `canonical`/`og:url`. Les emballages déjà imprimés continueront de fonctionner tant que GitHub Pages reste actif.

## Comment les valeurs nutritionnelles ont été calculées

Elles sont calculées à partir de la recette, avec les valeurs moyennes des tables Ciqual (Anses) et USDA pour chaque ingrédient. On fait l'hypothèse d'une perte d'eau de 10 % à la cuisson (1 060,5 g de pâte donnent environ 954 g de cookies). Les facteurs d'énergie et les arrondis sont ceux du règlement INCO. Une perte de 8 % ou de 12 % ferait varier les valeurs d'environ 2 % (de 495 à 518 kcal).

Le décor de la photo n'est pas dans la recette : un filet de chocolat blanc et des morceaux de chocolat blanc sur le dessus. S'il est ajouté sur les cookies vendus, il faut l'ajouter à la recette et refaire le calcul (plus de sucres et de matières grasses).

Pour un étiquetage définitif, faire confirmer ce calcul avec les fiches techniques réelles des fournisseurs (beurre, chocolat blanc, matcha, poudre à lever), ou par une analyse en laboratoire.

Le pourcentage de matcha (4,2 %) est calculé sur le produit cuit : 40 g pour environ 954 g de cookies.

## Avant publication : points réglementaires à valider

Ces informations relèvent du règlement INCO (UE 1169/2011). À faire valider par la personne responsable de l'étiquetage.

- **Liste des ingrédients** : elle est rangée par ordre de poids décroissant d'après la recette. L'ordre doit être celui du produit fini. Il faut aussi détailler la composition du chocolat blanc et de la poudre à lever d'après les fiches fournisseurs.
- **Pourcentage de matcha** : il est obligatoire, car le matcha figure dans le nom du produit. Le 4,2 % affiché est calculé sur le produit cuit, à confirmer.
- **Soja** : il dépend du chocolat blanc (lécithine de soja ou non).
- **Contaminations croisées** : à indiquer selon l'atelier. Si la variante pistache ou macadamia est produite sur la même ligne, il faut signaler les fruits à coque.
- **Valeurs nutritionnelles** : il s'agit d'un calcul théorique (voir plus haut), à faire confirmer.
- Le texte de la page doit rester cohérent avec l'étiquette physique, qui fait foi.
