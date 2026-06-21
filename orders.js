const API = "http://127.0.0.1:8000";

async function loadOrders(){

    let response =
    await fetch(`${API}/orders`);

    let orders =
    await response.json();

    let box =
    document.getElementById("orders");

    box.innerHTML="";

    orders.forEach(order=>{

        box.innerHTML += `
        <div class="card">

            <h3>${order.product_name}</h3>

            <p>User:
            ${order.username}</p>

            <h4>
            ₹${order.total_price}
            </h4>

        </div>
        `;
    });

}

loadOrders();