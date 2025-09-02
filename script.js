// Function to show project details
function showProject(projectName) {
    alert(`You clicked on ${projectName}! More details coming soon.`);
}

// Handle contact form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
});