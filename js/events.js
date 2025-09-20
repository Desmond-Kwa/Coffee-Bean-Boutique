document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('registration-modal');
    const registerButtons = document.querySelectorAll('.register-btn');
    const closeModal = document.querySelector('.close-modal');
    const registrationForm = document.getElementById('registration-form');
    const eventTypeInput = document.getElementById('event-type');

    // Open modal when register button is clicked
    registerButtons.forEach(button => {
        button.addEventListener('click', function() {
            const eventType = this.getAttribute('data-event');
            eventTypeInput.value = eventType;
            modal.style.display = 'flex';
        });
    });

    // Close modal when X is clicked
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Handle form submission
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            eventType: eventTypeInput.value
        };

        // Here you would typically send this data to your backend
        console.log('Registration submitted:', formData);
        
        // Show success message
        alert('Registration successful! We will send you a confirmation email shortly.');
        
        // Reset form and close modal
        registrationForm.reset();
        modal.style.display = 'none';
    });
}); 