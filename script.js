let cart = [];

function formatPrice(amount) {
    return amount.toLocaleString('en-US') + 'L.L';
}

function showToast(itemName) {
    const toast = document.getElementById('toast');
    toast.textContent = `تمت إضافة "${itemName}" إلى السلة`;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
    showToast(name);
}

function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const notesSection = document.getElementById('cart-notes-section');
    const countEl = document.getElementById('cart-count');
    const floatingTotalEl = document.getElementById('floating-total');
    const totalEl = document.getElementById('cart-total');

    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalQty += item.qty;
        totalPrice += item.price * item.qty;
    });

    countEl.textContent = totalQty;
    floatingTotalEl.textContent = formatPrice(totalPrice);
    totalEl.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart-msg">السلة فارغة حالياً.. اختر وجبتك المفضلة من القائمة!</p>';
        notesSection.style.display = 'none';
        return;
    }

    notesSection.style.display = 'flex';
    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-sub">${formatPrice(item.price)} × ${item.qty} = ${formatPrice(item.price * item.qty)}</div>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                <span class="qty-num">${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
}

function sendOrderToWhatsApp() {
    if (cart.length === 0) {
        alert('يرجى إضافة صنف واحد على الأقل إلى السلة قبل إرسال الطلب.');
        return;
    }

    const phoneNumber = '96170116818';
    const address = document.getElementById('customer-address').value.trim();
    const notes = document.getElementById('order-notes').value.trim();

    let message = `*طلب جديد - مطعم من عند يوسف* 🍔\n`;
    message += `--------------------------\n`;

    let total = 0;
    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        message += `• ${item.qty} × ${item.name} = *${formatPrice(subtotal)}*\n`;
    });

    message += `--------------------------\n`;
    message += `*المجموع الكلي: ${formatPrice(total)}*\n`;

    if (address) {
        message += `📍 *العنوان:* ${address}\n`;
    }
    if (notes) {
        message += `📝 *ملاحظات:* ${notes}\n`;
    }

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}
