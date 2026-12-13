const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");


window.addEventListener("scroll", function () {

    if (window.scrollY >300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click" , function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop - 150 &&
            window.scrollY < sectionTop + sectionHeight -150
        ) {
            currentSection = section.getAttribute("id")
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active")
        }
    })
})

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formFeedback.textContent = 
        "Thank you! Your message has been recorded. ";

    formFeedback.className = "mt-3 text-center text-success";

    contactForm.requestFullscreen();

});