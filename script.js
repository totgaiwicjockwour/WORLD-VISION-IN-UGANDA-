const menuBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}

// 2. Close Menu When a Link Is Clicked
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu?.classList.remove("active");
    });
});

// 3. Contact Form Validation
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all required fields.");
        } else {
            alert("Thank you for contacting World Vision Uganda!");
            contactForm.reset();
        }
    });
}

// 4. Gallery Image Click
const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(function (image) {
    image.addEventListener("click", function () {
        window.open(image.src, "_blank");
    });
});

// 5. Scroll to Top Button
const topButton = document.querySelector("#back-to-top");

if (topButton) {
    window.addEventListener("scroll", function () {
        topButton.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// 6. Automatic Current Year
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
