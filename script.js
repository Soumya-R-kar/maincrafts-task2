// Form Validation as requested in Task 2
function validateForm() {
    let name = document.forms["contactForm"]["name"].value;
    let email = document.forms["contactForm"]["email"].value;
    
    if (name == "" || email == "") {
        alert("Name and Email must be filled out!");
        return false;
    }
    
    // If validation passes, show a success message (simulating backend submission)
    alert("Thank you! Your message has been sent successfully.");
    return true;
}

// Bonus: Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});