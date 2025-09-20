// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const navLinks = document.querySelector('.nav-links');
    const logo = document.querySelector('.logo');

    if (logo) {
        logo.addEventListener('click', function() {
            navLinks.classList.toggle('show');
        });
    }

    // Modal for first-time visitors
    function showWelcomeModal() {
        if (!localStorage.getItem('hasVisited')) {
            const modal = document.createElement('div');
            modal.className = 'welcome-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <h2>Welcome to Coffee Bean Boutique!</h2>
                    <p>Get 10% off your first order when you sign up for our newsletter.</p>
                    <form id="newsletter-form">
                        <input type="email" placeholder="Enter your email" required>
                        <button type="submit">Sign Up</button>
                    </form>
                    <button class="close-modal">×</button>
                </div>
            `;
            document.body.appendChild(modal);

            // Close modal functionality
            const closeBtn = modal.querySelector('.close-modal');
            closeBtn.addEventListener('click', () => {
                modal.remove();
                localStorage.setItem('hasVisited', 'true');
            });

            // Form submission
            const form = modal.querySelector('#newsletter-form');
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = form.querySelector('input[type="email"]').value;
                // Here you would typically send this to your backend
                console.log('Newsletter signup:', email);
                modal.remove();
                localStorage.setItem('hasVisited', 'true');
            });
        }
    }

    // Call the modal function
    showWelcomeModal();

    // Hero Slideshow
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    // Show the first slide
    slides[0].classList.add('active');

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);

    // Cart functionality
    const cart = {
        items: [],
        total: 0,
        
        addItem: function(product) {
            const existingItem = this.items.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.items.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }
            
            this.updateTotal();
            this.updateCartDisplay();
            this.saveCart();
        },
        
        removeItem: function(productId) {
            this.items = this.items.filter(item => item.id !== productId);
            this.updateTotal();
            this.updateCartDisplay();
            this.saveCart();
        },
        
        updateTotal: function() {
            this.total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        },
        
        updateCartDisplay: function() {
            const cartCount = document.querySelector('.cart-count');
            const miniCartItems = document.querySelector('.mini-cart-items');
            const totalAmount = document.querySelector('.total-amount');
            
            // Update cart count
            const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            // Update mini cart items
            if (this.items.length === 0) {
                miniCartItems.innerHTML = '<div class="mini-cart-empty">Your cart is empty</div>';
            } else {
                miniCartItems.innerHTML = this.items.map(item => `
                    <div class="mini-cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="mini-cart-item-details">
                            <div class="mini-cart-item-title">${item.name}</div>
                            <div class="mini-cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="mini-cart-item-quantity">Qty: ${item.quantity}</div>
                        </div>
                    </div>
                `).join('');
            }
            
            // Update total amount
            totalAmount.textContent = `$${this.total.toFixed(2)}`;
        },
        
        saveCart: function() {
            localStorage.setItem('cart', JSON.stringify({
                items: this.items,
                total: this.total
            }));
        },
        
        loadCart: function() {
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                const { items, total } = JSON.parse(savedCart);
                this.items = items;
                this.total = total;
                this.updateCartDisplay();
            }
        }
    };
    
    // Load cart on page load
    cart.loadCart();
    
    // Add click handlers to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.coffee-card, .equipment-card');
            const product = {
                id: card.dataset.id,
                name: card.querySelector('h3').textContent,
                price: parseFloat(card.querySelector('.price').textContent.replace('$', '')),
                image: card.querySelector('img').src
            };
            cart.addItem(product);
        });
    });
}); 