   // ================================
// MOBILE NAVIGATION
// ================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("show");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            mainNav.classList.remove("show");
        });
    });
}


// ================================
// BIRTHDAY CALENDAR
// ================================

const calendarDates = document.getElementById("calendarDates");

if (calendarDates && calendarDates.children.length === 0) {
    const firstDay = new Date(2026, 11, 1).getDay();
    const totalDays = 31;

    for (let i = 0; i < firstDay; i++) {
        const blank = document.createElement("span");
        calendarDates.appendChild(blank);
    }

    for (let day = 1; day <= totalDays; day++) {
        const date = document.createElement("span");
        date.textContent = day;

        if (day === 13) {
            date.classList.add("birthday-date");
            date.setAttribute(
                "aria-label",
                "13 Desember, ulang tahun Wellsky"
            );
        }

        calendarDates.appendChild(date);
    }
}


// ================================
// BIRTHDAY CAKE & CANDLES
// ================================

const candles = document.querySelectorAll(".candle");
const wishMessage = document.getElementById("wishMessage");
const relightButton = document.getElementById("relightButton");

candles.forEach(function (candle) {
    candle.addEventListener("click", function () {

        candle.classList.add("off");

        const remaining = document.querySelectorAll(
            ".candle:not(.off)"
        ).length;

        if (remaining === 0) {
            if (wishMessage) {
                wishMessage.textContent =
                    "Your wish is on its way. Semoga bahagia selalu! ♡";
            }

            createConfetti();
        }
    });
});

if (relightButton) {
    relightButton.addEventListener("click", function () {

        candles.forEach(function (candle) {
            candle.classList.remove("off");
        });

        if (wishMessage) {
            wishMessage.textContent =
                "Make a wish, birthday star! ✨";
        }
    });
}


// ================================
// CONFETTI ANIMATION
// ================================

function createConfetti() {

    const symbols = ["✦", "♡", "☘", "✧", "୨୧", "⋆"];

    const colors = [
        "#83ad8d",
        "#8db9dc",
        "#e5aebb",
        "#d9c8ed",
        "#f5d77e"
    ];

    for (let i = 0; i < 30; i++) {

        const piece = document.createElement("span");

        piece.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-30px";
        piece.style.zIndex = "99";
        piece.style.pointerEvents = "none";

        piece.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.fontSize =
            (16 + Math.random() * 18) + "px";

        piece.style.transition =
            "transform 3s ease-in, opacity 3s ease-in";

        document.body.appendChild(piece);

        requestAnimationFrame(function () {

            piece.style.transform =
                `translate(${Math.random() * 120 - 60}px, ${window.innerHeight + 80}px) rotate(${Math.random() * 720}deg)`;

            piece.style.opacity = "0";
        });

        setTimeout(function () {
            piece.remove();
        }, 3200);
    }
}


// ================================
// FUTURE MESSAGE
// ================================

const futureMessage = document.getElementById("futureMessage");
const saveMessage = document.getElementById("saveMessage");
const savedMessage = document.getElementById("savedMessage");

if (futureMessage && saveMessage && savedMessage) {

    saveMessage.addEventListener("click", async function () {

        const message = futureMessage.value.trim();

        if (message === "") {
            savedMessage.textContent =
                "Tulis pesan kecilmu dulu, ya. ♡";
            return;
        }

        try {

            await navigator.clipboard.writeText(message);

            savedMessage.textContent =
                "Pesanmu berhasil disalin! Simpan di tempat favoritmu. ☘";

        } catch (error) {

            futureMessage.select();

            savedMessage.textContent =
                "Pesan sudah siap. Silakan salin secara manual, ya!";
        }
    });
}


// ================================
// BACK TO TOP
// ================================

const backTop = document.getElementById("backTop");

if (backTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 450) {
            backTop.style.display = "block";
        } else {
            backTop.style.display = "none";
        }

    });

    backTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}


// ================================
// BACKGROUND MUSIC AUTOPLAY
// ================================

const birthdayMusic = document.getElementById("birthdayMusic");

if (birthdayMusic) {

    birthdayMusic.volume = 0.5;

    function startBirthdayMusic() {
        birthdayMusic.play().catch(function () {
            // Autoplay mungkin diblokir browser.
        });

        document.removeEventListener("pointerdown", startBirthdayMusic);
        document.removeEventListener("keydown", startBirthdayMusic);
    }

    function tryAutoplay() {

        birthdayMusic.play().catch(function () {

            // Jika autoplay ditolak,
            // musik dimulai setelah pengunjung berinteraksi.

            document.addEventListener(
                "pointerdown",
                startBirthdayMusic
            );

            document.addEventListener(
                "keydown",
                startBirthdayMusic
            );
        });
    }

    if (document.readyState === "complete") {
        tryAutoplay();
    } else {
        window.addEventListener("load", tryAutoplay, {
            once: true
        });
    }
}