
const repasParLegume = {
    tomate: [
    {
        nom: "Pâtes à la sauce tomate",
        prix: "3 500 FCFA",
        image: "t1.jpg"
    },
    {
        nom: "Salade tomate mozzarella",
        prix: "3 000 FCFA",
        image: "t2.jpg"
    },
    {
        nom: "Ratatouille niçoise",
        prix: "3 800 FCFA",
        image: "t3.jpg"
    }
    ],
    courgette: [
    {
        nom: "Gratin de courgettes",
        prix: "4 000 FCFA",
        image: "cou1.jpg"
    },
    {
        nom: "Poêlée de courgettes",
        prix: "3 200 FCFA",
        image: "cou2.jpg"
    },
    ],
    carotte: [
    {
        nom: "Soupe de carottes",
        prix: "2 800 FCFA",
        image: "car1.jpg"
    },
    {
        nom: "Salade de carottes râpées",
        prix: "2 500 FCFA",
        image: "car2.jpg"
    }
    ]
};

const selectLegume = document.getElementById("legumeSelect");
const repasContainer = document.getElementById("repasContainer");

selectLegume.addEventListener("change", function () {
    const legumeChoisi = this.value;
    repasContainer.innerHTML = "";

    if (legumeChoisi === "") {
    return;
    }

    repasParLegume[legumeChoisi].forEach(function (repas) {
    const carte = document.createElement("div");
    carte.classList.add("repas-card");

    carte.innerHTML = `
        <img src="${repas.image}" alt="${repas.nom}">
        <h3>${repas.nom}</h3>
        <p class="prix">${repas.prix}</p>
    `;

    repasContainer.appendChild(carte);
    });
});

