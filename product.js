let qty = 1;

function increase() {
    qty++;
    document.getElementById("qty").innerText = qty;
}

function decrease() {
    if (qty > 1) {
        qty--;
        document.getElementById("qty").innerText = qty;
    }
}

// Product Data
const products = {
    1: {
        title: "Midnight Reserve",
        tag: "Dark Chocolate • 85% Cocoa",
        price: "$45.00",
        desc: "A bold and intense dark chocolate with rich cocoa notes and smooth finish.",
        image: "./OIP.jpg"
    },
    2: {
        title: "Golden Truffle Collection",
        tag: "Milk Chocolate • Truffle",
        price: "$65.00",
        desc: "Luxury truffles with creamy texture and golden elegance.",
        image: "./chocolate drop.jpg"
    },
    3: {
        title: "Cacao Noir",
        tag: "Dark Chocolate • Premium",
        price: "$38.00",
        desc: "Deep and intense cacao crafted for true chocolate lovers.",
        image: "./chocolates-491165_1280.jpg"
    }
};

// Get ID from URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Load product
const product = products[id];

if (product) {
    document.getElementById("title").innerText = product.title;
    document.getElementById("tag").innerText = product.tag;
    document.getElementById("price").innerText = product.price;
    document.getElementById("desc").innerText = product.desc;
    document.getElementById("image").src = product.image;

    // Update page title
    document.getElementById("page-title").innerText = product.title + " | Velour Chocolate";
}