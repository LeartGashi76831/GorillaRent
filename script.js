/* kodi ne js per me shfaq ose me fsheh passwordin */

const password = document.getElementById("password");
const btn1 = document.getElementById("btn1");

if(password && btn1)
btn1.addEventListener ("click", function() {
    if (password.type === "password") {
        password.type = "text";
        btn1.textContent = "Fshih";
    } else {
        password.type = "password";
        btn1.textContent = "Shfaq";
    }
});



/* js slideri tek rreth nesh */

const fotoRrethNesh = document.getElementById("fotoRrethNesh");
const btnFotoPara = document.getElementById("btnFotoPara");
const btnFotoTjetra = document.getElementById("btnFotoTjetra");

if (fotoRrethNesh && btnFotoPara && btnFotoTjetra) {
    const fototRreth = [
        "img/bmw5.avif",
        "img/a4.jpg",
        "img/wsf.jpg"
    ];

    let indFoto = 0;

    btnFotoTjetra.addEventListener("click", function () {
        indFoto++;
        if (indFoto >= fototRreth.length) {
            indFoto = 0;
        }
        fotoRrethNesh.src = fototRreth[indFoto];
    });

    btnFotoPara.addEventListener("click", function () {
        indFoto--;
        if (indFoto < 0) {
            indFoto = fototRreth.length - 1;
        }
        fotoRrethNesh.src = fototRreth[indFoto];
    });
}

