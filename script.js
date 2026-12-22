const target = new Date("January 1, 2027 00:00:00").getTime();

function countdown() {
    let diff = target - Date.now();

    if (diff <= 0) {
        document.querySelector("h1").textContent =
            "WELCOME TO 2027!";

        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).textContent = "00";
        });
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(diff / 86400000);

    document.getElementById("hours").textContent =
        Math.floor(diff / 3600000) % 24;

    document.getElementById("minutes").textContent =
        Math.floor(diff / 60000) % 60;

    document.getElementById("seconds").textContent =
        Math.floor(diff / 1000) % 60;
}

countdown();
setInterval(countdown, 1000);


// Personalized Wish
document.getElementById("wishBtn").onclick = function() {
    const name = document.getElementById("username").value.trim();

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("greeting").textContent =
        `🎉 Happy New Year 2027, ${name}! ❤️`;
};


// Music Player
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const songs = [
    { name: "Song 1 - Party Music", src: "music/song1.mp3" },
    { name: "Song 2 - Celebration Music", src: "music/song2.mp3" }
];

let currentSong = 0;

async function playMusic() {
    try {
        await audio.play();
        playBtn.textContent = "⏸ Pause";
        document.getElementById("musicBtn").textContent = "🎵 Music On";
    } catch {
        alert("Please check your MP3 files.");
    }
}

function loadSong(index) {
    currentSong = (index + songs.length) % songs.length;
    audio.src = songs[currentSong].src;
    document.getElementById("songName").textContent =
        songs[currentSong].name;
}

playBtn.onclick = () => {
    if (audio.paused) playMusic();
    else audio.pause();
};

audio.onplay = () => playBtn.textContent = "⏸ Pause";
audio.onpause = () => playBtn.textContent = "▶ Play";

document.getElementById("nextBtn").onclick = () => {
    loadSong(currentSong + 1);
    playMusic();
};

document.getElementById("prevBtn").onclick = () => {
    loadSong(currentSong - 1);
    playMusic();
};

audio.onended = () => {
    loadSong(currentSong + 1);
    playMusic();
};

document.getElementById("volume").oninput = function() {
    audio.volume = Number(this.value);
};

audio.volume = 0.7;

document.getElementById("musicBtn").onclick = () => {
    if (audio.paused) playMusic();
    else audio.pause();
};


// Fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resize() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resize();
window.addEventListener("resize", resize);

function burst() {
    const x = Math.random() * innerWidth;
    const y = Math.random() * innerHeight * 0.65;

    for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color: `hsl(${Math.random() * 360},100%,65%)`
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    particles.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= 0.015;
    });

    particles = particles.filter(p => p.life > 0);
    ctx.globalAlpha = 1;

    requestAnimationFrame(animate);
}

animate();

document.getElementById("celebrateBtn").onclick = () => {
    for (let i = 0; i < 5; i++) {
        setTimeout(burst, i * 300);
    }
};

setInterval(burst, 3500);