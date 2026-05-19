/* =========================================================
   SECCIÓN 7: INTERACTIVIDAD CON EL DOM
   ========================================================= */

// Seleccionamos el botón usando su atributo ID del HTML y lo guardamos en una constante
const botonDOM = document.getElementById("btn-dom");

// Seleccionamos el párrafo cuyo texto vamos a cambiar
const parrafoDOM = document.getElementById("texto-dom");

// Añadimos un "escuchador de eventos". Cuando hagan 'click' en el botón, se ejecutará la función
botonDOM.addEventListener("click", function() {
    
    // Cambiamos el contenido de texto de la etiqueta <p> que seleccionamos antes
    parrafoDOM.textContent = "¡Magia! Has modificado este texto usando el DOM.";
    
    // Cambiamos también el color del texto directamente desde JS accediendo a 'style'
    parrafoDOM.style.color = "#27ae60"; 
    
    // Ponemos el texto en negrita
    parrafoDOM.style.fontWeight = "bold";
});


/* =========================================================
   SECCIÓN 8: INTERACTIVIDAD CON EVENTOS
   ========================================================= */

// Guardamos en una variable un número que nos servirá como contador
let contador = 0;

// Seleccionamos el botón de la sección de eventos
const botonEvento = document.getElementById("btn-evento");

// Seleccionamos la etiqueta <span> donde mostraremos el número en la pantalla
const textoContador = document.getElementById("contador-clics");

// Le decimos al botón que escuche los 'clicks' de los usuarios
botonEvento.addEventListener("click", function() {
    
    // Cada vez que se hace clic, aumentamos la variable 'contador' en 1
    contador++; 
    
    // Actualizamos el texto del <span> en el HTML para que muestre el nuevo valor de 'contador'
    textoContador.textContent = contador;
});


/* =========================================================
   SECCIÓN 12: INTERACTIVIDAD CON FORMULARIOS
   ========================================================= */

// Seleccionamos la etiqueta <form> por su ID
const formulario = document.getElementById("mi-formulario");

// Seleccionamos el input donde el usuario escribe el nombre
const inputNombre = document.getElementById("nombre-input");

// Seleccionamos el párrafo vacío donde mostraremos el mensaje de éxito
const mensajeForm = document.getElementById("mensaje-form");

// Escuchamos el evento 'submit'. Este evento salta cuando el usuario intenta enviar el formulario (por ejemplo pulsando enter o el botón enviar)
formulario.addEventListener("submit", function(evento) {
    
    // Línea CRÍTICA: Previene el comportamiento por defecto de los formularios (que es recargar la pestaña o ir a otra página)
    evento.preventDefault();
    
    // Guardamos en una variable el valor exacto que el usuario ha escrito en el input
    const nombreUsuario = inputNombre.value;
    
    // Modificamos el contenido del párrafo vacío para saludar al usuario con su nombre
    mensajeForm.textContent = "¡Formulario enviado con éxito! Hola, " + nombreUsuario + ".";
    
    // Le ponemos color azul al texto de éxito para que resalte
    mensajeForm.style.color = "#2980b9";
    
    // (Opcional) Vaciamos la caja de texto para que el formulario quede en blanco de nuevo
    inputNombre.value = "";
});