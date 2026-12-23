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

  console.log(suggestOutfit(wardrobe, temperature));
})

function toLevel(tempC) {

    let warmthlvl;

    if (tempC < 5) {
    warmthlvl = 3;
  } else if (tempC <= 15) {
    warmthlvl = 2;
  } else {
    warmthlvl = 1;
  }

  return warmthlvl;
}

function suggestOutfit(wardrobe, tempC) {
    let warmthLevel = toLevel(tempC);

    let tops = wardrobe.filter((item) => item.category === "top");
    if (tops.length === 0) {
        return { top: null };
    }

    let bestTop = tops.reduce((best, item) => {
        let currentDiff = Math.abs(item.warmth - warmthLevel);
        let bestDiff = Math.abs(best.warmth - warmthLevel);

        if (currentDiff < bestDiff) {
            return item;
        }
        if (currentDiff === bestDiff && item.warmth > best.warmth) {
            return item;
        }
        return best;
    });

    return { top: bestTop };
}