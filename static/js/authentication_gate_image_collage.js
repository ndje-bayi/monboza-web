
function random(min, max) {
    return Math.random() * (max - min) + min;
}

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

const blackProfiles = [
    "photo-1531123897727-8f129e1688ce",
    "photo-1534528741775-53994a69daeb",
    "photo-1508214751196-bcfd4ca60f91",
    "photo-1530785602389-07594beb8b73",
    "photo-1785698549544-2bb421b9fee7"
];

const otherProfiles = [
    "photo-1500648767791-00dcc994a43e",
    "photo-1506794778202-cad84cf45f1d",
    "photo-1544005313-94ddf0286df2",
    "photo-1504593811423-6dd665756598",
    "photo-1535713875002-d1d0cf377fde",
    "photo-1524504388940-b1c1722653e1",
    "photo-1517841905240-472988babdf9",
    "photo-1507003211169-0a1dd7228f2d",
    "photo-1787057856849-fb849d01f9ad",
    "photo-1660669996485-f4713e9c8f01"
];

const agriculturalProducts = [
    {
        name: "Fresh Tomatoes",
        image: "photo-1546094096-0df4bcaaa337"
    },
    {
        name: "Bananas",
        image: "photo-1571771894821-ce9b6c11b08e"
    },
    {
        name: "Sweet Corn",
        image: "photo-1551754655-cd27e38d2076"
    },
    {
        name: "Fresh Vegetables",
        image: "photo-1540420773420-3366772f4999"
    },
    {
        name: "Pineapples",
        image: "photo-1550258987-190a2d41a8ba"
    },
    {
        name: "Fresh Fruits",
        image: "photo-1619566636858-adf3ef46400b"
    },
    {
        name: "Watermelon",
        image: "photo-1563114773-84221bd62daa"
    },
    {
        name: "Avocados",
        image: "photo-1523049673857-eb18f1d7b578"
    },
    {
        name: "Potatoes",
        image: "photo-1518977676601-b53f82aba655"
    },
    {
        name: "Red Peppers",
        image: "photo-1563565375-f3fdfdbefa83"
    },
    {
        name: "Strawberries",
        image: "photo-1464965911861-746a04b4bca6"
    },
    {
        name: "Carrots",
        image: "photo-1445282768818-728615cc910a"
    },
    {
        name: "Green Apples",
        image: "photo-1560806887-1e4cd0b6cbd6"
    },
    {
        name: "Mangoes",
        image: "photo-1553279768-865429fa0078"
    },
    {
        name: "Cassava",
        image: "photo-1764143914716-3524db64940e"
    },
    {
        name: "Cassava",
        image: "photo-1754086988444-b5a47a12939e"
    },
    {
        name: "Plantains",
        image: "photo-1774125364917-5980fa2fba54"
    },
    {
        name: "Pigs",
        image: "photo-1655307550020-3eb7efdef723"
    },
    {
        name: "Chickens",
        image: "photo-1630090374791-c9eb7bab3935"
    },
    {
        name: "Goats",
        image: "photo-1622837699015-9a4cb8b7a94b"
    }
    
];

function generateProfiles() {

    const container = document.getElementById("profileLayer");

    container.innerHTML = "";

    const guaranteedBlackProfile = randomItem(blackProfiles);

    const selectedProfiles = [
        guaranteedBlackProfile,
        ...shuffle(otherProfiles).slice(0, 2),
        ...shuffle(blackProfiles.filter(p => p !== guaranteedBlackProfile)).slice(0, 2)
    ];

    const profiles = shuffle(selectedProfiles);

    const positions = [
        { x: "-75px", y: "-48px" },
        { x: "48px", y: "-65px" },
        { x: "0px", y: "0px" },
        { x: "-65px", y: "58px" },
        { x: "65px", y: "58px" }
    ];

    profiles.forEach((image, index) => {

        const position = positions[index];

        const profile = document.createElement("div");

        profile.className = "profile";

        profile.style.setProperty("--x", position.x);
        profile.style.setProperty("--y", position.y);

        profile.style.setProperty(
            "--size",
            index === 2 ? "120px" : `${random(85, 105)}px`
        );

        profile.style.setProperty(
            "--rotation",
            `${random(-12, 12)}deg`
        );

        // Give each profile a different stacking order
        profile.style.zIndex = index === 2 ? 10 : index + 1;

        const img = document.createElement("img");

        img.src =
            `https://images.unsplash.com/${image}?w=300&h=300&fit=crop&crop=faces&auto=format`;

        img.alt = "Community member";

        img.loading = "eager";

        profile.appendChild(img);

        container.appendChild(profile);
    });
}

const cardPositions = [
    { x: 28, y: 16 },
    { x: 50, y: 13 },
    { x: 75, y: 18 },

    { x: 20, y: 47 },
    { x: 80, y: 50},

    { x: 23, y: 78 },
    { x: 50, y: 85 },
    { x: 73, y: 82 }
];

function generateProducts() {

    const container = document.getElementById("productLayer");

    container.innerHTML = "";

    const selectedProducts = shuffle(agriculturalProducts).slice(0, 8);

    selectedProducts.forEach((product, index) => {

        const position = cardPositions[index];

        const card = document.createElement("div");

        card.className = "product-card";

        const x = position.x + random(-2, 2);
        const y = position.y + random(-2, 2);

        card.style.left = `${position.x}%`;
        card.style.top = `${position.y}%`;

        card.style.setProperty(
            "--rotation",
            `${random(-13, 13)}deg`
        );

        card.style.setProperty(
            "--duration",
            `${random(3, 5)}s`
        );

        card.style.setProperty(
            "--delay",
            `${random(0, 2)}s`
        );

        const img = document.createElement("img");

        img.src =
            `https://images.unsplash.com/${product.image}?w=400&auto=format&fit=crop&q=85`;

        img.alt = product.name;

        img.loading = "lazy";

        const name = document.createElement("span");

        name.className = "product-name";

        name.textContent = product.name;

        card.append(img, name);

        container.appendChild(card);
    });
}

function initializeCollage() {

    generateProfiles();

    generateProducts();

}

document.addEventListener("DOMContentLoaded", initializeCollage);
