const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const confettiPieces = [];
const numberOfPieces = 200;
const colors = ['#f00', '#0f0', '#00f', '#ff0', '#0ff', '#f0f'];

function initConfetti() {
    for (let i = 0; i < numberOfPieces; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 5 + 2,
            speed: Math.random() * 3 + 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            angle: Math.random() * 2 * Math.PI,
            tilt: Math.random() * 10
        });
    }
}

function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach(piece => {
        ctx.beginPath();
        ctx.lineWidth = piece.size;
        ctx.strokeStyle = piece.color;
        ctx.moveTo(piece.x, piece.y);
        ctx.lineTo(piece.x + piece.tilt, piece.y + piece.size);
        ctx.stroke();
    });
    updateConfetti();
}

function updateConfetti() {
    confettiPieces.forEach(piece => {
        piece.y += piece.speed;
        if (piece.y > canvas.height) {
            piece.y = -20;
            piece.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(drawConfetti);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

initConfetti();
drawConfetti();