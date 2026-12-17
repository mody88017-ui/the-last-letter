
/* ==========================================
   THE LAST LETTER
   INTERACTIVE EXPERIENCE
========================================== */


/* ==========================================
   01. PERSONAL SETTINGS
========================================== */

// كلمة المرور
const SECRET_PASSWORD = "Qamar";

// عنوان الرسالة
const MESSAGE_TITLE = "اخر كلماتي اليكي يا صديقتي";

// نص الرسالة
const MESSAGE_TEXT = `بصي، أنا حكيتلك عن كل حاجة، عن الصعوبات اللي بواجهها، وعن نفسيتي اللي بقت متدمرة، وعن كل حاجة في حياتي بقت مش زي الأول.

حاسس إن مفيش حد بيحبني، ومفيش حد جنبي وقت ما بكون محتاجه.

الحنية اللي المفروض تلاقيها من أقرب الناس ليك، من أهلك، عمري ما حسيت بيها بالشكل اللي كنت محتاجه، حتى من وأنا صغير.

حتى الحب، كل مرة بحب فيها بيكون من طرف واحد، وعمري ما حسيت إن الشخص اللي بحبه بيبادلني نفس الشعور.

تعبت من إني أكون دايمًا الشخص اللي بيحاول، واللي بيستحمل، واللي بيخبي وجعه عن كل الناس.

وعايزك توصلي لعبدالله  إن أسلوبه معايا وجعني أكتر مما يتخيل، وإن في كلام وتصرفات بتفضل جوا الإنسان ومش بتتنسي بسهولة. واني مش مسامحه ليوم الدين  وعملت كده في نفسي بسببه.`;

// التوقيع
const MESSAGE_SIGNATURE = "صديقك الغالي : mohamed";

// سرعة ظهور الحروف بالمللي ثانية
const TYPING_SPEED = 45;


/* ==========================================
   02. ELEMENTS
========================================== */

const introScreen = document.getElementById("introScreen");
const passwordScreen = document.getElementById("passwordScreen");
const messageScreen = document.getElementById("messageScreen");

const envelopeWrapper = document.getElementById("envelopeWrapper");
const openButton = document.getElementById("openButton");

const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const errorMessage = document.getElementById("errorMessage");

const togglePassword = document.getElementById("togglePassword");
const backButton = document.getElementById("backButton");
const replayButton = document.getElementById("replayButton");

const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const messageSignature = document.getElementById("messageSignature");

const soundButton = document.getElementById("soundButton");
const soundIcon = document.getElementById("soundIcon");
const soundLabel = document.getElementById("soundLabel");

const rainCanvas = document.getElementById("rainCanvas");
const rainContext = rainCanvas.getContext("2d");


/* ==========================================
   03. GENERAL STATE
========================================== */

let envelopeBusy = false;
let typingTimer = null;
let typingIndex = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ==========================================
   04. SCREEN MANAGEMENT
========================================== */

function showScreen(screen) {

    const screens = [
        introScreen,
        passwordScreen,
        messageScreen
    ];

    screens.forEach(item => {
        item.classList.add("hidden");
    });

    screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });
}


/* ==========================================
   05. ENVELOPE ANIMATION
========================================== */

function startEnvelope() {

    if (envelopeBusy) return;

    envelopeBusy = true;

    envelopeWrapper.classList.add("shaking");

    setTimeout(() => {

        envelopeWrapper.classList.remove("shaking");
        envelopeWrapper.classList.add("opening");

        setTimeout(() => {

            showScreen(passwordScreen);

            passwordInput.value = "";
            passwordInput.focus();

            envelopeBusy = false;

        }, reducedMotion ? 100 : 1200);

    }, reducedMotion ? 50 : 550);

}

openButton.addEventListener("click", startEnvelope);

envelopeWrapper.addEventListener("click", startEnvelope);


/* ==========================================
   06. PASSWORD VISIBILITY
========================================== */

togglePassword.addEventListener("click", () => {

    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
    );

});


/* ==========================================
   07. PASSWORD VALIDATION
========================================== */

passwordForm.addEventListener("submit", event => {

    event.preventDefault();

    const enteredPassword = passwordInput.value;

    if (enteredPassword === SECRET_PASSWORD) {

        errorMessage.classList.remove("show");

        passwordInput.blur();

        showScreen(messageScreen);

        startMessage();

    } else {

        errorMessage.classList.add("show");

        passwordInput.value = "";
        passwordInput.focus();

        passwordInput.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-6px)" },
                { transform: "translateX(6px)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 300,
                iterations: 2
            }
        );

    }

});


/* ==========================================
   08. BACK TO ENVELOPE
========================================== */

backButton.addEventListener("click", () => {

    passwordInput.value = "";

    errorMessage.classList.remove("show");

    envelopeWrapper.classList.remove("opening");

    showScreen(introScreen);

});


/* ==========================================
   09. MESSAGE TYPEWRITER
========================================== */

function startMessage() {

    clearTimeout(typingTimer);

    typingIndex = 0;

    messageTitle.textContent = MESSAGE_TITLE;
    messageText.textContent = "";
    messageSignature.textContent = MESSAGE_SIGNATURE;

    if (reducedMotion) {

        messageText.textContent = MESSAGE_TEXT;

        return;
    }

    typeNextCharacter();

}

function typeNextCharacter() {

    if (typingIndex >= MESSAGE_TEXT.length) {
        return;
    }

    messageText.textContent += MESSAGE_TEXT.charAt(typingIndex);

    typingIndex++;

    typingTimer = setTimeout(
        typeNextCharacter,
        TYPING_SPEED
    );

}


/* ==========================================
   10. REPLAY EXPERIENCE
========================================== */

replayButton.addEventListener("click", () => {

    clearTimeout(typingTimer);

    typingIndex = 0;

    envelopeBusy = false;

    envelopeWrapper.classList.remove(
        "opening",
        "shaking"
    );

    passwordInput.value = "";

    errorMessage.classList.remove("show");

    messageText.textContent = "";

    showScreen(introScreen);

});


/* ==========================================
   11. CINEMATIC RAIN
========================================== */

let rainDrops = [];

let canvasWidth = 0;
let canvasHeight = 0;

function resizeRainCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    rainCanvas.width = canvasWidth * dpr;
    rainCanvas.height = canvasHeight * dpr;

    rainCanvas.style.width = canvasWidth + "px";
    rainCanvas.style.height = canvasHeight + "px";

    rainContext.setTransform(dpr, 0, 0, dpr, 0, 0);

    const amount = Math.min(
        Math.floor(canvasWidth / 5),
        150
    );

    rainDrops = [];

    for (let i = 0; i < amount; i++) {

        rainDrops.push({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            length: 8 + Math.random() * 15,
            speed: 3 + Math.random() * 5,
            opacity: .08 + Math.random() * .2
        });

    }

}

function drawRain() {

    rainContext.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    rainDrops.forEach(drop => {

        rainContext.beginPath();

        rainContext.strokeStyle =
            `rgba(190, 180, 200, ${drop.opacity})`;

        rainContext.lineWidth = .7;

        rainContext.moveTo(drop.x, drop.y);

        rainContext.lineTo(
            drop.x - 2,
            drop.y + drop.length
        );

        rainContext.stroke();

        drop.y += drop.speed;
        drop.x -= .5;

        if (drop.y > canvasHeight) {

            drop.y = -drop.length;

            drop.x = Math.random() * canvasWidth;

        }

        if (drop.x < 0) {
            drop.x = canvasWidth;
        }

    });

    requestAnimationFrame(drawRain);

}

resizeRainCanvas();

window.addEventListener("resize", resizeRainCanvas);

drawRain();


/* ==========================================
   12. OPTIONAL RAIN SOUND
========================================== */

let audioContext = null;
let rainSource = null;
let rainGain = null;

let soundEnabled = false;

async function toggleRainSound() {

    try {

        if (!audioContext) {

            const AudioContextClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextClass) {
                soundLabel.textContent = "الصوت غير مدعوم";
                return;
            }

            audioContext = new AudioContextClass();

            const bufferSize = audioContext.sampleRate * 3;

            const buffer = audioContext.createBuffer(
                1,
                bufferSize,
                audioContext.sampleRate
            );

            const data = buffer.getChannelData(0);

            for (let i = 0; i < bufferSize; i++) {

                data[i] = (Math.random() * 2 - 1) * .3;

            }

            rainSource = audioContext.createBufferSource();

            rainSource.buffer = buffer;
            rainSource.loop = true;

            const filter = audioContext.createBiquadFilter();

            filter.type = "lowpass";
            filter.frequency.value = 1200;

            rainGain = audioContext.createGain();

            rainGain.gain.value = 0;

            rainSource.connect(filter);
            filter.connect(rainGain);
            rainGain.connect(audioContext.destination);

            rainSource.start();

        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        soundEnabled = !soundEnabled;

        rainGain.gain.setTargetAtTime(
            soundEnabled ? 0.035 : 0,
            audioContext.currentTime,
            0.4
        );

        soundButton.classList.toggle(
            "active",
            soundEnabled
        );

        soundIcon.textContent = soundEnabled ? "♫" : "♪";

        soundLabel.textContent = soundEnabled
            ? "إيقاف الصوت"
            : "صوت المطر";

    } catch (error) {

        console.error("Audio error:", error);

        soundLabel.textContent = "تعذر تشغيل الصوت";

    }

}

soundButton.addEventListener("click", toggleRainSound);


/* ==========================================
   13. INITIALIZATION
========================================== */

console.log("THE LAST LETTER is ready.");
