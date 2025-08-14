
const quotes = [
  { "quote": "Be yourself; everyone else is already taken.", "author": "Oscar Wilde" },
  { "quote": "Do what you can, with what you have, where you are.", "author": "Theodore Roosevelt" },
  { "quote": "Life is 10% what happens to us and 90% how we react to it.", "author": "Charles R. Swindoll" },
  { "quote": "Happiness is not by chance, but by choice.", "author": "Jim Rohn" },
  { "quote": "The future belongs to those who believe in the beauty of their dreams.", "author": "Eleanor Roosevelt" },
  { "quote": "In the middle of every difficulty lies opportunity.", "author": "Albert Einstein" },
  { "quote": "Success is not final, failure is not fatal: it is the courage to continue that counts.", "author": "Winston Churchill" },
  { "quote": "It always seems impossible until it’s done.", "author": "Nelson Mandela" },
  { "quote": "Don’t count the days, make the days count.", "author": "Muhammad Ali" },
  { "quote": "Your time is limited, so don’t waste it living someone else’s life.", "author": "Steve Jobs" },
  { "quote": "Believe you can and you’re halfway there.", "author": "Theodore Roosevelt" },
  { "quote": "Act as if what you do makes a difference. It does.", "author": "William James" },
  { "quote": "Everything you’ve ever wanted is on the other side of fear.", "author": "George Addair" },
  { "quote": "Opportunities don't happen, you create them.", "author": "Chris Grosser" },
  { "quote": "Don’t watch the clock; do what it does. Keep going.", "author": "Sam Levenson" },
  { "quote": "Dream big and dare to fail.", "author": "Norman Vaughan" },
  { "quote": "The only way to do great work is to love what you do.", "author": "Steve Jobs" },
  { "quote": "Do what you love and success will follow.", "author": "Oprah Winfrey" },
  { "quote": "Fall seven times and stand up eight.", "author": "Japanese Proverb" },
  { "quote": "If you want to lift yourself up, lift up someone else.", "author": "Booker T. Washington" },
  { "quote": "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.", "author": "Roy T. Bennett" },
  { "quote": "Do something today that your future self will thank you for.", "author": "Sean Patrick Flanery" },
  { "quote": "Great things never come from comfort zones.", "author": "Anonymous" },
  { "quote": "Push yourself, because no one else is going to do it for you.", "author": "Anonymous" },
  { "quote": "Hardships often prepare ordinary people for an extraordinary destiny.", "author": "C.S. Lewis" },
  { "quote": "Don’t limit your challenges. Challenge your limits.", "author": "Jerry Dunn" },
  { "quote": "Success is what happens after you have survived all your mistakes.", "author": "Anora Lee" },
  { "quote": "What you get by achieving your goals is not as important as what you become by achieving your goals.", "author": "Zig Ziglar" },
  { "quote": "Go the extra mile. It’s never crowded.", "author": "Wayne Dyer" },
  { "quote": "Keep your face always toward the sunshine—and shadows will fall behind you.", "author": "Walt Whitman" },
  { "quote": "With the new day comes new strength and new thoughts.", "author": "Eleanor Roosevelt" },
  { "quote": "Success doesn’t just find you. You have to go out and get it.", "author": "Anonymous" },
  { "quote": "Don’t wait for opportunity. Create it.", "author": "George Bernard Shaw" },
  { "quote": "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.", "author": "Anonymous" },
  { "quote": "The harder you work for something, the greater you’ll feel when you achieve it.", "author": "Anonymous" },
  { "quote": "Dream it. Wish it. Do it.", "author": "Anonymous" },
  { "quote": "Little things make big days.", "author": "Isabel Marant" },
  { "quote": "Don’t stop when you’re tired. Stop when you’re done.", "author": "Marilyn Monroe" },
  { "quote": "Wake up with determination. Go to bed with satisfaction.", "author": "Anonymous" },
  { "quote": "Do something every day that brings you closer to your goals.", "author": "Anonymous" },
  { "quote": "It’s going to be hard, but hard does not mean impossible.", "author": "Art Briles" },
  { "quote": "Don’t wait for the perfect moment. Take the moment and make it perfect.", "author": "Zoey Sayward" },
  { "quote": "You don’t have to be great to start, but you have to start to be great.", "author": "Zig Ziglar" },
  { "quote": "Your limitation—it’s only your imagination.", "author": "Anonymous" },
  { "quote": "Push harder than yesterday if you want a different tomorrow.", "author": "Anonymous" },
  { "quote": "Failure is not the opposite of success; it’s part of success.", "author": "Arianna Huffington" },
  { "quote": "Work hard in silence, let success be your noise.", "author": "Frank Ocean" },
  { "quote": "Don’t be afraid to give up the good to go for the great.", "author": "John D. Rockefeller" },
  { "quote": "There are no limits to what you can accomplish, except the limits you place on your own thinking.", "author": "Brian Tracy" },
  { "quote": "It’s never too late to be what you might have been.", "author": "George Eliot" },
  { "quote": "Act like what you do makes a difference. It does.", "author": "William James" },
  { "quote": "Limit your ‘always’ and your ‘nevers’.", "author": "Amy Poehler" },
  { "quote": "Nothing is impossible. The word itself says ‘I’m possible!’", "author": "Audrey Hepburn" },
  { "quote": "The best way to get started is to quit talking and begin doing.", "author": "Walt Disney" },
  { "quote": "Don’t let yesterday take up too much of today.", "author": "Will Rogers" },
  { "quote": "Whether you think you can or think you can’t, you’re right.", "author": "Henry Ford" },
  { "quote": "Do what you feel in your heart to be right—for you’ll be criticized anyway.", "author": "Eleanor Roosevelt" },
  { "quote": "The best way out is always through.", "author": "Robert Frost" },
  { "quote": "It does not matter how slowly you go as long as you do not stop.", "author": "Confucius" },
  { "quote": "If you can dream it, you can do it.", "author": "Walt Disney" },
  { "quote": "Only those who dare to fail greatly can ever achieve greatly.", "author": "Robert F. Kennedy" },
  { "quote": "Everything you can imagine is real.", "author": "Pablo Picasso" },
  { "quote": "Do not wait to strike till the iron is hot; but make it hot by striking.", "author": "William Butler Yeats" },
  { "quote": "You miss 100% of the shots you don’t take.", "author": "Wayne Gretzky" },
  { "quote": "Opportunities multiply as they are seized.", "author": "Sun Tzu" },
  { "quote": "The secret of getting ahead is getting started.", "author": "Mark Twain" },
  { "quote": "A goal without a plan is just a wish.", "author": "Antoine de Saint-Exupéry" },
  { "quote": "Do not be embarrassed by your failures, learn from them and start again.", "author": "Richard Branson" },
  { "quote": "If you want to achieve greatness stop asking for permission.", "author": "Anonymous" },
  { "quote": "Great minds discuss ideas; average minds discuss events; small minds discuss people.", "author": "Eleanor Roosevelt" },
  { "quote": "Turn your wounds into wisdom.", "author": "Oprah Winfrey" },
  { "quote": "The way to get started is to quit talking and begin doing.", "author": "Walt Disney" },
  { "quote": "Don’t wish it were easier. Wish you were better.", "author": "Jim Rohn" },
  { "quote": "Do one thing every day that scares you.", "author": "Eleanor Roosevelt" },
  { "quote": "Perseverance is failing 19 times and succeeding the 20th.", "author": "Julie Andrews" },
  { "quote": "Don’t let the fear of losing be greater than the excitement of winning.", "author": "Robert Kiyosaki" },
  { "quote": "If you’re going through hell, keep going.", "author": "Winston Churchill" },
  { "quote": "Your big opportunity may be right where you are now.", "author": "Napoleon Hill" },
  { "quote": "Do not stop thinking of life as an adventure.", "author": "Eleanor Roosevelt" },
  { "quote": "Don’t be afraid to give up the good to go for the great.", "author": "John D. Rockefeller" },
  { "quote": "Hard times don’t create heroes. It is during the hard times when the ‘hero’ within us is revealed.", "author": "Bob Riley" },
  { "quote": "Quality is not an act, it is a habit.", "author": "Aristotle" },
  { "quote": "We may encounter many defeats but we must not be defeated.", "author": "Maya Angelou" },
  { "quote": "Setting goals is the first step in turning the invisible into the visible.", "author": "Tony Robbins" },
  { "quote": "If opportunity doesn’t knock, build a door.", "author": "Milton Berle" },
  { "quote": "A person who never made a mistake never tried anything new.", "author": "Albert Einstein" },
  { "quote": "Life is short, and it is up to you to make it sweet.", "author": "Sarah Louise Delany" },
  { "quote": "Everything you’ve ever wanted is on the other side of fear.", "author": "George Addair" },
  { "quote": "Act as if what you do makes a difference. It does.", "author": "William James" },
  { "quote": "Happiness is not something ready made. It comes from your own actions.", "author": "Dalai Lama" },
  { "quote": "Small steps in the right direction can turn out to be the biggest step of your life.", "author": "Naeem Callaway" },
  { "quote": "Start where you are. Use what you have. Do what you can.", "author": "Arthur Ashe" }
];



let voiceEnabled = true;
let autoMode = false;
let autoInterval;

function getRandomGradient() {
    const colors = [
        "#ff9a9e,#fad0c4",
        "#a18cd1,#fbc2eb",
        "#fad0c4,#ffd1ff",
        "#ffecd2,#fcb69f",
        "#ff8177,#ff867a,#ff8c7f",
        "#6a11cb,#2575fc"
    ];
    return `linear-gradient(135deg, ${colors[Math.floor(Math.random() * colors.length)]})`;
}

function playSound() {
    const beep = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-small-bell-ring-583.mp3");
    beep.play();
}

function speakQuote(text) {
    if (!voiceEnabled) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = Math.random() * 0.3 + 0.9;
    speech.pitch = Math.random() * 0.4 + 0.8;
    window.speechSynthesis.speak(speech);
}

function showQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quoteObj = quotes[randomIndex];

    const blockquote = document.querySelector("blockquote");
    const author = document.querySelector("span");

    blockquote.classList.remove("fade-in");
    author.classList.remove("fade-in");

    setTimeout(() => {
        blockquote.textContent = quoteObj.quote;
        author.textContent = quoteObj.author;

        blockquote.classList.add("fade-in");
        author.classList.add("fade-in");

        document.body.style.background = getRandomGradient();

        playSound();
        speakQuote(`${quoteObj.quote} by ${quoteObj.author}`);
    }, 200);
}

// Toggle Voice
document.getElementById("toggleVoice").addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    const btn = document.getElementById("toggleVoice");
    btn.textContent = voiceEnabled ? "🔊 Voice: ON" : "🔇 Voice: OFF";
    btn.classList.toggle("off", !voiceEnabled);

    if (!voiceEnabled) {
        window.speechSynthesis.cancel();
    } else {
        const q = document.querySelector("blockquote").textContent;
        const a = document.querySelector("span").textContent;
        speakQuote(`${q} by ${a}`);
    }
});

// Toggle Auto Mode
document.getElementById("toggleAuto").addEventListener("click", () => {
    autoMode = !autoMode;
    const btn = document.getElementById("toggleAuto");
    btn.textContent = autoMode ? "⏳ Auto: ON" : "⏳ Auto: OFF";
    btn.classList.toggle("off", !autoMode);

    if (autoMode) {
        autoInterval = setInterval(showQuote, 10000);
    } else {
        clearInterval(autoInterval);
    }
});

// Copy Quote
document.getElementById("copyQuote").addEventListener("click", () => {
    const quoteText = document.querySelector("blockquote").textContent;
    const authorText = document.querySelector("span").textContent;
    const fullText = `${quoteText} — ${authorText}`;

    navigator.clipboard.writeText(fullText).then(() => {
        alert("✅ Quote copied to clipboard!");
    }).catch(err => {
        alert("❌ Failed to copy: " + err);
    });
});

// New Quote Button
document.getElementById("newQuote").addEventListener("click", showQuote);

// Tweet Quote
document.getElementById("tweetQuote").addEventListener("click", () => {
    const text = `${document.querySelector("blockquote").textContent} — ${document.querySelector("span").textContent}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
});

// ===== PARTICLE BACKGROUND =====
const canvas = document.getElementById("bgParticles");
const ctx = canvas.getContext("2d");

let particlesEnabled = true;
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createParticles() {
    particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            dx: (Math.random() - 0.5) * 1,
            dy: (Math.random() - 0.5) * 1
        });
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

function updateParticles() {
    particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
}

function animateParticles() {
    if (particlesEnabled) {
        drawParticles();
        updateParticles();
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(animateParticles);
}

createParticles();
animateParticles();

document.getElementById("toggleParticles").addEventListener("click", () => {
    particlesEnabled = !particlesEnabled;
    const btn = document.getElementById("toggleParticles");
    btn.textContent = particlesEnabled ? "✨ Particles: ON" : "✨ Particles: OFF";
});

document.addEventListener("DOMContentLoaded", showQuote);

showQuote();
