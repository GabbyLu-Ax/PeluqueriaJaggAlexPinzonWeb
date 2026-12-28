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

// GALERIA: cinta con antes y después
const cinta = document.querySelector('.cinta');
const trabajos = [1, 2, 3, 4, 5, 6]; // agrega números para más trabajos

const fotos = trabajos.map(n => `
    <figure class="trabajo">
        <img src="img/trabajo${n}-antes.jpg" alt="Trabajo ${n}">
        <span class="etiqueta">ANTES</span>
        <button type="button" class="flecha" aria-label="Cambiar antes o después">&#10095;</button>
    </figure>`).join('');

cinta.innerHTML = fotos + fotos; // repetidas para que no haya cortes

cinta.querySelectorAll('.trabajo').forEach((trabajo, i) => {
    const n = trabajos[i % trabajos.length];
    const flecha = trabajo.querySelector('.flecha');
    let despues = false;

    flecha.addEventListener('click', () => {
        despues = !despues;
        trabajo.querySelector('img').src = `img/trabajo${n}-${despues ? 'despues' : 'antes'}.jpg`;
        trabajo.querySelector('.etiqueta').textContent = despues ? 'DESPUÉS' : 'ANTES';
        flecha.innerHTML = despues ? '&#10094;' : '&#10095;';
    });
});

// GALERIA: movimiento de la cinta
const ventana = document.querySelector('.cinta-ventana');
let posicion = 0, mouseEncima = false, tocando = false, pausaHasta = 0, antes = 0;

const pausar = () => pausaHasta = performance.now() + 3000;

ventana.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') mouseEncima = true; });
ventana.addEventListener('pointerleave', () => mouseEncima = false);
ventana.addEventListener('touchstart', () => tocando = true, { passive: true });
ventana.addEventListener('touchend', () => { tocando = false; pausar(); });
ventana.addEventListener('touchcancel', () => { tocando = false; pausar(); });
ventana.addEventListener('click', pausar);

function mover(direccion) {
    const mitad = cinta.scrollWidth / 2;
    if (direccion < 0 && ventana.scrollLeft < 340) ventana.scrollLeft += mitad;
    if (direccion > 0 && ventana.scrollLeft >= mitad) ventana.scrollLeft -= mitad;
    ventana.scrollBy({ left: direccion * 340, behavior: 'smooth' });
    pausar();
}

document.getElementById('atras').addEventListener('click', () => mover(-1));
document.getElementById('adelante').addEventListener('click', () => mover(1));

function rodar(ahora) {
    const paso = Math.min(ahora - antes, 50) * 0.03; // 0.03 = velocidad
    antes = ahora;

    if (!mouseEncima && !tocando && ahora > pausaHasta) {
        posicion = (posicion + paso) % (cinta.scrollWidth / 2);
        ventana.scrollLeft = posicion;
    } else {
        posicion = ventana.scrollLeft;
    }
    requestAnimationFrame(rodar);
}
requestAnimationFrame(rodar);

// EQUIPO DE TRABAJO: flechas
const integrantes = document.querySelectorAll('.integrante');
let actualIntegrante = 0;

function mostrarIntegrante(numero) {
    actualIntegrante = (numero + integrantes.length) % integrantes.length;
    integrantes.forEach((persona, i) => persona.hidden = i !== actualIntegrante);
}

document.getElementById('anterior').addEventListener('click', () => mostrarIntegrante(actualIntegrante - 1));
document.getElementById('siguiente').addEventListener('click', () => mostrarIntegrante(actualIntegrante + 1));

// SERVICIOS: tocar la tarjeta muestra u oculta la descripción
const tarjetas = document.querySelectorAll('.tarjeta');

tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        const abrir = !tarjeta.classList.contains('activa');
        tarjetas.forEach(otra => otra.classList.remove('activa'));
        tarjeta.classList.toggle('activa', abrir);
        if (!abrir) tarjeta.blur();
    });
});
