const soundBtn = document.getElementById("soundBtn");
const music = document.getElementById("music");

let isPlaying = false;

// кнопка включения / выключения музыки
soundBtn.addEventListener("click", () => {
    if (!isPlaying) {
        music.play();
        soundBtn.innerText = "🔊";
        isPlaying = true;
    } else {
        music.pause();
        soundBtn.innerText = "🔇";
        isPlaying = false;
    }
});