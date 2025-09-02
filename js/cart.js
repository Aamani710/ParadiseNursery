// Simple cart functionality using localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(span => span.textContent = count);
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, price: parseFloat(price), quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="images/plant${index+1}.jpg" alt="${item.name}">
            <span>${item.name}</span>
            <span>Rs.${item.price}</span>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="removeItem(${index})">Delete</button>
            <span>Total: Rs.${(item.price * item.quantity).toFixed(2)}</span>
        `;
        container.appendChild(div);
    });

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById('total-items').textContent = totalItems;
    document.getElementById('total-cost').textContent = totalCost.toFixed(2);
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Add to Cart buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const parent = e.target.closest('.product');
        addToCart(parent.dataset.name, parent.dataset.price);
        alert(`${parent.dataset.name} added to cart`);
    });
});

// Initialize
updateCartCount();
if (document.getElementById('cart-items')) {
    renderCart();
}