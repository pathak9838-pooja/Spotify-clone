let audio = 
document.getElementById("audioPlayer");
let masterPlay =
document.getElementById("masterPlay");
masterPlay.addEventListener("click" , () =>
{
    if (audio.paused || audio.currentTime <= 0) {
        audio.play();
masterPlay.classList.remove("fa-circle-play");
masterPlay.classList.add("fa-circle-pause");
    } else {
        audio.pause();
masterPlay.classList.remove("fa-circle-pause");
masterPlay.classList.add("fa-circle-play");
    }
});