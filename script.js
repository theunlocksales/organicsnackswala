/* ========================================
   ORGANIC SNACKS WALA - MAIN JAVASCRIPT
   ======================================== */

// ========== GLOBAL VARIABLES ==========
let cart = [];
let currentLanguage = 'en';
let bookingCounter = Math.floor(Math.random() * 1000) + 1;

// Product Data
const products = [
    {
        name: 'Meethi Ke Laddu',
        nameHi: 'मीठी के लड्डू',
        price: 2000,
        emoji: '🍯',
        badge: 'Best Seller',
        badgeHi: 'सर्वश्रेष्ठ विक्रेता',
        benefits: [
            'Rich in natural antioxidants',
            'Improves digestive health',
            'Boosts energy naturally',
            'Perfect for metabolism',
            'Strengthens immune system'
        ],
        benefitsHi: [
            'प्राकृतिक एंटीऑक्सीडेंट से भरपूर',
            'पाचन स्वास्थ्य में सुधार',
            'स्वाभाविक रूप से ऊर्जा बढ़ाता है',
            'चयापचय के लिए एकदम सही',
            'प्रतिरक्षा प्रणाली को मजबूत करता है'
        ],
        description: 'Our signature Meethi Ke Laddu combines traditional sweetness with modern health consciousness. Made with pure organic jaggery and whole wheat.',
        descriptionHi: 'हमारा सिग्नेचर मीठी के लड्डू पारंपरिक मिठास को आधुनिक स्वास्थ्य चेतना के साथ जोड़ता है। शुद्ध जैविक गुड़ और पूरे गेहूं से बनाया गया।'
    },
    {
        name: 'Gond Ke Laddu',
        nameHi: 'गोंद के लड्डू',
        price: 2000,
        emoji: '🌰',
        badge: 'Premium',
        badgeHi: 'प्रीमियम',
        benefits: [
            'Strengthens bones & joints',
            'Anti-inflammatory properties',
            'Increases flexibility',
            'Great for arthritis relief',
            'Supports bone density'
        ],
        benefitsHi: [
            'हड्डियों और जोड़ों को मजबूत करता है',
            'सूजन रोधी गुण',
            'लचीलापन बढ़ाता है',
            'गठिया से राहत के लिए बढ़िया',
            'हड्डियों के घनत्व का समर्थन करता है'
        ],
        description: 'Ancient Ayurvedic recipe specifically formulated for bone and joint health. Gond (edible gum) combined with premium dry fruits.',
        descriptionHi: 'प्राचीन आयुर्वेदिक नुस्खा विशेष रूप से हड्डियों और जोड़ों के स्वास्थ्य के लिए तैयार किया गया। गोंद (खाने योग्य गोंद) प्रीमियम सूखे मेवों के साथ मिलाया गया।'
    },
    {
        name: 'Sott Ke Laddu',
        nameHi: 'सोंठ के लड्डू',
        price: 2000,
        emoji: '🌾',
        badge: 'Natural',
        badgeHi: 'प्राकृतिक',
        benefits: [
            'Natural cooling properties',
            'Aids digestion naturally',
            'Supports gut health',
            'Reduces inflammation',
            'Perfect for summer'
        ],
        benefitsHi: [
            'प्राकृतिक शीतलन गुण',
            'स्वाभाविक रूप से पाचन में सहायता',
            'आंत स्वास्थ्य का समर्थन करता है',
            'सूजन कम करता है',
            'गर्मियों के लिए एकदम सही'
        ],
        description: 'Perfect for hot Indian summers! These cooling laddus aid digestion while providing essential nutrients.',
        descriptionHi: 'गर्म भारतीय गर्मियों के लिए एकदम सही! ये शीतलन लड्डू आवश्यक पोषक तत्व प्रदान करते हुए पाचन में सहायता करते हैं।'
    },
    {
        name: 'Khajur Ke Laddu',
        nameHi: 'खजूर के लड्डू',
        price: 2000,
        emoji: '🍂',
        badge: 'Energy Boost',
        badgeHi: 'ऊर्जा बूस्ट',
        benefits: [
            'Rich in natural sugars',
            'Instant energy boost',
            'Improves blood quality',
            'High in fiber & minerals',
            'Strengthens muscles'
        ],
        benefitsHi: [
            'प्राकृतिक शर्करा से भरपूर',
            'तत्काल ऊर्जा बढ़ावा',
            'रक्त गुणवत्ता में सुधार',
            'फाइबर और खनिजों में उच्च',
            'मांसपेशियों को मजबूत करता है'
        ],
        description: 'Energy-packed laddus made with premium dates and natural ingredients. Perfect pre-workout snack for instant vitality.',
        descriptionHi: 'प्रीमियम खजूर और प्राकृतिक सामग्री से बने ऊर्जा से भरपूर लड्डू। तत्काल जीवन शक्ति के लिए एकदम सही प्री-वर्कआउट स्नैक।'
    }
];

// ========== LANGUAGE TOGGLE ==========
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    document.getElementById('langText').textContent = currentLanguage === 'en' ? 'हिंदी' : 'English';
    
    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(element => {
        if (currentLanguage === 'hi' && element.getAttribute('data-hi')) {
            element.textContent = element.getAttribute('data-hi');
        } else if (currentLanguage === 'en' && element.getAttribute('data-en')) {
            element.textContent = element.getAttribute('data-en');
        }
    });

    // Update cart display
    updateCartDisplay();
}

// ========== NAVIGATION ==========
function toggleMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        if (!event.target.closest('.hamburger') && !event.target.closest('.nav-menu')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// ========== SCROLL FUNCTIONS ==========
function scrollToBooking() {
    const bookingSection = document.getElementById('bookingSection');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
            element.classList.add('animated');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// ========== CART MANAGEMENT ==========
function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }

    updateCartDisplay();
    showNotification(
        currentLanguage === 'en' ? '✓ Added to cart successfully!' : '✓ कार्ट में सफलतापूर्वक जोड़ा गया!',
        'success'
    );

    // Save to localStorage
    localStorage.setItem('organicSnacksCart', JSON.stringify(cart));
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
    localStorage.setItem('organicSnacksCart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotalWeight = document.getElementById('cartTotalWeight');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartDiscount = document.getElementById('cartDiscount');
    const cartDiscountRow = document.getElementById('cartDiscountRow');
    const cartTotal = document.getElementById('cartTotal');

    let totalItems = 0;
    let totalWeight = 0;
    let subtotal = 0;

    // Update cart count
    cart.forEach(item => {
        totalItems += item.quantity;
        totalWeight += item.quantity;
        subtotal += item.price * item.quantity;
    });

    if (cartCount) cartCount.textContent = totalItems;

    // Update cart items display
    if (cartItems) {
        if (cart.length === 0) {
            const emptyText = currentLanguage === 'en' 
                ? 'Your cart is empty. Start adding some healthy goodness!' 
                : 'आपकी कार्ट खाली है। कुछ स्वस्थ अच्छाई जोड़ना शुरू करें!';
            cartItems.innerHTML = `<p class="empty-cart">${emptyText}</p>`;
        } else {
            let html = '';
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                html += `
                    <div class="cart-item">
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">
                                ₹${item.price.toLocaleString('en-IN')}/kg × ${item.quantity}kg = 
                                <span class="cart-item-total">₹${itemTotal.toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                        <button class="cart-item-remove" onclick="removeFromCart(${index})">×</button>
                    </div>
                `;
            });
            cartItems.innerHTML = html;
        }
    }

    // Calculate discount
    let discount = 0;
    let total = subtotal;
    
    if (totalWeight >= 2) {
        discount = Math.round(subtotal * 0.1);
        total = subtotal - discount;
    }

    // Update summary
    if (cartTotalWeight) cartTotalWeight.textContent = totalWeight;
    if (cartSubtotal) cartSubtotal.textContent = subtotal.toLocaleString('en-IN');
    if (cartDiscount) cartDiscount.textContent = discount.toLocaleString('en-IN');
    if (cartTotal) cartTotal.textContent = total.toLocaleString('en-IN');
    
    if (cartDiscountRow) {
        cartDiscountRow.style.display = totalWeight >= 2 ? 'flex' : 'none';
    }
}

function openCart() {
    document.getElementById('cartModal').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function proceedToBooking() {
    closeCart();
    scrollToBooking();
}

// ========== BOOKING FORM ==========
let productItemCount = 1;

function addProductItem() {
    const productsList = document.getElementById('productsList');
    const newIndex = productItemCount;
    
    const newItem = document.createElement('div');
    newItem.className = 'product-selection-item';
    newItem.setAttribute('data-index', newIndex);
    
    const selectLabel = currentLanguage === 'en' ? 'Select Product *' : 'उत्पाद चुनें *';
    const qtyLabel = currentLanguage === 'en' ? 'Quantity (KG) *' : 'मात्रा (किलो) *';
    
    newItem.innerHTML = `
        <div class="form-row">
            <div class="form-group" style="flex: 2;">
                <label>${selectLabel}</label>
                <select class="product-select" required onchange="calculateBookingTotal()">
                    <option value="">Choose product...</option>
                    <option value="Meethi Ke Laddu|2000">Meethi Ke Laddu - ₹2,000/kg</option>
                    <option value="Gond Ke Laddu|2000">Gond Ke Laddu - ₹2,000/kg</option>
                    <option value="Sott Ke Laddu|2000">Sott Ke Laddu - ₹2,000/kg</option>
                    <option value="Khajur Ke Laddu|2000">Khajur Ke Laddu - ₹2,000/kg</option>
                </select>
            </div>
            <div class="form-group">
                <label>${qtyLabel}</label>
                <div class="quantity-selector">
                    <button type="button" class="qty-btn" onclick="changeQuantity(${newIndex}, -1)">−</button>
                    <input type="number" class="qty-input" value="1" min="1" max="50" onchange="calculateBookingTotal()" required>
                    <button type="button" class="qty-btn" onclick="changeQuantity(${newIndex}, 1)">+</button>
                </div>
            </div>
            <div class="form-group">
                <label>&nbsp;</label>
                <button type="button" class="btn-remove" onclick="removeProductItem(${newIndex})">
                    <span>🗑️</span>
                </button>
            </div>
        </div>
    `;
    
    productsList.appendChild(newItem);
    productItemCount++;
    
    // Show remove button for all items
    updateRemoveButtons();
}

function removeProductItem(index) {
    const item = document.querySelector(`.product-selection-item[data-index="${index}"]`);
    if (item) {
        item.remove();
        calculateBookingTotal();
        updateRemoveButtons();
    }
}

function updateRemoveButtons() {
    const items = document.querySelectorAll('.product-selection-item');
    items.forEach((item, idx) => {
        const removeBtn = item.querySelector('.btn-remove');
        if (removeBtn) {
            removeBtn.style.display = items.length > 1 ? 'block' : 'none';
        }
    });
}

function changeQuantity(index, delta) {
    const item = document.querySelector(`.product-selection-item[data-index="${index}"]`);
    if (item) {
        const input = item.querySelector('.qty-input');
        let value = parseInt(input.value) || 1;
        value = Math.max(1, value + delta);
        input.value = value;
        calculateBookingTotal();
    }
}

function calculateBookingTotal() {
    const items = document.querySelectorAll('.product-selection-item');
    let totalWeight = 0;
    let subtotal = 0;

    items.forEach(item => {
        const select = item.querySelector('.product-select');
        const qtyInput = item.querySelector('.qty-input');
        
        if (select.value && qtyInput.value) {
            const [productName, priceStr] = select.value.split('|');
            const price = parseInt(priceStr);
            const qty = parseInt(qtyInput.value) || 0;
            
            totalWeight += qty;
            subtotal += price * qty;
        }
    });

    // Calculate discount
    let discount = 0;
    let total = subtotal;
    
    if (totalWeight >= 2) {
        discount = Math.round(subtotal * 0.1);
        total = subtotal - discount;
    }

    // Update displays
    const totalWeightEl = document.getElementById('totalWeight');
    const subtotalEl = document.getElementById('subtotalAmount');
    const discountEl = document.getElementById('discountAmount');
    const discountRowEl = document.getElementById('discountRow');
    const totalEl = document.getElementById('totalAmount');

    if (totalWeightEl) totalWeightEl.textContent = totalWeight;
    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString('en-IN');
    if (discountEl) discountEl.textContent = discount.toLocaleString('en-IN');
    if (totalEl) totalEl.textContent = total.toLocaleString('en-IN');
    
    if (discountRowEl) {
        discountRowEl.style.display = totalWeight >= 2 ? 'flex' : 'none';
    }
}

function submitBooking(event) {
    event.preventDefault();

    // Get customer details
    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const address = document.getElementById('deliveryAddress').value;

    // Get products
    const items = document.querySelectorAll('.product-selection-item');
    const products = [];
    let totalWeight = 0;
    let subtotal = 0;

    items.forEach(item => {
        const select = item.querySelector('.product-select');
        const qtyInput = item.querySelector('.qty-input');
        
        if (select.value && qtyInput.value) {
            const [productName, priceStr] = select.value.split('|');
            const price = parseInt(priceStr);
            const qty = parseInt(qtyInput.value);
            
            products.push({ name: productName, quantity: qty, price: price });
            totalWeight += qty;
            subtotal += price * qty;
        }
    });

    if (products.length === 0) {
        showNotification(
            currentLanguage === 'en' ? 'Please select at least one product!' : 'कृपया कम से कम एक उत्पाद चुनें!',
            'error'
        );
        return;
    }

    // Calculate totals
    let discount = 0;
    let total = subtotal;
    
    if (totalWeight >= 2) {
        discount = Math.round(subtotal * 0.1);
        total = subtotal - discount;
    }

    // Generate booking ID
    const bookingId = `ORG-${new Date().getFullYear()}-${String(bookingCounter++).padStart(4, '0')}`;

    // Generate summary
    let productsSummary = '';
    products.forEach(p => {
        productsSummary += `
            <div class="summary-row">
                <span><strong>${p.name}</strong></span>
                <span>${p.quantity} kg × ₹${p.price.toLocaleString('en-IN')} = ₹${(p.price * p.quantity).toLocaleString('en-IN')}</span>
            </div>
        `;
    });

    const summaryHTML = `
        <h4>${currentLanguage === 'en' ? '📋 Booking Summary' : '📋 बुकिंग सारांश'}</h4>
        <div class="summary-row">
            <span><strong>${currentLanguage === 'en' ? 'Booking ID:' : 'बुकिंग आईडी:'}</strong></span>
            <span style="color: var(--accent); font-weight: 700;">${bookingId}</span>
        </div>
        <div class="summary-row">
            <span><strong>${currentLanguage === 'en' ? 'Customer Name:' : 'ग्राहक का नाम:'}</strong></span>
            <span>${name}</span>
        </div>
        <div class="summary-row">
            <span><strong>${currentLanguage === 'en' ? 'WhatsApp:' : 'व्हाट्सएप:'}</strong></span>
            <span>${phone}</span>
        </div>
        <div class="summary-row">
            <span><strong>${currentLanguage === 'en' ? 'Delivery Address:' : 'डिलीवरी पता:'}</strong></span>
            <span>${address}</span>
        </div>
        <hr style="margin: 1rem 0; border: 1px solid var(--light-gray);">
        <h4 style="margin-top: 1.5rem;">${currentLanguage === 'en' ? '📦 Products Ordered' : '📦 ऑर्डर किए गए उत्पाद'}</h4>
        ${productsSummary}
        <div class="summary-row">
            <span><strong>${currentLanguage === 'en' ? 'Total Weight:' : 'कुल वजन:'}</strong></span>
            <strong>${totalWeight} kg</strong>
        </div>
        <div class="summary-row">
            <span><strong>${currentLanguage === 'en' ? 'Subtotal:' : 'उप-योग:'}</strong></span>
            <span>₹${subtotal.toLocaleString('en-IN')}</span>
        </div>
        ${totalWeight >= 2 ? `
        <div class="summary-row" style="color: var(--success);">
            <span><strong>${currentLanguage === 'en' ? 'Discount (10%):' : 'छूट (10%):'}</strong></span>
            <span>- ₹${discount.toLocaleString('en-IN')}</span>
        </div>
        ` : ''}
        <div class="summary-row total-row">
            <span><strong>${currentLanguage === 'en' ? 'Total Amount:' : 'कुल राशि:'}</strong></span>
            <strong style="color: var(--accent); font-size: 1.5rem;">₹${total.toLocaleString('en-IN')}</strong>
        </div>
        <div class="summary-row">
            <span><strong>${currentLanguage === 'en' ? 'Status:' : 'स्थिति:'}</strong></span>
            <span style="color: var(--success); font-weight: 700;">✓ ${currentLanguage === 'en' ? 'CONFIRMED' : 'पुष्टि की गई'}</span>
        </div>
    `;

    document.getElementById('confirmationSummary').innerHTML = summaryHTML;
    
    // Show confirmation modal
    document.getElementById('confirmModal').style.display = 'block';

    // Reset form
    event.target.reset();
    
    // Reset product items to just one
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = `
        <div class="product-selection-item" data-index="0">
            <div class="form-row">
                <div class="form-group" style="flex: 2;">
                    <label data-en="Select Product *" data-hi="उत्पाद चुनें *">Select Product *</label>
                    <select class="product-select" required onchange="calculateBookingTotal()">
                        <option value="">Choose product...</option>
                        <option value="Meethi Ke Laddu|2000">Meethi Ke Laddu - ₹2,000/kg</option>
                        <option value="Gond Ke Laddu|2000">Gond Ke Laddu - ₹2,000/kg</option>
                        <option value="Sott Ke Laddu|2000">Sott Ke Laddu - ₹2,000/kg</option>
                        <option value="Khajur Ke Laddu|2000">Khajur Ke Laddu - ₹2,000/kg</option>
                    </select>
                </div>
                <div class="form-group">
                    <label data-en="Quantity (KG) *" data-hi="मात्रा (किलो) *">Quantity (KG) *</label>
                    <div class="quantity-selector">
                        <button type="button" class="qty-btn" onclick="changeQuantity(0, -1)">−</button>
                        <input type="number" class="qty-input" value="1" min="1" max="50" onchange="calculateBookingTotal()" required>
                        <button type="button" class="qty-btn" onclick="changeQuantity(0, 1)">+</button>
                    </div>
                </div>
                <div class="form-group">
                    <label>&nbsp;</label>
                    <button type="button" class="btn-remove" onclick="removeProductItem(0)" style="display: none;">
                        <span>🗑️</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    productItemCount = 1;
    calculateBookingTotal();
    
    // Update language if needed
    if (currentLanguage === 'hi') {
        toggleLanguage();
        toggleLanguage();
    }

    // Clear cart
    cart = [];
    localStorage.setItem('organicSnacksCart', JSON.stringify(cart));
    updateCartDisplay();
}

function closeConfirmation() {
    document.getElementById('confirmModal').style.display = 'none';
}

// ========== LOAD PRODUCTS ==========
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    let html = '';
    products.forEach((product, index) => {
        const name = currentLanguage === 'en' ? product.name : product.nameHi;
        const badge = currentLanguage === 'en' ? product.badge : product.badgeHi;
        const benefits = currentLanguage === 'en' ? product.benefits : product.benefitsHi;
        
        html += `
            <div class="product-card animate-on-scroll">
                <div class="product-image">
                    ${product.emoji}
                    <div class="product-badge">${badge}</div>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${name}</h3>
                    <div class="product-price">₹${product.price.toLocaleString('en-IN')} <small>/kg</small></div>
                    <div class="product-benefits">
                        <div class="benefit-title">🌿 ${currentLanguage === 'en' ? 'Key Health Benefits' : 'मुख्य स्वास्थ्य लाभ'}</div>
                        <ul class="benefit-list">
                            ${benefits.map(b => `<li>✓ ${b}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="product-actions">
                        <button class="btn-product btn-add-cart" onclick="addToCart('${product.name}', ${product.price})">
                            ${currentLanguage === 'en' ? 'Add to Cart' : 'कार्ट में जोड़ें'}
                        </button>
                        <button class="btn-product btn-details" onclick="window.location.href='products.html'">
                            ${currentLanguage === 'en' ? 'View Details' : 'विवरण देखें'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    productsGrid.innerHTML = html;
    animateOnScroll();
}

// ========== FAQ TOGGLE ==========
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

// ========== NOTIFICATIONS ==========
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type}`;
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.zIndex = '10000';
    notification.style.minWidth = '300px';
    notification.style.maxWidth = '90%';

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========== MODAL CLOSE ON OUTSIDE CLICK ==========
window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const confirmModal = document.getElementById('confirmModal');

    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === confirmModal) {
        closeConfirmation();
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('organicSnacksCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }

    // Load products
    loadProducts();

    // Initial animations
    setTimeout(animateOnScroll, 300);

    // Initialize booking total
    const totalAmount = document.getElementById('totalAmount');
    if (totalAmount) {
        calculateBookingTotal();
    }

    console.log('✅ Organic Snacks Wala - Website Loaded Successfully!');
});

