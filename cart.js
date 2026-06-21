const API = "http://127.0.0.1:8000";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadCart() {

    let box = document.getElementById("cartItems");

    box.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        box.innerHTML += `
        <div class="card">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <h4>₹${item.price}</h4>
            <button onclick="removeItem(${index})">
                Remove
            </button>
        </div>
        `;
    });

    box.innerHTML += `
        <h2 style="text-align:center;">
            Total: ₹${total}
        </h2>
    `;
}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}

async function checkout(){

    let username =
    localStorage.getItem("username");

    for(let item of cart){

        await fetch(`${API}/orders`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                username:username,
                product_name:item.name,
                quantity:1,
                total_price:item.price
            })
        });

    }

    localStorage.removeItem("cart");

    alert("Order Placed Successfully");

    window.location.href="orders.html";
}

loadCart();