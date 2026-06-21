const API = "http://127.0.0.1:8000";

async function register() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    let response = await fetch(`${API}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password,
            role
        })
    });

    let data = await response.json();

    alert(data.message);

    window.location.href = "login.html";
}

async function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let response = await fetch(`${API}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password,
            role: "user"
        })
    });

    let data = await response.json();

    if(response.ok){

        localStorage.setItem("username", username);
        localStorage.setItem("role", data.role);

        if(data.role === "admin"){
            window.location.href = "admin.html";
        }else{
            window.location.href = "index.html";
        }

    }else{
        alert(data.detail);
    }
}