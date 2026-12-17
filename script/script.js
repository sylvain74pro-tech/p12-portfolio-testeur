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
            "image": "test-logiciel.webp",
            "title": "Tests fonctionnels",
            "text": "Je rédige des scénarios de test et je compare le résultat obtenu au résultat attendu dans un cahier de recette."
        },
        {
            "image": "jira.svg",
            "title": "Gestion des anomalies",
            "text": "Je reproduis les bugs et je décris dans Jira les étapes, le résultat observé et la gravité du problème."
        },
        {
            "image": "strategie-test.webp",
            "title": "Stratégie de test",
            "text": "J’analyse les exigences et les risques pour choisir les fonctionnalités à tester en priorité."
        },
        {
            "image": "cypressio.svg",
            "title": "Automatisation avec Cypress",
            "text": "J’automatise des parcours utilisateurs et je vérifie le comportement du site à chaque étape."
        },
        {
            "image": "tests-api.svg",
            "title": "Tests d’API",
            "text": "Je vérifie les codes HTTP et le contenu des réponses pour les demandes valides et les cas d’erreur."
        },
        {
            "image": "bilan-tests.webp",
            "title": "Bilans de tests",
            "text": "Je synthétise les résultats de la campagne et je signale les anomalies qui peuvent bloquer la mise en ligne."
        },
        {
            "image": "wave.svg",
            "title": "Accessibilité web",
            "text": "Je contrôle les contrastes et la structure des titres avec WAVE, puis je vérifie la navigation au clavier."
        },
        {
            "image": "optimisation-et-debug.webp",
            "title": "Performance et débogage",
            "text": "Je mesure les performances avec PageSpeed Insights, j’optimise les images et je corrige les erreurs de chargement."
        },
        {
            "image": "git-github.svg",
            "title": "Git et GitHub",
            "text": "Je conserve les versions de mon code avec Git et je vérifie les déploiements sur GitHub Pages."
        },
        {
            "image": "html-css.webp",
            "title": "HTML et CSS",
            "text": "J’intègre des maquettes Figma et j’adapte la mise en page aux écrans mobiles et aux ordinateurs."
        },
        {
            "image": "javascript-react.svg",
            "title": "JavaScript et React",
            "text": "Je crée des composants réutilisables et des interfaces interactives comme les galeries et les carrousels."
        },
        {
            "image": "gestion-de-projet.webp",
            "title": "Gestion de projet",
            "text": "Je traduis les besoins en tâches, je définis les priorités et je suis leur avancement sur un tableau Kanban."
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
