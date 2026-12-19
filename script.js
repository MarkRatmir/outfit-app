const wardrobe = [
    {
        name: "T-shirt",
        category: "top",
        warmth: 1,
    },
    {
        name: "Wool sweater",
        category: "top",
        warmth: 3,
    },
    {
        name: "Jeans",
        category: "bottom",
        warmth: 2,
    },
    {
        name: "Shorts",
        category: "bottom",
        warmth: 1,
    },
    {
        name: "Sneakers",
        category: "shoes",
        warmth: 1,
    },
    {
        name: "Winter boots",
        category: "shoes",
        warmth: 3,
    },
    {
        name: "Rain jacket",
        category: "outerwear",
        warmth: 2,
    },
    {
        name: "Winter coat",
        category: "outerwear",
        warmth: 3,
    },
];

function renderWardrobe(clothesarray) {

    const list = document.getElementById("wardrobe");
    const fragment = document.createDocumentFragment();


    for(let item of clothesarray) {
        const li = document.createElement("li");
        li.textContent = `${item.name} — ${item.category} [warmth: ${item.warmth}]`;
        fragment.appendChild(li);
    }

    list.replaceChildren(fragment);
}

renderWardrobe(wardrobe);