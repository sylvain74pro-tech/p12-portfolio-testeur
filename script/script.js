const menu = document.getElementById("navbarSupportedContent");

menu.addEventListener("click", (event) => {
    if (event.target.closest("a") && menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    }
});

function createCard(item, project) {
    const column = document.createElement("article");
    column.className = "col-md-6 col-lg-4";

    const card = document.createElement("div");
    card.className = "card h-100 " + (project ? "portfolioContent" : "skillsText");
    const image = document.createElement("img");
    image.className = project ? "card-img-top" : "pt-3";
    image.src = "images/" + item.image;
    // Le titre adjacent identifie déjà le logo ou la capture.
    image.alt = "";

    const body = document.createElement("div");
    body.className = "card-body";
    const title = document.createElement("h3");
    title.className = "card-title h4";
    title.textContent = item.title;
    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = item.text;
    body.append(title, description);

    if (project && item.link?.startsWith("https://")) {
        const link = document.createElement("a");
        link.className = "btn btn-success";
        link.href = item.link;
        link.textContent = "Voir le code de " + item.title;
        body.append(link);
    }

    card.append(image, body);
    column.append(card);
    return column;
}

// Aperçu par double-clic : Chrome bloque fetch() depuis file://.
// Après modification des JSON, exécuter node script/actualiser-apercu.cjs.
const localCards = {
    "skills": [
        {
            "image": "html-css.webp",
            "title": "HTML - CSS",
            "text": "Intégration d’interfaces responsives et accessibles, utilisation de maquettes Figma, développement d’animations CSS"
        },
        {
            "image": "js.webp",
            "title": "JavaScript",
            "text": "Manipulation du DOM, création d’éléments dynamiques, gestion de données de formulaires"
        },
        {
            "image": "react.webp",
            "title": "React",
            "text": "Création d’applications React, création de composants et manipulation de leur état"
        },
        {
            "image": "gestion-de-projet.webp",
            "title": "Gestion de projet",
            "text": "Analyse des besoins du client, définition d’une solution adaptée et planification du projet"
        },
        {
            "image": "optimisation-et-debug.webp",
            "title": "Optimisation et débogage",
            "text": "Correction des anomalies, amélioration du référencement et des performances, mise en ligne du site"
        },
        {
            "image": "test-logiciel.webp",
            "title": "Test",
            "text": "Tests exploratoires, unitaires et d’intégration, définition d’une stratégie de test et rédaction d’un cahier de recette, automatisation de tests E2E et d’API"
        }
    ],
    "portfolio": [
        {
            "image": "projet-booki.webp",
            "title": "Booki",
            "text": "J’ai intégré une page de réservation d’hébergements à partir de maquettes et adapté son affichage aux différents écrans.",
            "link": "https://github.com/sylvain74pro-tech/p03-booki"
        },
        {
            "image": "sophie-bluel.webp",
            "title": "Sophie Bluel – Portfolio d’architecte",
            "text": "J’ai développé un portfolio dynamique pour une architecte d’intérieur en utilisant JavaScript. J’ai intégré une galerie interactive avec des filtres par catégorie, un système de connexion et une interface permettant d’ajouter ou de supprimer des projets grâce à une API REST.",
            "link": "https://github.com/sylvain74pro-tech/P07-Sophie-Bluel"
        },
        {
            "image": "projet-kasa.webp",
            "title": "Kasa",
            "text": "Une application de location immobilière développée avec React. Chaque fiche présente les photos du logement, sa description et ses équipements.",
            "link": "https://github.com/sylvain74pro-tech/projet-8-kasa"
        },
        {
            "image": "accueil-print-it.webp",
            "title": "Print-It",
            "text": "J’ai dynamisé le site d’une imprimerie en développant un carrousel interactif en JavaScript. J’ai mis en place la navigation entre les images, le défilement en boucle et la mise à jour automatique des textes et des indicateurs de position.",
            "link": "https://github.com/sylvain74pro-tech/p06-javascript-print-it"
        }
    ]
};

async function readCards(section) {
    if (location.protocol === "file:") return localCards[section];
    const response = await fetch("data/" + section + ".json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
}

async function loadCards(section) {
    const row = document.querySelector("#" + section + " .row");
    try {
        const items = await readCards(section);
        row.replaceChildren(...items.map((item) => createCard(item, section === "portfolio")));
    } catch (error) {
        console.error(section, error);
        row.setAttribute("role", "alert");
        row.textContent = "Chargement impossible. Veuillez actualiser la page.";
    }
}

loadCards("skills");
loadCards("portfolio");
