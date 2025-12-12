window.addEventListener('message', function (event) {
    var item = event.data;
    var controlsContainer = document.getElementById('controls-container');

    if (item.type === "toggleUI") {
        if (item.show) {
            controlsContainer.style.display = 'flex'; // Asegúrate de que se muestre
            setTimeout(function () {
                controlsContainer.classList.remove('hide');
                controlsContainer.classList.add('show');
            }, 10); // Pequeño retraso para permitir que el navegador procese el cambio de display
        } else {
            controlsContainer.classList.remove('show');
            controlsContainer.classList.add('hide');

            // Espera a que termine la animación antes de ocultar el elemento
            setTimeout(function () {
                controlsContainer.style.display = 'none';
            }, 500); // Debe coincidir con la duración de la transición en CSS
        }
    }
});

// Asegurarse de que el UI esté oculto al cargar la página
document.addEventListener('DOMContentLoaded', function () {
    var controlsContainer = document.getElementById('controls-container');
    controlsContainer.style.display = 'none';
});

function changeLanguage(lang) {
    if (!translations[lang]) {
        console.error(`El idioma "${lang}" no está definido en translations.`);
        return;
    }

    const language = translations[lang];

    // Cambiar los textos de los botones
    const buttons = document.querySelectorAll(".menu button");
    buttons.forEach((button, index) => {
        if (language.buttons[index]) {
            if (language.buttons[index].startsWith('<svg')) {
                // Si es un SVG, usamos innerHTML
                button.innerHTML = language.buttons[index];
            } else {
                // Si es texto normal, usamos textContent
                button.textContent = language.buttons[index];
            }
        }
    });

    // Cambiar los textos de los párrafos
    const paragraphs = document.querySelectorAll(".menu p");
    paragraphs.forEach((paragraph, index) => {
        if (language.paragraphs[index]) {
            paragraph.textContent = language.paragraphs[index];
        }
    });
}