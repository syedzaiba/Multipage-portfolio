// ===============================
// Portfolio JavaScript
// Syed Zaiba Nigar
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("theme-toggle");

    if (themeBtn) {

        themeBtn.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            if (currentTheme === "dark") {

                document.documentElement.removeAttribute("data-theme");
                themeBtn.textContent = "🌙";

            } else {

                document.documentElement.setAttribute(
                    "data-theme",
                    "dark"
                );

                themeBtn.textContent = "☀️";
            }

        });

    }
    // =====================================
    // CONTACT FORM VALIDATION
    // =====================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const subject = document.getElementById("subject");
            const message = document.getElementById("message");
            const formMessage = document.getElementById("form-message");

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                name.value.trim() === "" ||
                email.value.trim() === "" ||
                subject.value.trim() === "" ||
                message.value.trim() === ""
            ) {

                formMessage.textContent =
                    "Please fill in all required fields.";

                formMessage.style.color = "#dc2626";

                return;
            }

            if (!emailPattern.test(email.value)) {

                formMessage.textContent =
                    "Please enter a valid email address.";

                formMessage.style.color = "#dc2626";

                return;
            }

            formMessage.textContent =
                "Message validation successful! Form is ready for submission.";

            formMessage.style.color = "#16a34a";

            contactForm.reset();

        });

    }

    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const animatedElements = document.querySelectorAll(
        ".skill-card, .achievement-card, .experience-card, .project-highlight"
    );

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        }, {
            threshold: 0.15,
        }
    );

    animatedElements.forEach((element) => {

        element.style.opacity = "0";
        element.style.transform =
            "translateY(40px)";
        element.style.transition =
            "all 0.8s ease";

        observer.observe(element);

    });

    // =====================================
    // ACTIVE NAVIGATION LINK
    // =====================================

    const currentPage =
        window.location.pathname.split("/").pop();

    const navLinks =
        document.querySelectorAll(".nav-links a");

    navLinks.forEach((link) => {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active-link");

        }

    });

});