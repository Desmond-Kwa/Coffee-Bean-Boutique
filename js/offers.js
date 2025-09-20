document.addEventListener('DOMContentLoaded', function() {
    const subscribeButtons = document.querySelectorAll('.subscribe-btn');
    const shopNowButtons = document.querySelectorAll('.shop-now-btn');

    // Handle subscription button clicks
    subscribeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            const planName = this.parentElement.querySelector('h3').textContent;
            const price = this.parentElement.querySelector('.price').textContent;

            // Show subscription confirmation
            if (confirm(`Would you like to subscribe to the ${planName} plan for ${price}?`)) {
                alert('Thank you for subscribing! This is a demo site, so no actual subscription will be created.');
            }
        });
    });

    // Handle shop now button clicks
    shopNowButtons.forEach(button => {
        button.addEventListener('click', function() {
            const offer = this.parentElement.querySelector('h3').textContent;
            alert(`Redirecting to shop for ${offer} offer. This is a demo site, so no actual redirection will occur.`);
        });
    });
}); 