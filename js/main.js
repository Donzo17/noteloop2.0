document.addEventListener('DOMContentLoaded', () => {
    const enrollForm = document.getElementById('enrollForm');
    const statusMsg = document.getElementById('formStatus');
    const heroBtn = document.getElementById('heroBtn');

    // 1. Smooth Scroll for Hero Button
    heroBtn.addEventListener('click', () => {
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    });

    // 2. Form Submission Handling
    enrollForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents page reload

        const name = document.getElementById('name').value;
        
        // Show success message
        statusMsg.style.color = "green";
        statusMsg.innerText = `Thank you, ${name}! We will contact you shortly regarding your enquiry.`;

        // Clear form
        enrollForm.reset();
        
        // Console log for developers
        console.log("Form successfully submitted for Excellence Group.");
    });
});