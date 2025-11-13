// Función para abrir canciones en YouTube
function openSong(url) {
    window.open(url, '_blank');
}

// Reproducir música de fondo
const bgMusic = document.getElementById('bgMusic');

// reproduce automatico 
document.addEventListener("DOMContentLoaded", () => {
    const playPromise = bgMusic.play();

    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // bloqueo de reproduccion automatica 
            showPlayButton();
        });
    }
});
// oculta pestaña para musica 
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    const a = document.getElementById('bgMusic');
    if (a) a.pause();
  }
});

// para la musica
window.addEventListener('pagehide', () => {
  const a = document.getElementById('bgMusic');
  if (a) a.pause();
});

// Mostrar botón si es necesario
function showPlayButton() {
    const button = document.createElement('div');
    button.id = 'clickToPlay';
    button.innerText = '🎧 Clic para activar música';
    document.body.appendChild(button);

    button.addEventListener('click', () => {
        bgMusic.play();
        button.style.display = 'none';
    });

    button.style.display = 'block';
}
