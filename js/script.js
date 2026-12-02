// Elementos de la página
const inputURL = document.getElementById("url");
const botonGenerar = document.getElementById("generar");
const botonLimpiar = document.getElementById("limpiar");
const codigoQR = document.getElementById("qrcode");
const mensaje = document.getElementById("mensaje");

// Función para generar el código QR
function generarQR() {
    const url = inputURL.value.trim();

    // Limpiamos mensajes anteriores
    mensaje.textContent = "";

    // Verificamos que se haya ingresado una URL
    if (url === "") {
        mensaje.textContent = "Por favor, ingresá una URL.";
        return;
    }

    // Verificamos que la URL sea válida
    try {
        const direccion = new URL(url);

        // Permitimos solamente HTTP y HTTPS
        if (
            direccion.protocol !== "http:" &&
            direccion.protocol !== "https:"
        ) {
            mensaje.textContent = "La URL debe utilizar http o https.";
            return;
        }
    } catch (error) {
        mensaje.textContent = "La URL ingresada no es válida.";
        return;
    }

    // Eliminamos el QR anterior
    codigoQR.innerHTML = "";

    // Generamos el nuevo QR (se evalúa CorrectLevel con fallback)
    const nivelCorreccion = (typeof QRCode !== "undefined" && QRCode.CorrectLevel) 
        ? QRCode.CorrectLevel.H 
        : 2;

    new QRCode(codigoQR, {
        text: url,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: nivelCorreccion
    });

    mensaje.textContent = "Código QR generado correctamente.";
}

// Botón generar
botonGenerar.addEventListener("click", generarQR);

// Permitir generar presionando Enter
inputURL.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        generarQR();
    }
});

// Botón limpiar
botonLimpiar.addEventListener("click", function() {
    inputURL.value = "";
    codigoQR.innerHTML = "";
    mensaje.textContent = "";
    inputURL.focus();
});