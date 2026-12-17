
const form = document.getElementById("loginForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;

        if (username === "rafli" && password === "12345") {
            alert("Login berhasil!");

            sessionStorage.setItem("login", "berhasil");

            window.location.href = "dashboard.html";
        } else {
            document.getElementById("pesan").innerHTML =
                "Username atau password salah!";
        }
    });
}
