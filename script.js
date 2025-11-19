// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    const openButton = document.getElementById('openButton');
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const letterWrapper = document.getElementById('letterWrapper');

    // Manejar el clic en el botón de abrir
    openButton.addEventListener('click', function() {
        // Deshabilitar el botón para evitar múltiples clics
        openButton.disabled = true;
        openButton.style.cursor = 'not-allowed';
        openButton.style.opacity = '0.6';

        // Añadir clase de apertura al sobre
        envelopeWrapper.classList.add('opening');

        // Esperar a que termine la animación del sobre (1 segundo)
        setTimeout(function() {
            // Mostrar la carta
            letterWrapper.classList.add('show');

            // Opcional: Ocultar completamente el sobre después de un tiempo
            setTimeout(function() {
                envelopeWrapper.style.display = 'none';
            }, 800);
        }, 800);
    });

    // Efecto de partículas de corazones al hacer clic (extra bonito)
    document.addEventListener('click', function(e) {
        createHeartParticle(e.clientX, e.clientY);
    });

    function createHeartParticle(x, y) {
        const hearts = ['💕', '💖', '💗', '💓', '💝', '🌸', '🌹'];
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = 'floatUp 2s ease-out forwards';
        document.body.appendChild(heart);

        // Remover el corazón después de la animación
        setTimeout(function() {
            heart.remove();
        }, 2000);
    }

    // Añadir la animación CSS para las partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(-150px) scale(1.5) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
});
