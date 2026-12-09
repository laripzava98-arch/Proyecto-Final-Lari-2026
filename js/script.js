//Menu de hamburguesa

let navbar = document.querySelector('#menu');
document.querySelector('.menu-hamburguesa').onclick = () => {

    navbar.classList.toggle('active');
}

//rutas boton que redirige a mapas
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


//carrusel uniformes

const iconoUniforme = document.querySelector(".icono-uniforme");
const imgsUniforme = document.querySelectorAll(".uniformesimagen img");

const conjuntosUniformes = [
    ["img/uniforme hombre.png", "img/uniforme mujer.png"],
    ["img/uniformehombre2.png", "img/uniformemujer2.png"]
];

let indiceUniforme = 0;

iconoUniforme.addEventListener("click", () => {
    indiceUniforme = (indiceUniforme + 1) % conjuntosUniformes.length;
    imgsUniforme.forEach((img, i) => {
        if (conjuntosUniformes[indiceUniforme][i]) {
            img.src = conjuntosUniformes[indiceUniforme][i];
        }
    });
});

//Explicación de mi uso del JavasCript.
//linea tres: Es una variable que se va a modificar
//lineas 4 y 5: al tocar el ícono de hamburguesa, activa o quita la clase active en el menú para 
//abrirlo o cerrarlo, la clase active no se ve en html pero javasCript lo activa.
//linea 10: toma el enlace *ver ruta completa* para detectar cuando se pulsa
//linea 11: toma el *dialog* de mapas para controlarlo desde javasCript
//linea 12: toma el ícono de cerrar para saber cúando ocultar la ventana.
//lineas 14 a 17: evita que el enlace recargue la pagina y abre la ventana con la información
//lineas 19 a 21: cierra la ventana de mapas haciendo click en el ícono
//linea 26: Selecciona la flecha que hará avanzar el carrusel
// linea 27: selecciona las imagenes para ir cambiando su ruta.
// lineas 29 a 32: Guarda las imagenes en un arreglo para ordenarlas 
// linea 34: lleva la cuenta de en qué conjunto estás
// linea 36: ejecuta el cambio cada vez que se toca el ícono
//linea 37: vuelva al inicio el carrusel
//linea 38: recorre cada imagen y su posición para actualizarlas
//linea 39: verifica que existan las imagenes en las posiciones, evita errores
//linea 40: cambia la ruta de la imagen actual por la siguiente
//querySelector: sirve para buscar y seleccionar un elemento en html desde javascript usando los
//mismos selectores de CSS como class, id, etc.
// const: palabra clave en javascript para declarar una constante, una variable cuyo valor 
// no se puede reasignar una vez que se le da un valor inicial