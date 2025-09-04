var audio = document.createElement("audio");
audio.src = 'CarAnimated/sound.mp3';
audio.loop = true;
document.body.appendChild(audio);

window.addEventListener("click", function () {
    audio.play();
});
