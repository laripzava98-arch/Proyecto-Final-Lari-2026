let navbar = document.querySelector('#menu');
document.querySelector('.menu-hamburguesa').onclick = () => {

navbar.classList.toggle('active');
}


const enlaceRutaCompleta = document.querySelector(".ruta-boton a");
const dialogMapas = document.querySelector("dialog.mapas-none");
const iconoCerrarMapa = document.querySelector(".iconomapa");

enlaceRutaCompleta.addEventListener("click", (e) => {
    e.preventDefault();
    dialogMapas.showModal();
});

iconoCerrarMapa.addEventListener("click", () => {
    dialogMapas.close();
});


