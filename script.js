const grid = document.getElementById("emojiGrid");
const search = document.getElementById("search");

let allEmojis = [];

// Dataset Unicode (usato anche da WhatsApp)
fetch("https://unpkg.com/emoji.json@13.1.0/emoji.json")
    .then(res => res.json())
    .then(data => {
        allEmojis = data;
        render(allEmojis);
    });

function render(list) {
    grid.innerHTML = "";
    list.forEach(e => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<div class="emoji">${e.char}</div>`;
        card.onclick = () => openPopup(e);
        grid.appendChild(card);
    });
}

search.addEventListener("input", () => {
    const value = search.value.toLowerCase();
    const filtered = allEmojis.filter(e =>
        e.name.toLowerCase().includes(value)
    );
    render(filtered);
});

function openPopup(e) {
    document.getElementById("popupEmoji").innerText = e.char;
    document.getElementById("popupName").innerText = e.name;
    document.getElementById("popupDesc").innerText =
        "Categoria: " + e.category + 
        (e.keywords.length ? "\nParole chiave: " + e.keywords.join(", ") : "");
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
