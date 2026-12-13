/* kodi ne js per me shfaq ose me fsheh passwordin */

const password = document.getElementById("password");
const btn1 = document.getElementById("btn1");

btn1.addEventListener ("click", function() {
    if (password.type === "password") {
        password.type = "text";
        btn1.textContent = "Fshih";
    } else {
        password.type = "password";
        btn1.textContent = "Shfaq";
    }
});