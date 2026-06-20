/* =========================================================
   Furyia Restaurant — JavaScript
   Interactivity, Cart, Filters, Modal, Animations
   ========================================================= */

'use strict';

/* =========================================================
   1. MENU DATA
   ========================================================= */
const menuItems = [
    {
        id: 1,
        name: 'Furyia Monster Burger',
        nameAr: 'برجر فريا العملاق',
        desc: 'برجر لحم أنجوس 200 جرام مع جبنة شيدر ذايبة وصوص فريا السري',
        price: 180,
        category: 'burger',
        badge: 'الأكثر طلباً',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Furyia BBQ Pizza',
        nameAr: 'بيتزا فريا باربيكيو',
        desc: 'عجينة إيطالية مع صوص باربيكيو ودجاج مشوي وبصل أحمر',
        price: 210,
        category: 'pizza',
        badge: 'جديد',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Crispy Fried Chicken',
        nameAr: 'دجاج مقلي مقرمش',
        desc: 'دجاج مقرمش من بره وطري من جوه مع تتبيلة فريا الخاصة',
        price: 250,
        category: 'chicken',
        badge: '🔥 Hot',
        image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Cheese & Jalapeno Fries',
        nameAr: 'بطاطس بالجبن والهالبينو',
        desc: 'بطاطس ذهبية مقرمشة مع صوص جبنة وهالبينو حار',
        price: 80,
        category: 'sides',
        badge: '',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'Furyia Craft Cola',
        nameAr: 'كولا فريا كرافت',
        desc: 'مشروب غازي منعش بنكهة الكراميل والفانيلا',
        price: 45,
        category: 'drinks',
        badge: '',
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'Furyia Double Cheese',
        nameAr: 'دبل تشيز فريا',
        desc: 'طبقين جبنة شيدر مع صوص فريا الخاص وبصل مكرمل',
        price: 200,
        category: 'burger',
        badge: '',
        image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 7,
        name: 'Margherita Pizza',
        nameAr: 'بيتزا مارغريتا',
        desc: 'الكلاسيكية - صوص طماطم طازة وموزاريلا وريحان',
        price: 180,
        category: 'pizza',
        badge: '',
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 8,
        name: 'Spicy Chicken Wings',
        nameAr: 'أجنحة دجاج حارة',
        desc: '8 قطع أجنحة دجاج بصوص بافلو الحار مع صوص رانش',
        price: 190,
        category: 'chicken',
        badge: '🌶️ Spicy',
        image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 9,
        name: 'Onion Rings',
        nameAr: 'حلقات بصل مقرمشة',
        desc: 'حلقات بصل ذهبية مقرمشة مع صوص الجبنة',
        price: 60,
        category: 'sides',
        badge: '',
        image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 10,
        name: 'Chocolate Milkshake',
        nameAr: 'ميليك شيك شوكولاتة',
        desc: 'ميليك شيك كريمي بالشوكولاتة البلجيكية والويسكي كريم',
        price: 70,
        category: 'drinks',
        badge: '',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1000&auto=format&fit=crop'
    }
];

/* =========================================================
   2. CONSTANTS
   ========================================================= */
const WHATSAPP_NUMBER = '201149326328';
const CURRENCY = 'EGP';

/* =========================================================
   3. STATE
   ========================================================= */
let cart = [];
let currentFilter = 'all';
let currentItem   = null; // for modal

/* =========================================================
   4. DOM READY
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavigation();
    initActiveNavLink();
    initScrollReveal();
    initMenu();
    initModal();
    initCart();
    initBackToTop();
    setYear();
});

/* =========================================================
   5. LOADING SCREEN
   ========================================================= */
function initLoader() {
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hide');
            setTimeout(() => loader.remove(), 700);
        }, 1800);
    });
}

/* =========================================================
   6. NAVIGATION
   ========================================================= */
function initNavigation() {
    const navToggle  = document.getElementById('nav-toggle');
    const navClose   = document.getElementById('nav-close');
    const navMenu    = document.getElementById('nav-menu');
    const navLinks   = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show');
        navToggle.classList.add('active');
    });

    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show');
        navToggle.classList.remove('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            navToggle.classList.remove('active');
        });
    });

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else                     navbar.classList.remove('scrolled');
    });
}

/* =========================================================
   7. ACTIVE NAV LINK (ScrollSpy)
   ========================================================= */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        },
        { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach(s => observer.observe(s));
}

/* =========================================================
   8. SCROLL REVEAL
   ========================================================= */
function initScrollReveal() {
    const reveals = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 80);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    reveals.forEach(el => observer.observe(el));
}

/* =========================================================
   9. MENU RENDERING + FILTERS
   ========================================================= */
function initMenu() {
    renderMenu('all');

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderMenu(currentFilter);
        });
    });
}

function renderMenu(filter) {
    const grid = document.getElementById('menu-grid');
    const filtered = filter === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === filter);

    grid.innerHTML = '';

    filtered.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'menu-item';
        card.style.animationDelay = `${index * 60}ms`;
        card.innerHTML = `
            <div class="item-img">
                <img src="${item.image}" alt="${item.name}" loading="lazy"
                     onerror="this.style.background='linear-gradient(135deg, #ff2e2e, #ff8c00)'; this.style.minHeight='100%';" />
                ${item.badge ? `<span class="item-badge">${item.badge}</span>` : ''}
            </div>
            <div class="item-info">
                <h3>${item.nameAr}</h3>
                <p class="item-desc">${item.desc}</p>
                <div class="price-tag">
                    <span class="price">${item.price} ${CURRENCY}</span>
                    <button class="add-btn" aria-label="أضف للسلة" data-id="${item.id}">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;

        // Open modal on card click (except button)
        card.addEventListener('click', (e) => {
            if (e.target.closest('.add-btn')) {
                addToCart(item.id);
            } else {
                openModal(item);
            }
        });

        grid.appendChild(card);
    });
}

/* =========================================================
   10. ORDER MODAL
   ========================================================= */
function initModal() {
    const modal       = document.getElementById('orderModal');
    const qtyInput    = document.getElementById('quantity');
    const qtyPlus     = document.getElementById('qty-plus');
    const qtyMinus    = document.getElementById('qty-minus');
    const btnConfirm  = document.getElementById('btn-confirm-order');

    // Open
    function openModal(item) {
        currentItem = item;
        document.getElementById('modal-title').textContent = item.nameAr;
        document.getElementById('modal-desc').textContent  = item.desc;
        document.getElementById('modal-price').textContent = `${item.price} ${CURRENCY}`;
        document.getElementById('modal-image').style.backgroundImage = `url(${item.image})`;
        qtyInput.value = 1;
        updateModalTotal();

        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    // Expose to global so HTML inline onclick can also work (not used, but safe)
    window.openModal = openModal;

    // Close
    function closeModal() {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        currentItem = null;
    }

    modal.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });

    // Quantity controls
    qtyPlus.addEventListener('click', () => {
        qtyInput.value = Math.min(99, parseInt(qtyInput.value || 1, 10) + 1);
        updateModalTotal();
    });

    qtyMinus.addEventListener('click', () => {
        qtyInput.value = Math.max(1, parseInt(qtyInput.value || 1, 10) - 1);
        updateModalTotal();
    });

    qtyInput.addEventListener('input', () => {
        let val = parseInt(qtyInput.value, 10);
        if (isNaN(val) || val < 1) val = 1;
        if (val > 99) val = 99;
        qtyInput.value = val;
        updateModalTotal();
    });

    // Confirm order → WhatsApp
    btnConfirm.addEventListener('click', () => {
        if (!currentItem) return;
        const qty = parseInt(qtyInput.value, 10) || 1;
        sendOrderViaWhatsApp([{ ...currentItem, qty }], qty);
        closeModal();
    });

    function updateModalTotal() {
        if (!currentItem) return;
        const qty = parseInt(qtyInput.value, 10) || 1;
        const total = currentItem.price * qty;
        document.getElementById('modal-total').textContent = `${total} ${CURRENCY}`;
    }
}

/* =========================================================
   11. CART
   ========================================================= */
function initCart() {
    const cartBtn       = document.getElementById('cart-btn');
    const cartBtnMobile = document.getElementById('cart-btn-mobile');
    const cartSidebar   = document.getElementById('cart-sidebar') || document.getElementById('cartSidebar');
    const cartItemsEl   = document.getElementById('cart-items');
    const cartFooter    = document.getElementById('cart-footer');
    const cartTotalEl   = document.getElementById('cart-total');
    const cartCountEl   = document.getElementById('cart-count');
    const cartCountMob  = document.getElementById('cart-count-mobile');
    const btnCheckout   = document.getElementById('btn-checkout');
    const btnClearCart  = document.getElementById('btn-clear-cart');

    // Open cart
    function openCart() {
        cartSidebar.classList.add('show');
        cartSidebar.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
    cartBtn.addEventListener('click', openCart);
    cartBtnMobile.addEventListener('click', openCart);

    // Close cart
    cartSidebar.querySelectorAll('[data-close-cart]').forEach(el => {
        el.addEventListener('click', closeCart);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartSidebar.classList.contains('show')) closeCart();
    });
    function closeCart() {
        cartSidebar.classList.remove('show');
        cartSidebar.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Render cart
    function renderCart() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        // Update counters
        [cartCountEl, cartCountMob].forEach(el => {
            if (!el) return;
            el.textContent = totalQty;
            if (totalQty > 0) el.classList.add('show');
            else              el.classList.remove('show');
        });

        if (cart.length === 0) {
            cartItemsEl.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-basket"></i>
                    <p>السلة فاضية 🛒</p>
                    <p style="font-size: 0.85rem; margin-top: 8px;">ضيف أطباقك المفضلة وابدأ الطلب</p>
                </div>
            `;
            cartFooter.style.display = 'none';
            return;
        }

        cartFooter.style.display = 'flex';
        cartTotalEl.textContent = `${totalPrice} ${CURRENCY}`;

        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img" style="background-image: url('${item.image}')"></div>
                <div class="cart-item-info">
                    <h4>${item.nameAr}</h4>
                    <span class="cart-item-price">${item.price} ${CURRENCY}</span>
                    <div class="cart-item-actions">
                        <button class="cart-qty-btn" data-action="dec" data-id="${item.id}" aria-label="نقص">−</button>
                        <span class="cart-item-qty">${item.qty}</span>
                        <button class="cart-qty-btn" data-action="inc" data-id="${item.id}" aria-label="زيادة">+</button>
                        <button class="cart-item-remove" data-action="remove" data-id="${item.id}" aria-label="حذف">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Attach event listeners
        cartItemsEl.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.dataset.id, 10);
                const action = btn.dataset.action;
                if (action === 'inc') updateCartQty(id, 1);
                else if (action === 'dec') updateCartQty(id, -1);
                else if (action === 'remove') removeFromCart(id);
            });
        });
    }

    // Add to cart
    function addToCart(itemId) {
        const item = menuItems.find(i => i.id === itemId);
        if (!item) return;

        const existing = cart.find(c => c.id === itemId);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ ...item, qty: 1 });
        }
        renderCart();

        // Visual feedback
        const allCartBtns = [cartBtn, cartBtnMobile];
        allCartBtns.forEach(btn => {
            btn.style.transform = 'scale(1.3)';
            setTimeout(() => btn.style.transform = '', 250);
        });
    }

    // Update quantity
    function updateCartQty(itemId, delta) {
        const item = cart.find(c => c.id === itemId);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(c => c.id !== itemId);
        }
        renderCart();
    }

    // Remove from cart
    function removeFromCart(itemId) {
        cart = cart.filter(c => c.id !== itemId);
        renderCart();
    }

    // Clear cart
    btnClearCart.addEventListener('click', () => {
        if (confirm('متأكد إنك عايز تفضي السلة؟')) {
            cart = [];
            renderCart();
        }
    });

    // Checkout via WhatsApp
    btnCheckout.addEventListener('click', () => {
        if (cart.length === 0) return;
        sendOrderViaWhatsApp(cart);
    });

    // Expose globally
    window.addToCart = addToCart;

    // Initial render
    renderCart();
}

/* =========================================================
   12. WHATSAPP ORDER
   ========================================================= */
function sendOrderViaWhatsApp(items, fixedQty) {
    if (!items || items.length === 0) return;

    const totalQty   = items.reduce((sum, i) => sum + (fixedQty || i.qty), 0);
    const totalPrice = items.reduce((sum, i) => sum + i.price * (fixedQty || i.qty), 0);

    let message = `🔥 *طلب جديد من Furyia Restaurant*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `📋 *تفاصيل الطلب:*\n`;

    items.forEach((item, idx) => {
        const qty = fixedQty || item.qty;
        message += `${idx + 1}. *${item.nameAr}*\n`;
        message += `   • الكمية: ${qty}\n`;
        message += `   • السعر: ${item.price} ${CURRENCY}\n`;
        message += `   • الإجمالي: ${item.price * qty} ${CURRENCY}\n\n`;
    });

    message += `━━━━━━━━━━━━━━━━━━━━\n`;
    message += `📦 *عدد الأطباق:* ${totalQty}\n`;
    message += `💰 *الإجمالي الكلي:* ${totalPrice} ${CURRENCY}\n\n`;
    message += `أرجو تأكيد الطلب وإخباري بالعنوان وموعد التوصيل. 🙏`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

/* =========================================================
   13. BACK TO TOP
   ========================================================= */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) btn.classList.add('show');
        else                      btn.classList.remove('show');
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* =========================================================
   14. SET YEAR
   ========================================================= */
function setYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* =========================================================
   15. CONSOLE EASTER EGG
   ========================================================= */
console.log(
    '%c🔥 Furyia Restaurant',
    'color: #ff2e2e; font-size: 22px; font-weight: bold;'
);
console.log(
    '%cهل بتحب الأكل الحلو؟ جرب منيو فريا 😋',
    'color: #ff8c00; font-size: 14px;'
);
console.log(
    '%cللتواصل: WhatsApp +20 114 932 6328',
    'color: #ffd700; font-size: 13px;'
);
console.log(
    '%c— Designed by Abdelrahman Farid',
    'color: #b3b3b3; font-style: italic;'
);
