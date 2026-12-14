
// Developer typing animation

const typingText = document.getElementById("typing-text");

const roles = [
    "Python Full Stack Developer",
    "Web Developer",
    "Flask Developer",
    "Software Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {

        typingText.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

    } else {

        typingText.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

    }

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex++;

        if (roleIndex >= roles.length) {
            roleIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}

// Dark and Light Mode Toggle

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.textContent = "🌙 Dark Mode";

    } else {

        themeButton.textContent = "☀️ Light Mode";

    }

});

// Animate skill cards when visible

const skillCards = document.querySelectorAll(".skill-card");

const skillObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                skillObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.2
    }
);

skillCards.forEach(function(card) {
    skillObserver.observe(card);
});

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    "#about, #skills, #projects, #resume, #contact"
);

const revealObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});

// Contact Form Validation

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const message = document.getElementById("contact-message").value.trim();

        const status = document.getElementById("form-status");

        if (!name || !email || !message) {
            status.textContent = "Please fill in all fields.";
            return;
        }

        const subject = encodeURIComponent("Portfolio Contact Message");

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage: " + message
        );

        status.textContent = "Opening your email application...";

        window.location.href =
            "mailto:akhilpalle58@gmail.com?subject=" +
            subject + "&body=" + body;

    });

}
