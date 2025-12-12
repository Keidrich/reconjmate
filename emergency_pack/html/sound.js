window.addEventListener('message', function (event) {
    if (event.data.type === "playSound") {
        const audio = new Audio(`./${event.data.sound}`);
        audio.volume = event.data.volume || 0.5;
        audio.play();
    }
});
