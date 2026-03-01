document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Laptop', price: 1200.00 },
        { id: 2, name: 'Mouse', price: 25.00 },
        { id: 3, name: 'Keyboard', price: 75.00 },
        { id: 4, name: 'Monitor', price: 300.00 }
    ];

    let cart = [];

    const productListDiv = document.getElementById('product-list');
    const cartItemsUl = document.getElementById('cart-items');
    const cartTotalPriceSpan = document.getElementById('cart-total-price');

    // Function to render products in the catalog
    function renderProducts() {
        productListDiv.innerHTML = ''; // Clear existing products
        products.forEach(product => {
            // Create product card elements
            const productCard = document.createElement('div');
            productCard.className = 'product-card';

            const productName = document.createElement('h3');
            productName.textContent = product.name;

            const productPrice = document.createElement('p');
            productPrice.textContent = `$${product.price.toFixed(2)}`;

            const addToCartBtn = document.createElement('button');
            addToCartBtn.textContent = 'Add to Cart';
            addToCartBtn.dataset.productId = product.id; // Store product ID for easy access

            // Check if product is already in cart to disable button
            if (cart.some(item => item.id === product.id)) {
                addToCartBtn.disabled = true;
                addToCartBtn.textContent = 'Added';
            }

            // Attach event listener to Add to Cart button
            addToCartBtn.addEventListener('click', () => addToCart(product));

            // Append elements to product card
            productCard.appendChild(productName);
            productCard.appendChild(productPrice);
            productCard.appendChild(addToCartBtn);

            // Append product card to product list
            productListDiv.appendChild(productCard);
        });
    }

    // Function to add a product to the cart
    function addToCart(product) {
        cart.push(product);
        renderCart();
        renderProducts(); // Re-render products to update button state
    }

    // Function to remove a product from the cart
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        renderCart();
        renderProducts(); // Re-render products to update button state
    }

    // Function to render items in the shopping cart
    function renderCart() {
        cartItemsUl.innerHTML = ''; // Clear existing cart items
        let total = 0;

        if (cart.length === 0) {
            const emptyMessage = document.createElement('li');
            emptyMessage.className = 'cart-item';
            emptyMessage.textContent = 'Your cart is empty.';
            cartItemsUl.appendChild(emptyMessage);
        } else {
            cart.forEach(item => {
                const cartItemLi = document.createElement('li');
                cartItemLi.className = 'cart-item';
                cartItemLi.innerHTML = `
                    <span>${item.name} - $${item.price.toFixed(2)}</span>
                    <button data-product-id="${item.id}">Remove</button>
                `;

                const removeBtn = cartItemLi.querySelector('button');
                removeBtn.addEventListener('click', () => removeFromCart(item.id));

                cartItemsUl.appendChild(cartItemLi);
                total += item.price;
            });
        }

        cartTotalPriceSpan.textContent = total.toFixed(2);
    }

    // Initial render calls
    renderProducts();
    renderCart();
});