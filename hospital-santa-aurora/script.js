document.addEventListener("DOMContentLoaded", () => {

    console.log("Hospital Santa Aurora iniciado...");

    /* Efeito de entrada */

    document.body.classList.add("carregado");

    /* Pequeno efeito ao passar pelos links */

    const links = document.querySelectorAll("nav a");

    links.forEach(link => {

        link.addEventListener("mouseenter", () => {

            console.log(
                "Acessando: " + link.textContent.trim()
            );

        });

    });

});
document.addEventListener("DOMContentLoaded", function () {

    console.log("Hospital Santa Aurora iniciado...");

    /*
    =====================================
    GLITCH ALEATÓRIO
    =====================================
    */

    const glitch = document.querySelector(".glitch-screen");

    function ativarGlitch() {

        if (!glitch) return;

        glitch.classList.add("ativo");

        setTimeout(function () {

            glitch.classList.remove("ativo");

        }, 300);
    }

    function glitchAleatorio() {

        const tempo =
            Math.random() * 10000 + 5000;

        setTimeout(function () {

            ativarGlitch();

            glitchAleatorio();

        }, tempo);
    }

    glitchAleatorio();


    /*
    =====================================
    JUMPSCARE
    =====================================
    */

    const jumpscare =
        document.querySelector(".jumpscare");

    function susto() {

        if (!jumpscare) return;

        jumpscare.classList.add("ativo");

        setTimeout(function () {

            jumpscare.classList.remove("ativo");

        }, 800);

    }


    /*
    =====================================
    PRIMEIRO SUSTO
    =====================================
    */

    setTimeout(function () {

        if (Math.random() > 0.5) {
            susto();
        }

    }, 7000);


    /*
    =====================================
    CLIQUE NO MAPA
    =====================================
    */

    const locais =
        document.querySelectorAll(".local");

    locais.forEach(function (local) {

        local.addEventListener("click", function () {

            local.style.animation =
                "cardTremor .2s";

            setTimeout(function () {

                local.style.animation = "";

            }, 300);

        });

    });


    /*
    =====================================
    MOVIMENTO DO MOUSE
    =====================================
    */

    document.addEventListener("mousemove", function (evento) {

        const olhos =
            document.querySelector(".olhos");

        if (!olhos) return;

        const x =
            (evento.clientX / window.innerWidth - .5) * 12;

        const y =
            (evento.clientY / window.innerHeight - .5) * 8;

        olhos.style.transform =
            `translate(${x}px, ${y}px)`;

    });

});