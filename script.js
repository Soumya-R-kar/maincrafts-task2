document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Contact Form Validation & LocalStorage Saving
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent page refresh

            let name = document.getElementById('name').value.trim();
            let email = document.getElementById('email').value.trim();
            let message = document.getElementById('message').value.trim();

            // Validation: Ensure no empty fields
            if (!name || !email || !message) {
                alert("All fields are required! Please fill out Name, Email, and Message.");
                return;
            }

            // Retrieve existing data from LocalStorage (or create empty array)
            let submissions = JSON.parse(localStorage.getItem('contacts')) || [];
            
            // Create new submission object with current date
            let newSubmission = { 
                name: name, 
                email: email, 
                message: message, 
                date: new Date().toLocaleString() 
            };
            
            // Add to array and save back to LocalStorage
            submissions.push(newSubmission);
            localStorage.setItem('contacts', JSON.stringify(submissions));

            alert("Form submitted successfully! Check the Submissions page.");
            contactForm.reset(); // Clear the form fields
        });
    }

    // 3. Display Saved Submissions on the Submissions Page
    const listContainer = document.getElementById('submissions-list');
    
    if (listContainer) {
        let submissions = JSON.parse(localStorage.getItem('contacts')) || [];
        
        if (submissions.length === 0) {
            listContainer.innerHTML = '<p style="text-align:center; color:var(--text-light);">No submissions yet. Go to the Contact page to send a message!</p>';
        } else {
            // Loop through submissions and create HTML cards
            submissions.forEach(s => {
                listContainer.innerHTML += `
                    <div class="submission-card">
                        <h3>${s.name}</h3>
                        <p class="email"><i class="fas fa-envelope"></i> ${s.email}</p>
                        <p class="message">"${s.message}"</p>
                        <small class="date"><i class="far fa-clock"></i> Submitted on: ${s.date}</small>
                    </div>
                `;
            });
        }
    }
});