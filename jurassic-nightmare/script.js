document.addEventListener("DOMContentLoaded", function () {

    console.log("Jurassic Nightmare iniciado...");


    /*
    =====================================
    GLITCH ALEATÓRIO
    =====================================
    */

    const glitch =
        document.querySelector(".glitch");

    function ativarGlitch() {

        if (!glitch) return;

        glitch.classList.add("ativo");

        setTimeout(function () {

            glitch.classList.remove("ativo");

        }, 350);
    }

    function glitchAleatorio() {

        const tempo =
            Math.random() * 9000 + 5000;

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
        document.getElementById("jumpscare");

    function ativarSusto() {

        if (!jumpscare) return;

        jumpscare.classList.add("ativo");

        setTimeout(function () {

            jumpscare.classList.remove("ativo");

        }, 900);
    }


    /*
    =====================================
    SUSTO ALEATÓRIO
    =====================================
    */

   function loopSusto() {

    // Entre 2 e 6 segundos
    const tempo = Math.random() * 4000 + 2000;

    setTimeout(function () {

        if (Math.random() > 0.5) {
            ativarSusto();
        }

        loopSusto();

    }, tempo);
}

loopSusto();


    /*
    =====================================
    BOTÃO DO TRAILER
    =====================================
    */

    const botao =
        document.getElementById("playTrailer");

    if (botao) {

        botao.addEventListener("click", function () {

            ativarGlitch();

            alert(
                "Aqui você poderá colocar o vídeo/trailer do seu jogo."
            );

        });

    }


    /*
    =====================================
    EFEITO NOS LINKS
    =====================================
    */

    const links =
        document.querySelectorAll("nav a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            ativarGlitch();

        });

    });


    /*
    =====================================
    EFEITO NAS FOTOS
    =====================================
    */

    const fotos =
        document.querySelectorAll(".foto");

    fotos.forEach(function (foto) {

        foto.addEventListener("click", function () {

            ativarGlitch();

            foto.style.filter =
                "brightness(1.5)";

            setTimeout(function () {

                foto.style.filter = "";

            }, 500);

        });

    });

});
function iniciarJogo() {
    window.location.href = "jogo.html";
}
const som = document.getElementById("somTerror");
const botaoSom = document.getElementById("botaoSom");

let somLigado = false;

botaoSom.addEventListener("click", function () {

    if (!somLigado) {

        som.volume = 0.35;

        som.play();

        botaoSom.innerHTML = "🔊";
        somLigado = true;

    } else {

        som.pause();

        botaoSom.innerHTML = "🔇";
        somLigado = false;

    }

});