/* ==========================================================
   UrbanWear - Boutique de vêtements
   Code JavaScript basé uniquement sur le cours :
   fonctions, objets personnalisés (this / new), tableaux,
   boucles for, if/else, opérateur ternaire, boîtes de dialogue
   (alert, confirm), window.open, document.write, getElementById,
   objets String / Math / Date, split / join.
   ========================================================== */

/* ---------- Objet personnalisé "produit" ---------- */
// "tailles" est un tableau : les tailles proposées pour l'article
function produit(nom, prix, image, description, tailles)
{
  this.nom = nom;
  this.prix = prix;
  this.image = image;
  this.description = description;
  this.tailles = tailles;
}

/* ---------- Tableau des produits (Méthode 3 du cours) ---------- */
var produits = [
  new produit("T-shirt en coton", 35, "images/tshirt.png",
              "T-shirt col rond en coton épais, coupe droite et couleur terracotta.",
              ["S", "M", "L", "XL"]),
  new produit("Jean slim bleu", 120, "images/jean.png",
              "Jean stretch coupe slim, taille mi-haute, fermeture à boutons.",
              ["38", "40", "42", "44"]),
  new produit("Sweat à capuche", 95, "images/sweat.png",
              "Sweat molletonné vert olive avec capuche, cordons et poche kangourou.",
              ["S", "M", "L", "XL"]),
  new produit("Robe d'été évasée", 110, "images/robe.png",
              "Robe à bretelles légère, taille marquée et jupe évasée pour les beaux jours.",
              ["S", "M", "L"]),
  new produit("Veste en toile", 210, "images/veste.png",
              "Veste couleur camel avec col chemise, quatre boutons et deux poches plaquées.",
              ["S", "M", "L", "XL"]),
  new produit("Casquette bleue", 30, "images/casquette.png",
              "Casquette six panneaux en coton avec visière courbée et bouton doré.",
              ["Unique"])
];

/* ---------- Objet personnalisé "client" (profil) ---------- */
function client(civilite, prenom, nom, email, tel, adresse, ville, style)
{
  this.civilite = civilite;
  this.prenom = prenom;
  this.nom = nom;
  this.email = email;
  this.tel = tel;
  this.adresse = adresse;
  this.ville = ville;
  this.style = style;
}

/* ---------- Variables globales ---------- */
var profil = null;   // le profil du client (null tant qu'il n'est pas enregistré)
var TVA = 19;        // taux de TVA en %
var SEUIL = 150;     // livraison offerte à partir de ce montant (en DT)
var jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
var mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet",
            "août", "septembre", "octobre", "novembre", "décembre"];

/* ---------- Mise en forme d'un montant : 35 -> "35.00 DT" ---------- */
function formater(n)
{
  var s = String(Math.round(n * 100) / 100);
  var pos = s.indexOf(".");
  if (pos == -1)
  {
    s = s + ".00";
  }
  else if (s.length - pos == 2)
  {
    s = s + "0";
  }
  return s + " DT";
}

/* ---------- Affichage des cartes produits ---------- */
function afficherProduits()
{
  for (var i = 0; i < produits.length; i++)
  {
    document.write('<section class="carte" id="p' + i + '">');
    // l'image est cliquable : onclick appelle la fonction acheter()
    document.write('<div class="vitrine"><img src="' + produits[i].image + '" alt="' + produits[i].nom + '" title="Cliquez sur l\'image pour acheter" width="280" height="280" onclick="acheter(' + i + ')"></div>');
    document.write('<div class="infos">');
    document.write('<h2>' + produits[i].nom + '</h2>');
    document.write('<p class="desc">' + produits[i].description + '</p>');
    document.write('<p class="prix">' + formater(produits[i].prix) + '</p>');

    // liste déroulante des tailles, construite avec une boucle for
    document.write('<div class="choix">');
    document.write('<label for="taille' + i + '">Taille :</label> ');
    document.write('<select id="taille' + i + '" name="taille' + i + '">');
    for (var j = 0; j < produits[i].tailles.length; j++)
    {
      document.write('<option value="' + produits[i].tailles[j] + '">' + produits[i].tailles[j] + '</option>');
    }
    document.write('</select> ');
    document.write('<label for="qte' + i + '">Quantité :</label> ');
    document.write('<input type="number" id="qte' + i + '" name="qte' + i + '" min="1" max="10" step="1" value="1">');
    document.write('</div>');

    document.write('<input type="button" class="bouton" value="Acheter" onclick="acheter(' + i + ')">');
    document.write('</div>');
    document.write('</section>');
  }
}

/* ---------- Petites fonctions utiles (split / join du cours) ---------- */
// vrai si la chaîne est vide ou ne contient que des espaces
function vide(s)
{
  return s.split(" ").join("") == "";
}
// neutralise les "<" saisis par l'utilisateur
function nettoyer(s)
{
  return s.split("<").join("&lt;");
}

/* ---------- Enregistrement du profil client ---------- */
function enregistrerProfil()
{
  var civilite = document.getElementById("civM").checked ? "Monsieur" : "Madame";
  var prenom = document.getElementById("prenom").value;
  var nom = document.getElementById("nom").value;
  var email = document.getElementById("email").value;
  var tel = document.getElementById("tel").value;
  var adresse = document.getElementById("adresse").value;
  var ville = document.getElementById("ville").value;
  var style = document.getElementById("style").value;

  // vérifications
  if (vide(prenom) || vide(nom))
  {
    alert("Veuillez saisir votre prénom et votre nom.");
    return;
  }
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1)
  {
    alert("Adresse email invalide (exemple : nom@mail.com).");
    return;
  }
  var chiffres = tel.split(" ").join("");   // on enlève les espaces du numéro
  if (chiffres.length != 8 || isNaN(Number(chiffres)))
  {
    alert("Numéro de téléphone invalide : 8 chiffres attendus (exemple : 55 123 456).");
    return;
  }
  if (vide(adresse))
  {
    alert("Veuillez saisir votre adresse de livraison.");
    return;
  }

  // création de l'objet client
  profil = new client(civilite, nettoyer(prenom), nettoyer(nom), nettoyer(email),
                      nettoyer(tel), nettoyer(adresse), ville, style);

  // on change la classe des deux messages (document.getElementById(...).className)
  document.getElementById("etatNon").className = "cache";
  document.getElementById("etatOui").className = "ok";

  alert("Profil enregistré. Bienvenue " + civilite + " " + prenom + " !");
}

/* ---------- Bouton "Annuler" : on oublie le profil ---------- */
function effacerProfil()
{
  profil = null;
  document.getElementById("etatNon").className = "attente";
  document.getElementById("etatOui").className = "cache";
}

/* ---------- Clic sur "Acheter" ---------- */
function acheter(i)
{
  var p = produits[i];

  // lecture de la quantité saisie (getElementById + conversion Number)
  var qte = Number(document.getElementById("qte" + i).value);
  // lecture de la taille choisie
  var taille = document.getElementById("taille" + i).value;

  if (isNaN(qte) || qte < 1 || qte > 10 || qte != Math.floor(qte))
  {
    alert("Quantité invalide : entrez un nombre entier entre 1 et 10.");
    return;
  }

  // le profil client doit être enregistré
  if (profil == null)
  {
    alert("Veuillez d'abord remplir et enregistrer votre profil client (formulaire « Profil du client »).");
    return;
  }

  // confirmation de l'achat
  var ok = confirm("Acheter " + qte + " x " + p.nom + " (taille " + taille + ") ?");
  if (ok)
  {
    afficherFacture(p, qte, taille, profil);
  }
  else
  {
    alert("Achat annulé.");
  }
}

/* ---------- Affichage de la facture ---------- */
function afficherFacture(p, qte, taille, c)
{
  // date et numéro de facture (objet Date)
  var d = new Date();
  var t = String(d.getTime());
  var numero = "UW-" + d.getFullYear() + "-" + t.substring(t.length - 5);

  var h = d.getHours();
  var mn = d.getMinutes();
  if (h < 10) { h = "0" + h; }
  if (mn < 10) { mn = "0" + mn; }
  var dateTexte = jours[d.getDay()] + " " + d.getDate() + " " + mois[d.getMonth()]
                  + " " + d.getFullYear() + " à " + h + "h" + mn;

  // calculs
  var ht = p.prix * qte;
  var montantTva = Math.round(ht * TVA) / 100;
  var ttc = ht + montantTva;
  var livraison = (ht >= SEUIL) ? "Livraison offerte (commande supérieure à " + SEUIL + " DT)"
                                : "Livraison offerte à partir de " + SEUIL + " DT d'achat";

  // ouverture d'une nouvelle fenêtre (window.open) pour la facture
  var f = window.open("", "facture",
          "width=720,height=860,toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=yes,resizable=yes");
  if (f == null)
  {
    alert("La fenêtre de la facture a été bloquée : autorisez les pop-up pour ce site puis recommencez.");
    return;
  }

  // écriture de la facture dans la nouvelle fenêtre
  f.document.write('<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">');
  f.document.write('<title>Facture ' + numero + '</title>');
  f.document.write('<link rel="stylesheet" href="css/style.css"></head><body>');

  f.document.write('<header><h1 class="logo">Urban<span>Wear</span></h1><p class="slogan">Facture</p></header>');

  f.document.write('<section class="facture">');
  f.document.write('<h2>Facture N° ' + numero + '</h2>');
  f.document.write('<p><b>Date :</b> ' + dateTexte + '</p>');
  f.document.write('<p><b>Client :</b> ' + c.civilite + ' ' + c.prenom + ' ' + c.nom + '<br>');
  f.document.write('<b>Email :</b> ' + c.email + '<br>');
  f.document.write('<b>Tél :</b> ' + c.tel + '<br>');
  f.document.write('<b>Livraison :</b> ' + c.adresse + ', ' + c.ville + '<br>');
  f.document.write('<b>Style :</b> ' + c.style + '</p>');

  f.document.write('<table border="1" bordercolor="#d8cbb8" cellspacing="0" cellpadding="10" width="100%">');
  f.document.write('<caption>Détail de la commande</caption>');
  f.document.write('<thead><tr><th>Désignation</th><th>Taille</th><th>Prix unitaire</th><th>Quantité</th><th>Total</th></tr></thead>');
  f.document.write('<tbody><tr>');
  f.document.write('<td>' + p.nom + '</td>');
  f.document.write('<td align="center">' + taille + '</td>');
  f.document.write('<td align="right">' + formater(p.prix) + '</td>');
  f.document.write('<td align="center">' + qte + '</td>');
  f.document.write('<td align="right">' + formater(ht) + '</td>');
  f.document.write('</tr></tbody>');
  f.document.write('<tfoot>');
  f.document.write('<tr><td colspan="4" align="right">Total HT</td><td align="right">' + formater(ht) + '</td></tr>');
  f.document.write('<tr><td colspan="4" align="right">TVA (' + TVA + ' %)</td><td align="right">' + formater(montantTva) + '</td></tr>');
  f.document.write('<tr class="total"><td colspan="4" align="right">Total TTC</td><td align="right">' + formater(ttc) + '</td></tr>');
  f.document.write('</tfoot></table>');

  f.document.write('<p class="note">' + livraison + '</p>');
  f.document.write('<p>Merci pour votre achat ' + c.prenom + ' <span class="coeur">&hearts;</span></p>');
  // bouton qui ferme la fenêtre (window.close, comme dans le cours)
  f.document.write('<input type="button" class="bouton" value="Fermer la facture" onclick="window.close()">');
  f.document.write('</section>');

  f.document.write('<footer><p>&copy; 2026 - Créé avec <span class="coeur">&hearts;</span> par UrbanWear</p></footer>');
  f.document.write('</body></html>');
  f.document.close();
}
