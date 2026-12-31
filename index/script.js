document.addEventListener("DOMContentLoaded", function () {

    const language = document.getElementById("language");

    language.addEventListener("change", function () {

        const selectedLanguage = language.value;

        // Change all page text
        document.querySelectorAll("[data-en]").forEach(function (element) {

            element.textContent =
                element.getAttribute("data-" + selectedLanguage);

        });

        // Change HTML language
        document.documentElement.lang = selectedLanguage;

        // Change page title
        if (selectedLanguage === "ml") {
            document.title = "സ്മാർട്ട് ആർത്തവചക്ര ട്രാക്കറും ബോധവൽക്കരണ സംവിധാനവും";
        } else {
            document.title = "Smart Menstrual Cycle Tracker and Awareness System";
        }

    });

});
// AWARENESS SCROLL ANIMATION

const awareness = document.querySelector(".awareness");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            awareness.classList.add("show");
            observer.unobserve(awareness);
        }

    });

}, {
    threshold: 0.15
});

observer.observe(awareness);
// MEMORY MATCHING GAME

const memoryEmojis = ["🌸", "🌷", "🦋", "🌼", "🌸", "🌷", "🦋", "🌼"];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

function startMemoryGame() {
    const gameBoard = document.getElementById("memory-game");

    if (!gameBoard) return;

    gameBoard.innerHTML = "";
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    matchedPairs = 0;

    const shuffledEmojis = [...memoryEmojis]
        .sort(() => Math.random() - 0.5);

    shuffledEmojis.forEach((emoji) => {
        const card = document.createElement("button");

        card.className = "memory-card";
        card.textContent = "❔";
        card.dataset.emoji = emoji;

        card.addEventListener("click", function () {
            if (lockBoard || card === firstCard || card.classList.contains("matched")) {
                return;
            }

            card.textContent = emoji;

            if (!firstCard) {
                firstCard = card;
                return;
            }

            secondCard = card;
            lockBoard = true;

            if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
                firstCard.classList.add("matched");
                secondCard.classList.add("matched");

                matchedPairs++;
                firstCard = null;
                secondCard = null;
                lockBoard = false;

                if (matchedPairs === 4) {
                    document.getElementById("memory-message").textContent =
                        "Congratulations! You matched all the pairs! 🎉";
                }
            } else {
                setTimeout(() => {
                    firstCard.textContent = "❔";
                    secondCard.textContent = "❔";

                    firstCard = null;
                    secondCard = null;
                    lockBoard = false;
                }, 800);
            }
        });

        gameBoard.appendChild(card);
    });

    document.getElementById("memory-message").textContent =
        "Find all matching pairs! 🌸";
}
function openMemoryGame() {

    document.getElementById("memory-game-section").style.display = "block";

    document.getElementById("memory-game-section")
        .scrollIntoView({ behavior: "smooth" });

}