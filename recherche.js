const formulaire = document.querySelector("#recherche form");
const champRecherche = document.getElementById("champ-recherche");
const listeEtudiants = document.querySelector("#etudiants .grille");

// Liste des étudiants
let etudiants = [];

// Fonction de recherche
function recherche_Etudiant(liste, element) {
  element = element.trim().toLowerCase();

  return liste.filter(
    ({ nom, prenom, filiere }) =>
      nom.toLowerCase() == element ||
      prenom.toLowerCase() == element ||
      filiere.toLowerCase() == element,
  );
}

// Fonction d'affichage
function afficherEtudiants(liste) {
  listeEtudiants.innerHTML = "";

  if (liste.length === 0) {
    listeEtudiants.textContent = "Aucun étudiant trouvé.";
    return;
  }

  liste.forEach((etudiant) => {
    const article = document.createElement("article");

    const titre = document.createElement("h3");
    titre.textContent = etudiant.prenom + " " + etudiant.nom;

    const email = document.createElement("p");
    email.textContent = "Email : " + etudiant.email;

    const filiere = document.createElement("p");
    filiere.textContent = "Filière : " + etudiant.filiere;

    const niveau = document.createElement("p");
    niveau.textContent = "Niveau : " + etudiant.niveau;

    const note = document.createElement("p");
    note.textContent = "Note : " + etudiant.note;

    article.appendChild(titre);
    article.appendChild(email);
    article.appendChild(filiere);
    article.appendChild(niveau);
    article.appendChild(note);

    listeEtudiants.appendChild(article);
  });
}

// Chargement des étudiants depuis le fichier JSON
async function chargerEtudiants() {
  try {
    const reponse = await fetch("./data/etudiants.json");

    if (!reponse.ok) {
      throw new Error("Erreur HTTP : " + reponse.status);
    }

    etudiants = await reponse.json();


    afficherEtudiants(etudiants);
  } catch (erreur) {
    console.error("Erreur de chargement :", erreur);
    listeEtudiants.textContent =
      "Erreur : impossible de charger les étudiants.";
  }
}

// Recherche au clic sur le bouton
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const element = champRecherche.value;

  const resultats = recherche_Etudiant(etudiants, element);

  afficherEtudiants(resultats);
});

// Chargement initial
chargerEtudiants();
