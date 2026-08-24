const songs = [
    {
        name: "عمري ما هفشل",
        file: "audio/omry-ma-hafshal.mp3"
    }
];

const songsContainer = document.getElementById("songs");
const player = document.getElementById("player");
const search = document.getElementById("search");

function showSongs(list) {
    songsContainer.innerHTML = "";

    list.forEach(song => {
        const div = document.createElement("div");
        div.className = "song";
        div.textContent = song.name;

        div.addEventListener("click", () => {
            player.src = song.file;
            player.play().catch(error => {
                console.error("خطأ في تشغيل الصوت:", error);
            });
        });

        songsContainer.appendChild(div);
    });
}

search.addEventListener("input", () => {
    const text = search.value.trim().toLowerCase();

    const filtered = songs.filter(song =>
        song.name.toLowerCase().includes(text)
    );

    showSongs(filtered);
});

showSongs(songs);