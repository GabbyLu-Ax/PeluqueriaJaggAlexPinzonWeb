// MENU
// false = el menú siempre acompaña al usuario
// true  = el menú se esconde al bajar y reaparece al subir
const OCULTAR_AL_BAJAR = false;

const header = document.querySelector('header');
let posicionAnterior = window.scrollY;

// Evita que el menú tape el título de cada sección
function ajustarEspacio() {
    document.documentElement.style.scrollPaddingTop = header.offsetHeight + 'px';
}
window.addEventListener('resize', ajustarEspacio);
ajustarEspacio();

window.addEventListener('scroll', () => {
    const actual = window.scrollY;
    if (OCULTAR_AL_BAJAR) {
        header.classList.toggle('oculto', actual > posicionAnterior && actual > header.offsetHeight);
    }
    posicionAnterior = actual;
});

// GALERIA: antes y después
document.querySelectorAll('.trabajo').forEach(trabajo => {
    const imagen = trabajo.querySelector('img');
    const etiqueta = trabajo.querySelector('.etiqueta');
    const flecha = trabajo.querySelector('.flecha');
    let esDespues = false;

    flecha.addEventListener('click', () => {
        esDespues = !esDespues;
        imagen.src = esDespues ? imagen.dataset.despues : imagen.dataset.antes;
        imagen.alt = imagen.alt.replace(esDespues ? 'Antes' : 'Después', esDespues ? 'Después' : 'Antes');
        etiqueta.textContent = esDespues ? 'DESPUÉS' : 'ANTES';
        flecha.innerHTML = esDespues ? '&#10094;' : '&#10095;';
        flecha.setAttribute('aria-label', esDespues ? 'Ver antes' : 'Ver después');
    });
});
