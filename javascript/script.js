document.addEventListener('DOMContentLoaded', function() {
    
    // --- Feature 1: Console Check ---
    console.log("Portfolio Website Loaded Successfully!");

    // --- Feature 2: Contact Form Validation (For Comments.html) ---
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Prevent the actual PHP submit for demonstration purposes
            // Remove this line if you connect a real backend later
            e.preventDefault(); 

            // Get values
            const nameInput = document.getElementById('name');
            const messageInput = document.getElementById('comment');
            
            // Simple Validation
            if (nameInput.value.trim() === "" || messageInput.value.trim() === "") {
                alert("Please fill out all required fields.");
                return;
            }

            // Success Simulation
            alert(`Thank you, ${nameInput.value}! Your message regarding "${document.getElementById('topic').value}" has been sent.`);
            
            // Clear the form
            contactForm.reset();
        });
    }

    // --- Feature 3: Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Feature 4: Dynamic Current Year in Footer ---
    const footerText = document.querySelector('footer p');
    if(footerText) {
        const currentYear = new Date().getFullYear();
        // Preserves the name, updates the year automatically
        footerText.innerHTML = `&copy; ${currentYear} Sandra Mae Edward. All Rights Reserved.`;
    }
});