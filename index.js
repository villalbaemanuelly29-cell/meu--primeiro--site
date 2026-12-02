
/* MENU MOBILE */

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {

    menu.classList.toggle("aberto");

    const aberto = menu.classList.contains("aberto");

    menuBtn.setAttribute("aria-expanded", aberto);
    menuBtn.textContent = aberto ? "✕" : "☰";

});

/* FECHAR MENU AO CLICAR EM UM LINK */

const links = document.querySelectorAll("nav a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("aberto");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");

    });

});

/* ANIMAÇÃO DOS ELEMENTOS AO ROLAR A PÁGINA */

const elementos = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("ativo");

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(function (elemento) {

    observador.observe(elemento);

});

/* BOTÃO VOLTAR AO TOPO */

const botaoTopo = document.getElementById("topo");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        botaoTopo.style.display = "block";

    } else {

        botaoTopo.style.display = "none";

    }

});

botaoTopo.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
