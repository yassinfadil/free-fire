let cart = [];

// ⚠️ عدل البيانات هنا لتناسب حساباتك الشخصية:
const MY_WHATSAPP_NUMBER = "212600000000"; // رقم الواتساب بدون أصفار أو علامة +
const MY_PAYPAL_EMAIL = "your-paypal-email@example.com"; // إيميل الباي بال لاستلام الأموال

// إضافة منتج للعربة
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCartUI();
}

// حذف منتج من العربة
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// تحديث واجهة العربة وحساب المجموع
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalContainer = document.getElementById('cart-total-value');
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: #aaa; text-align: center;" id="empty-msg">العربة فارغة</p>';
        totalContainer.innerText = "$0.00";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `
            <div>
                <strong>${item.name}</strong> <br>
                <small>${item.quantity} × $${item.price}</small>
            </div>
            <div>
                <span style="margin-left:10px;">$${itemTotal.toFixed(2)}</span>
                <button onclick="removeFromCart(${item.id})">❌</button>
            </div>
        `;
        cartItemsContainer.appendChild(li);
    });

    totalContainer.innerText = `$${total.toFixed(2)}`;
}

// نظام الدفع عبر الواتساب
function checkoutWhatsApp() {
    const playerId = document.getElementById('player-id').value.trim();
    if (!playerId) {
        alert('الرجاء إدخال ID اللاعب أولاً لشحن الحساب!');
        return;
    }
    if (cart.length === 0) {
        alert('عربتك فارغة! أضف بعض المنتجات أولاً.');
        return;
    }

    let message = `🔥 *طلب شحن Free Fire جديد* 🔥\n\n`;
    message += `🆔 *ID اللاعب:* ${playerId}\n`;
    message += `----------------------------\n`;
    
    let total = 0;
    cart.forEach(item => {
        message += `📦 *${item.name}* (العدد: ${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}\n`;
        total += item.price * item.quantity;
    });

    message += `----------------------------\n`;
    message += `💰 *المجموع الكلي:* $${total.toFixed(2)}\n\n`;
    message += `أريد تأكيد الطلب وطريقة الدفع المتاحة.`;

    const urlEncodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${urlEncodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// نظام الدفع عبر باي بال
function checkoutPayPal() {
    const playerId = document.getElementById('player-id').value.trim();
    if (!playerId) {
        alert('الرجاء إدخال ID اللاعب لربطه بالفاتورة!');
        return;
    }
    if (cart.length === 0) {
        alert('العربة فارغة!');
        return;
    }

    let total = 0;
    let itemNames = [];
    cart.forEach(item => {
        total += item.price * item.quantity;
        itemNames.push(`${item.name}(x${item.quantity})`);
    });

    const description = `شحن Free Fire لـ ID: ${playerId} - [${itemNames.join(', ')}]`;
    const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(MY_PAYPAL_EMAIL)}&amount=${total.toFixed(2)}&currency_code=USD&item_name=${encodeURIComponent(description)}`;

    window.open(paypalUrl, '_blank');
}