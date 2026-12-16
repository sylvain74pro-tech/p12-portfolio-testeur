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

async function loadCards(section) {
    const row = document.querySelector("#" + section + " .row");
    try {
        const response = await fetch("data/" + section + ".json");
        if (!response.ok) throw new Error("HTTP " + response.status);
        const items = await response.json();
        row.replaceChildren(...items.map((item) => createCard(item, section === "portfolio")));
    } catch (error) {
        console.error(section, error);
        row.setAttribute("role", "alert");
        row.textContent = "Chargement impossible. Veuillez actualiser la page.";
    }
}

loadCards("skills");
loadCards("portfolio");
