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