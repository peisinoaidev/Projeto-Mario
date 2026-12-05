const formu = document.querySelector(".formulario")
const mask = document.querySelector(".mascaraDoForm")

function aparecerForm(){
    formu.style.left = "50%";
    formu.style.transform = "translateX(-50%)";
    mask.style.visibility = "visible";
}

function maskButton (){
    formu.style.left = "-270px";
    formu.style.transform = "0";
    mask.style.visibility = "hidden";
}
