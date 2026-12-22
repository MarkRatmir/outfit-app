let wardrobe = [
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
        const button = document.createElement("button");

        button.textContent = "Remove";
        li.textContent = `${item.name} — ${item.category} [warmth: ${item.warmth}]`;

        li.appendChild(button);
        button.addEventListener("click", () => {
            wardrobe = wardrobe.filter((candidate) => candidate !== item);
            renderWardrobe(wardrobe);
        })

        fragment.appendChild(li);
    }

    list.replaceChildren(fragment);
}

const form = document.querySelector("#clothing-item-form");

function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(form);
    const itemName = data.get("itemname");
    const category = data.get("item-category");
    const warmth = data.get("warmth");

    const newItem = {
        name: itemName,
        category: category,
        warmth: Number(warmth),
    };

    wardrobe.push(newItem);
    renderWardrobe(wardrobe);
    form.reset();
} 

if (form) {
    form.addEventListener("submit", handleSubmit)
}

renderWardrobe(wardrobe);