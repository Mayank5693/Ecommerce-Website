const API = "http://127.0.0.1:8000";

async function addProduct() {

    let name = document.getElementById("name").value;
    let description = document.getElementById("description").value;
    let price = document.getElementById("price").value;

    let response = await fetch(`${API}/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            description,
            price: Number(price)
        })
    });

    let data = await response.json();

    alert(data.message);

}