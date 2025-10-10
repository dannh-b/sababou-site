let produits = [];

function ajouterProduit() {
  const nom = document.getElementById("nom").value.trim();
  const quantite = parseInt(document.getElementById("quantite").value);
  const prix = parseInt(document.getElementById("prix").value);

  if (!nom || isNaN(quantite) || isNaN(prix) || quantite <= 0 || prix <= 0) {
    alert("Veuillez remplir correctement tous les champs !");
    return;
  }

  const produit = {
    nom,
    quantite,
    prix,
    total: quantite * prix
  };

  produits.push(produit);
  afficherProduits();
  calculerTotalGlobal();

  document.getElementById("nom").value = "";
  document.getElementById("quantite").value = "";
  document.getElementById("prix").value = "";
}

function afficherProduits() {
  const tbody = document.querySelector("#tableauStock tbody");
  tbody.innerHTML = "";

  produits.forEach((p, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.nom}</td>
      <td>${p.quantite}</td>
      <td>${p.prix.toLocaleString()} FCFA</td>
      <td>${p.total.toLocaleString()} FCFA</td>
      <td><button onclick="supprimerProduit(${index})">Supprimer</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function supprimerProduit(index) {
  produits.splice(index, 1);
  afficherProduits();
  calculerTotalGlobal();
}

function calculerTotalGlobal() {
  const total = produits.reduce((s, p) => s + p.total, 0);
  document.getElementById("totalGlobal").textContent = `Total général : ${total.toLocaleString()} FCFA`;
}