let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");
let message = document.getElementById("message");
let container = document.querySelector(".buttons");
let minion = document.getElementById("minion");


let intentos = 0;
let tamaño = 1;

noBtn.addEventListener("mouseenter", function () {

    intentos++;

    // Reducir tamaño gradualmente
    tamaño -= 0.15;
    noBtn.style.transform = "scale(" + tamaño + ")";

    // Obtener tamaño del contenedor
    let maxX = container.clientWidth - noBtn.offsetWidth;
    let maxY = container.clientHeight - noBtn.offsetHeight;

    // Posición aleatoria dentro del contenedor
    let randomX = Math.random() * maxX;
    let randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    // Desaparece exactamente en el intento 5
    if (intentos === 5) {
        noBtn.style.display = "none";
    }
});

yesBtn.addEventListener("click", function () {
     // Cambiar imagen a minion bailando
    minion.src = "minionlove.gif";

    message.innerHTML = "YEYYY 💖 Sabía que dirías que sí 😌✨";

    // Opcional: ocultar botón No
    noBtn.style.display = "none";
});
