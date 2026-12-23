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

const tempInput = document.querySelector("#temperature");
const suggestBtn = document.querySelector("#suggest-outfit");
const resultDiv = document.querySelector("#result");

suggestBtn.addEventListener("click", () => {
    const rawValue = tempInput.value.trim();

    if (rawValue === "") {
        resultDiv.textContent = "Please enter a temperature first.";
        return;
    }

    const temperature = Number(rawValue);

    if (Number.isNaN(temperature) || temperature < -40 || temperature > 40) {
        resultDiv.textContent = 'Temperature must be between -40 and 40.';
        return;
  }

  let suggestedOutfit = suggestOutfit(wardrobe, temperature);
  showOutfit(suggestedOutfit);
})

function toLevel(tempC) {
    if (tempC < 5) return 3;
    if (tempC <= 15) return 2;
    return 1;
}

function pickBest(items, level) {
    if (items.length === 0) return null;                
    return items.reduce((best, item) => {                 
        const diff = Math.abs(item.warmth - level);       
        const bestDiff = Math.abs(best.warmth - level);   
        if (diff < bestDiff) return item;
        if (diff === bestDiff && item.warmth > best.warmth) return item;
        return best;
    });
}

function suggestOutfit(wardrobe, tempC) {
    const level = toLevel(tempC);
    const pick = (category) =>
        pickBest(wardrobe.filter((item) => item.category === category), level);
    return {
        top: pick("top"),
        bottom: pick("bottom"),
        shoes: pick("shoes"),
        outerwear: level === 1 ? null : pick("outerwear"),
    };
}

function showOutfit(outfit) {
    const list = document.createElement("ul");
    for (const [category, item] of Object.entries(outfit)) {
        if (item === null) continue;
        const li = document.createElement("li");
        li.textContent = `${category}: ${item.name}`;
        list.appendChild(li);
    }
    resultDiv.replaceChildren(list);
}