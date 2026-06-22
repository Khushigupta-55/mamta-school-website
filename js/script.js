console.log("Mamta Saraswati Balika Vidya Mandir Website Loaded");

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank You! Your message has been submitted successfully.");

        contactForm.reset();

    });
}