function iniciarJogo() {
    const jumpscare = document.getElementById("jumpscare");
    if (jumpscare) jumpscare.classList.add("ativo");

    setTimeout(() => {
        if (jumpscare) jumpscare.classList.remove("ativo");
        window.location.href = "jogo.html";
    }, 1800);
}


/* =========================
   EFEITO ALEATÓRIO DE TERROR
========================= */

setInterval(() => {

    /*
       Pequena chance de acontecer
       um efeito de tela.
    */

    if (
        Math.random() > 0.92
    ) {

        document.body.style.filter =
            "brightness(0.4)";


        /*
           Volta ao normal
           rapidamente.
        */

        setTimeout(() => {

            document.body.style.filter =
                "brightness(1)";

        }, 100);

    }

}, 3000);


/* =========================
   EFEITO DE PISCADA
========================= */

setInterval(() => {

    if (
        Math.random() > 0.96
    ) {

        document.body.style.transform =
            "translateX(2px)";


        setTimeout(() => {

            document.body.style.transform =
                "translateX(-2px)";

        }, 50);


        setTimeout(() => {

            document.body.style.transform =
                "translateX(0)";

        }, 100);

    }

}, 5000);


/* =========================
   EFEITO VERMELHO
========================= */

setInterval(() => {

    if (
        Math.random() > 0.94
    ) {

        document.body.style.boxShadow =
            "inset 0 0 100px rgba(150,0,0,.8)";


        setTimeout(() => {

            document.body.style.boxShadow =
                "none";

        }, 180);

    }

}, 4000);

