
console.log("Mamta Saraswati Balika Vidya Mandir Website Loaded");

const contactForm = document.getElementById("contactForm");

// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if(menuToggle && navbar){
    menuToggle.addEventListener("click", function(){
        navbar.classList.toggle("active");
    });
}

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank You! Your message has been submitted successfully.");

        contactForm.reset();

    });
}
