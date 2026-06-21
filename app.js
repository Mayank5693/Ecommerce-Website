const API = "http://127.0.0.1:8000";

async function loadProducts(){

    let response =
    await fetch(`${API}/products`);

    let products =
    await response.json();

    let box =
    document.getElementById("products");

    box.innerHTML="";

    products.forEach(product=>{

        box.innerHTML += `
        <div class="card">

            <h2>${product.name}</h2>

            <p>${product.description}</p>

            <h3>₹${product.price}</h3>

            <button onclick='addToCart(
                ${JSON.stringify(product)}
            )'>
                Add To Cart
            </button>

        </div>
        `;

    });
}

function addToCart(product){

    let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Added To Cart");
}

loadProducts();