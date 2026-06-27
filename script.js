const message = `🎉 Happy Birthday, My Love ❤️

29 June... اليوم اللي الدنيا كسبت فيه أجمل إنسانة.

كل سنة وإنتِ الضحكة اللي بتغيّر أي يوم وحش، والراحة اللي بتهوّن أي تعب، وأجمل صدفة حصلت في حياتي.

نفسي السنة دي تكون بداية لكل حاجة نفسك فيها... تضحكي أكتر، تنجحي أكتر، وتحققي كل أحلامك، وأفضل أشوف الفرحة في عيونك كل يوم.

شكرًا إنك موجودة في حياتي، وشكرًا على كل لحظة حلوة عشناها سوا.

يمكن الهدايا بتخلص، لكن الذكريات الحلوة بتفضل... وعشان كده عملتلك المكان الصغير ده، علشان كل ما تفتحيه تفتكري إن فيه حد بيتمنى يشوف ابتسامتك قبل أي حاجة.

أتمنى السنة الجديدة من عمرك تكون مليانة حب، وراحة، وضحك، ومفاجآت حلوة تستحقيها.

كل سنة وإنتِ أجمل نعمة في حياتي. ❤️

Happy Birthday, Princess. 🎂✨`;

const openBtn = document.getElementById("openBtn");
const messageSection = document.getElementById("messageSection");
const typing = document.getElementById("typing");
const lastBtn = document.getElementById("lastBtn");
const secret = document.getElementById("secret");

openBtn.onclick = () => {
    messageSection.style.display = "block";
    openBtn.style.display = "none";

    window.scrollTo({
        top: messageSection.offsetTop - 40,
        behavior: "smooth"
    });

    typeMessage();
};

let index = 0;

function typeMessage() {
    if (index < message.length) {
        typing.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeMessage, 28);
    }
}

const startDate = new Date("2025-11-05T00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("days").innerHTML =
        days + " Days ❤️";
}

updateCounter();

setInterval(updateCounter, 60000);

lastBtn.onclick = () => {

    secret.style.display = "block";

    secret.scrollIntoView({
        behavior: "smooth"
    });

};const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = Math.random() * 3 + 1;
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        this.speedX = (Math.random() - 0.5) * 6;
        this.speedY = (Math.random() - 0.5) * 6;
        this.life = 100;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function createFirework(x, y) {
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle(x, y));
    }
}

function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
        p.update();
        p.draw();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }
    });

    requestAnimationFrame(animate);
}

canvas.addEventListener("click", (e) => {
    createFirework(e.clientX, e.clientY);
});

animate();