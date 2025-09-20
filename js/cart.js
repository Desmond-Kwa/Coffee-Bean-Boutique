document.addEventListener('DOMContentLoaded', function() {
    const cartItems = document.querySelector('.cart-items');
    const emptyCart = document.querySelector('.empty-cart');
    const cartContainer = document.querySelector('.cart-container');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Load cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Update cart display
    function updateCart() {
        if (cart.length === 0) {
            cartContainer.style.display = 'none';
            emptyCart.style.display = 'block';
            return;
        }

        cartContainer.style.display = 'grid';
        emptyCart.style.display = 'none';

        // Clear current cart display
        cartItems.innerHTML = '';

        // Add each item to the cart display
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p class="price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn minus" data-index="${index}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" data-index="${index}">+</button>
                </div>
                <button class="remove-item" data-index="${index}">×</button>
            `;
            cartItems.appendChild(cartItem);
        });

        // Update totals
        updateTotals();
    }

    // Update cart totals
    function updateTotals() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 0 ? 5.99 : 0;
        const total = subtotal + shipping;

        subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        shippingElement.textContent = `$${shipping.toFixed(2)}`;
        totalElement.textContent = `$${total.toFixed(2)}`;
    }

    // Event delegation for cart item controls
    cartItems.addEventListener('click', function(e) {
        const index = e.target.dataset.index;
        
        if (e.target.classList.contains('quantity-btn')) {
            if (e.target.classList.contains('plus')) {
                cart[index].quantity++;
            } else if (e.target.classList.contains('minus')) {
                cart[index].quantity--;
                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
            }
            saveCart();
            updateCart();
        } else if (e.target.classList.contains('remove-item')) {
            cart.splice(index, 1);
            saveCart();
            updateCart();
        }
    });

    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Checkout button handler
    checkoutBtn.addEventListener('click', function() {
        if (cart.length > 0) {
            alert('Thank you for your order! This is a demo site, so no actual purchase will be made.');
            cart = [];
            saveCart();
            updateCart();
        }
    });

    // Initial cart update
    updateCart();
}); 