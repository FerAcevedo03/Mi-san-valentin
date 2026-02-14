
// Variable para contar intentos en el botón NO
let intentos = 0;

// FUNCIÓN 1: Arrancar todo (Música + Pasar a la primera carta)
function iniciarExperiencia() {
    const musica = document.getElementById('musica');
    const pantallaInicio = document.getElementById('pantalla-inicio');
    const pantallaCarta = document.getElementById('pantalla-carta');

    // Intentar reproducir música
    musica.volume = 0.5; // Volumen al 50%
    musica.play().then(() => {
        console.log("Música reproduciendo...");
    }).catch(error => {
        console.log("Auto-play prevenido, pero el clic debería haberlo solucionado");
    });

    // Ocultar inicio y mostrar carta
    pantallaInicio.classList.add('oculto');
    pantallaInicio.classList.remove('visible');

    // Pequeño delay para que se vea suave
    setTimeout(() => {
        pantallaInicio.style.display = 'none'; // Quitarlo del flujo
        pantallaCarta.classList.remove('oculto');
        pantallaCarta.classList.add('visible');
    }, 500);
}

// FUNCIÓN 2: Navegación entre pantallas
function pasarPantalla(idActual, idSiguiente) {
    const actual = document.getElementById(idActual);
    const siguiente = document.getElementById(idSiguiente);

    // Ocultar actual
    actual.classList.remove('visible');
    actual.classList.add('oculto');

    setTimeout(() => {
        actual.style.display = 'none';
        siguiente.style.display = 'flex'; // Aseguramos que sea flex para centrar
        // Pequeño delay para permitir transición
        setTimeout(() => {
            siguiente.classList.remove('oculto');
            siguiente.classList.add('visible');
        }, 50);
    }, 500);
}

// FUNCIÓN 3: Botón NO escapista
function moverBoton() {
    const btnNo = document.getElementById('btnNo');
    const btnSi = document.getElementById('btnSi');
    
    intentos++;

    // Frases que cambian (sin mayúsculas ni puntos, estilo relajado)
    const frases = ["¿segura?", "piénsalo bien", "amor porfa", "no me hagas esto", "ya dale al sí"];
    
    if(intentos <= frases.length) {
        btnNo.innerText = frases[intentos - 1];
    }

    // Hacer gigante el botón SI
    let escala = 1 + (intentos * 0.1);
    btnSi.style.transform = `scale(${escala})`;

    // Mover el botón NO aleatoriamente
    const x = (Math.random() - 0.5) * 200; // Mueve izquierda/derecha
    const y = (Math.random() - 0.5) * 200; // Mueve arriba/abajo
    
    btnNo.style.transform = `translate(${x}px, ${y}px)`;
    
    // Si molesta mucho, desaparece
    if(intentos > 6) {
        btnNo.style.opacity = '0';
        btnNo.style.pointerEvents = 'none';
    }
}

// FUNCIÓN 4: Aceptar
function aceptar() {
    pasarPantalla('pantalla-pregunta', 'pantalla-final');
    // Aquí podrías lanzar confeti si quisieras más adelante
}