const contactButton = document.getElementById("contactInfo");
const navbarEl = document.querySelector(".navbar");
const hamburgerEl = document.querySelector(".hamburger");

contactButton.addEventListener('click', function() {
    alert("Thank you!! Please contact my G-Mail for further information: athar.fahrulloh@gmail.com");
});

hamburgerEl.addEventListener("click", () => {
    navbarEl.classList.toggle('navbar--open');
    hamburgerEl.classList.toggle('hamburger--open');
})

navbarEl.addEventListener("click", () => {
    navbarEl.classList.remove('navbar--open');
    hamburgerEl.classList.remove('hamburger--open');
})