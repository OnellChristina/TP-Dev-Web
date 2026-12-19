const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");

bouton.addEventListener("click", function() {

    body.classList.toggle("sombre");

    if (body.classList.contains("sombre")) {
        bouton.textContent = "🌙 Mode sombre";
    } else {
        bouton.textContent = "☀️ Mode clair";
    }

});