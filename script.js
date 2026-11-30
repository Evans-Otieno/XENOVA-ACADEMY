/* =====================================
   XENOVA ACADEMY - JAVASCRIPT
   Learn • Innovate • Excel
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. COURSE SEARCH
    const searchInput = document.getElementById("courseSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchTerm = this.value.toLowerCase().trim();

            const cards = document.querySelectorAll(
                ".course-card, .unit-card, [data-search]"
            );

            cards.forEach(function (card) {
                const content = card.textContent.toLowerCase();
                const keywords = (
                    card.getAttribute("data-search") || ""
                ).toLowerCase();

                card.style.display =
                    content.includes(searchTerm) ||
                    keywords.includes(searchTerm)
                        ? ""
                        : "none";
            });
        });
    }

    // 2. MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });
    }

    // 3. EXPANDABLE CONTENT
    const expandButtons = document.querySelectorAll(
        "[data-expand]"
    );

    expandButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const targetId = this.getAttribute("data-expand");
            const target = document.getElementById(targetId);

            if (!target) return;

            const isHidden = target.hidden;
            target.hidden = !isHidden;

            this.textContent = isHidden
                ? "Show less"
                : "Read more";
        });
    });

    // 4. BACK TO TOP BUTTON
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // 5. QUIZ FEEDBACK
    const quizButtons = document.querySelectorAll(
        "[data-check-answer]"
    );

    quizButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const question = this.closest("[data-quiz-question]");

            if (!question) return;

            const selected = question.querySelector(
                'input[type="radio"]:checked'
            );

            const feedback = question.querySelector(
                "[data-quiz-feedback]"
            );

            if (!selected || !feedback) {
                if (feedback) {
                    feedback.textContent =
                        "Please select an answer first.";
                }
                return;
            }

            const correctAnswer =
                question.getAttribute("data-correct");

            const isCorrect =
                selected.value === correctAnswer;

            feedback.textContent = isCorrect
                ? "Correct! Well done."
                : "Not quite. Review the lesson and try again.";

            feedback.setAttribute(
                "role",
                "status"
            );
        });
    });

    // 6. CURRENT YEAR IN FOOTER
    const yearElements = document.querySelectorAll(
        "[data-current-year]"
    );

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // 7. CLOSE MOBILE MENU AFTER CLICKING A LINK
    if (mainNav) {
        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                mainNav.classList.remove("active");

                if (menuToggle) {
                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            });
        });
    }

});
