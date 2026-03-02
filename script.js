// script.js

// ============================================
// DATA
// ============================================
const menuItems = [
    { id:1, name:"Dubai Chocolate Chewy Cookie",   category:"specials", price:120,  image:"https://cdn.manilastandard.net/wp-content/uploads/2026/01/dubai-style-chocolate-cookies-696x508.jpg", desc:"Viral sensation. Pistachio and kadayif stuffed inside a chewy chocolate cookie — crispy outside, molten inside. Once is never enough." },
    { id:2, name:"Classic Fudge Brownies",          category:"cookies",  price:80,   image:"https://images.unsplash.com/photo-1564355808539-22fda35bed7e?q=80&w=600&auto=format&fit=crop", desc:"Dense, rich, and unapologetically fudgy. Premium Belgian chocolate, crackly top, zero regrets." },
    { id:3, name:"Strawberry Shortcake",             category:"cakes",    price:850,  image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop", desc:"Light sponge, fresh strawberries, real whipped cream. The kind of cake that makes a Tuesday feel like a celebration." },
    { id:4, name:"Salted Caramel Oat Cookies",      category:"cookies",  price:60,   image:"https://www.createdby-diane.com/wp-content/uploads/2015/08/salted-caramel-oatmeal-chocolate-chip-cookies.jpg", desc:"Chewy oats, homemade salted caramel, dark chocolate chunks. Sweet, salty, dangerously snackable." },
    { id:5, name:"Dark Chocolate Eclairs",           category:"specials", price:100,  image:"https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=600&auto=format&fit=crop", desc:"Choux pastry filled with vanilla bean custard, finished with glossy dark chocolate ganache. Classic, elegant, just right." },
    { id:6, name:"Ube Cheese Pandesal",              category:"specials", price:50,   image:"https://i.ytimg.com/vi/tgyq0JRbwBs/maxresdefault.jpg", desc:"A Filipino classic, reimagined. Purple yam dough wrapped around melted cream cheese — soft, warm, completely addictive." },
    { id:7, name:"Red Velvet Cupcakes",              category:"cakes",    price:120,  image:"https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=600&auto=format&fit=crop", desc:"Moist, velvety crumb with a cloud of tangy cream cheese frosting. Pretty enough to photograph, better to eat." },
    { id:8, name:"Matcha White Chocolate Cookies",  category:"cookies",  price:70,   image:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=600&auto=format&fit=crop", desc:"Premium ceremonial matcha meets sweet white chocolate. Earthy, complex, and quietly sophisticated." },
    { id:9, name:"Classic Oatmeal Cookies",         category:"cookies",  price:55,   image:"https://www.allrecipes.com/thmb/_2XC5EyDHsB56qFDV3ZqjfAPAbI=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/24445-chewy-chocolate-chip-oatmeal-cookies-DDMFS-4x3-4e97a758a98640759903569ef637ac18.jpg", desc:"Old-fashioned oatmeal cookies done properly. Thick, chewy, golden-edged. The kind your lola would approve of." },
    { id:10,name:"Bianx Wedding Cake",              category:"cakes",    price:4500, image:"https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=600&auto=format&fit=crop", desc:"Your big day deserves a cake that means something. Custom-designed, tiered, made entirely by hand. Inquire for design consultation." }
];

// 10 reviews: 3 international first, then 7 Filipino
const reviews = [
    { name:"Marie Jensen",    location:"Denmark",     flag:"🇩🇰", text:"Absolutely the best cookies I've had outside of Europe! The texture is perfect - crispy edges, chewy center. Bianca is a true artisan!", img:"https://randomuser.me/api/portraits/women/44.jpg", stars:5 },
    { name:"Pieter van Berg", location:"Netherlands", flag:"🇳🇱", text:"The Dubai chocolate cookie is a masterpiece. The pistachio filling is generous and the chocolate is high quality. Worth every peso!", img:"https://randomuser.me/api/portraits/men/32.jpg", stars:5 },
    { name:"Ingrid Solberg",  location:"Norway",      flag:"🇳🇴", text:"Ordered for my family in Marikina. They said it was 'så godt' (so good)! The packaging was beautiful and the taste was authentic.", img:"https://randomuser.me/api/portraits/women/68.jpg", stars:5 },
    { name:"Sarah L.",        location:"Marikina",    flag:"🇵🇭", text:"Super sarap ng oat cookies! Hindi matamis na nakakaumay. Perfect with coffee. Will definitely order again!", img:"https://randomuser.me/api/portraits/women/12.jpg", stars:5 },
    { name:"James P.",        location:"Pasig",       flag:"🇵🇭", text:"Fast delivery and the brownies were still warm. The fudgy texture is exactly what I was looking for. Highly recommended!", img:"https://randomuser.me/api/portraits/men/86.jpg", stars:4 },
    { name:"Carmela D.",      location:"Quezon City", flag:"🇵🇭", text:"The packaging is so aesthetic, perfect for gifting. The strawberry shortcake was light and not overly sweet. Taste is 10/10!", img:"https://randomuser.me/api/portraits/women/33.jpg", stars:5 },
    { name:"Kenji R.",        location:"Manila",      flag:"🇵🇭", text:"Finally, a dessert shop that isn't too sweet. Just right! The ube pandesal is addictive. Best I've tasted so far.", img:"https://randomuser.me/api/portraits/men/11.jpg", stars:5 },
    { name:"Anna M.",         location:"Cainta",      flag:"🇵🇭", text:"Bianca is so accommodating! The customized cake for my mom's birthday was beautiful and delicious. Thank you!", img:"https://randomuser.me/api/portraits/women/90.jpg", stars:5 },
    { name:"Derek T.",        location:"San Mateo",   flag:"🇵🇭", text:"Affordable luxury. The flavors are complex and rich. You can tell premium ingredients are used. The eclairs are my favorite!", img:"https://randomuser.me/api/portraits/men/55.jpg", stars:4 },
    { name:"Liza G.",         location:"Antipolo",    flag:"🇵🇭", text:"My go-to shop for weekend treats. The Dubai cookie lives up to the hype! Crispy, chewy, and perfectly sweet.", img:"https://randomuser.me/api/portraits/women/28.jpg", stars:5 }
];

const fakeWinners = [
    { name:"Lia Santos",    emoji:"🌸", discount:"10% OFF Voucher" },
    { name:"Marco Reyes",   emoji:"🍪", discount:"10% OFF Voucher" },
    { name:"Janna Cruz",    emoji:"🎀", discount:"10% OFF Voucher" },
    { name:"Eli Navarro",   emoji:"⭐", discount:"10% OFF Voucher" },
    { name:"Trisha Lim",    emoji:"🧁", discount:"10% OFF Voucher" },
    { name:"Paolo Mendoza", emoji:"🎂", discount:"10% OFF Voucher" }
];

// ============================================
// DOM
// ============================================
const loader         = document.getElementById('loader');
const navbar         = document.getElementById('navbar');
const themeToggle    = document.getElementById('themeToggle');
const audioToggle    = document.getElementById('audioToggle');
const bgMusic        = document.getElementById('bgMusic');
const mobileMenuBtn  = document.getElementById('mobileMenuBtn');
const mobileMenu     = document.getElementById('mobileMenu');
const menuGrid       = document.getElementById('menuGrid');
const filterBtns     = document.querySelectorAll('.filter-btn');
const reviewsTicker  = document.getElementById('reviewsTicker');
const chatToggle     = document.getElementById('chatToggle');
const chatWidget     = document.getElementById('chatWidget');
const chatClose      = document.getElementById('chatClose');
const chatMessages   = document.getElementById('chatMessages');
const chatInput      = document.getElementById('chatInput');
const chatSend       = document.getElementById('chatSend');
const backToTop      = document.getElementById('backToTop');
const particleCanvas = document.getElementById('particleCanvas');
const statsPanel     = document.getElementById('statsPanel');
const statsCloseBtn  = document.getElementById('statsCloseBtn');
const polaroidStack  = document.getElementById('polaroidStack');
const clawCanvas     = document.getElementById('clawCanvas');
const clawDropBtn    = document.getElementById('clawDropBtn');
const clawResult     = document.getElementById('clawResult');
const winnersList    = document.getElementById('winnersList');
// Cart
const cartNavBtn      = document.getElementById('cartNavBtn');
const cartNavCount    = document.getElementById('cartNavCount');
const cartOverlay     = document.getElementById('cartOverlay');
const cartSidebar     = document.getElementById('cartSidebar');
const cartCloseBtn    = document.getElementById('cartCloseBtn');
const cartItemsEl     = document.getElementById('cartItems');
const cartEmpty       = document.getElementById('cartEmpty');
const cartFooter      = document.getElementById('cartFooter');
const cartTotalAmount = document.getElementById('cartTotalAmount');
const cartCheckoutBtn = document.getElementById('cartCheckoutBtn');
// Checkout
const checkoutOverlay   = document.getElementById('checkoutOverlay');
const checkoutClose     = document.getElementById('checkoutClose');
const checkoutStep1     = document.getElementById('checkoutStep1');
const checkoutStep2     = document.getElementById('checkoutStep2');
const customerNameInput = document.getElementById('customerName');
const checkoutOrderPreview = document.getElementById('checkoutOrderPreview');
const checkoutNextBtn   = document.getElementById('checkoutNextBtn');
const checkoutRestartBtn = document.getElementById('checkoutRestartBtn');
const receiptName       = document.getElementById('receiptName');
const receiptItems      = document.getElementById('receiptItems');
const receiptTotal      = document.getElementById('receiptTotal');
const receiptDate       = document.getElementById('receiptDate');

// ============================================
// STATE
// ============================================
let isPlaying      = false;
let polaroidIndex  = 0;
let polaroids      = [];
let statsPanelOpen = false;
let statsAnimated  = false;
let clawAnimating  = false;
let particles      = [];
let particleCtx    = null;
let particleAnimId = null;
let cart           = []; // [{id, name, price, image, qty}]

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => { loader.style.display = 'none'; }, 500);
    }, 2000);

    initTheme();
    initAudio();
    initMobileMenu();
    initMenu();
    initReviewsTicker();
    initChat();
    initScrollEffects();
    init3DTilt();
    initPolaroids();
    initParticles();
    initClawMachine();
    initCart();
    initCheckout();
    populateWinners();
});

// ============================================
// THEME
// ============================================
function initTheme() {
    const saved = localStorage.getItem('theme') || 'light';
    applyTheme(saved);
    themeToggle.addEventListener('click', () => {
        applyTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark');
    });
}
function applyTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    document.body.classList.toggle('light-mode', theme !== 'dark');
    localStorage.setItem('theme', theme);
    themeToggle.querySelector('i').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    theme === 'dark' ? startParticles() : stopParticles();
}

// ============================================
// PARTICLES
// ============================================
function initParticles() {
    particleCtx = particleCanvas.getContext('2d');
    resizeParticleCanvas();
    window.addEventListener('resize', resizeParticleCanvas);
    if (document.body.classList.contains('dark-mode')) startParticles();
}
function resizeParticleCanvas() {
    particleCanvas.width  = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}
function createParticle() {
    const emojis = ['✨','🍪','🧁','🎀','🌸','💫','⭐','🍫'];
    return {
        x: Math.random() * particleCanvas.width,
        y: particleCanvas.height + 20,
        size: Math.random() * 16 + 10,
        speed: Math.random() * 0.6 + 0.3,
        drift: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        rotate: Math.random() * 360,
        rotateSpeed: (Math.random() - 0.5) * 1.2
    };
}
function startParticles() {
    particles = Array.from({ length: 30 }, () => {
        const p = createParticle();
        p.y = Math.random() * particleCanvas.height;
        return p;
    });
    animateParticles();
}
function stopParticles() {
    if (particleAnimId) { cancelAnimationFrame(particleAnimId); particleAnimId = null; }
    if (particleCtx) particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles = [];
}
function animateParticles() {
    particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles.forEach((p, i) => {
        p.y -= p.speed; p.x += p.drift; p.rotate += p.rotateSpeed;
        if (p.y < -30) particles[i] = createParticle();
        particleCtx.save();
        particleCtx.globalAlpha = p.opacity;
        particleCtx.font = `${p.size}px serif`;
        particleCtx.translate(p.x, p.y);
        particleCtx.rotate((p.rotate * Math.PI) / 180);
        particleCtx.fillText(p.emoji, -p.size / 2, p.size / 2);
        particleCtx.restore();
    });
    particleAnimId = requestAnimationFrame(animateParticles);
}

// ============================================
// AUDIO
// ============================================
function initAudio() {
    bgMusic.volume = 0.3;
    const tryPlay = bgMusic.play();
    if (tryPlay !== undefined) {
        tryPlay.then(() => { isPlaying = true; audioToggle.classList.remove('paused'); })
               .catch(() => { isPlaying = false; audioToggle.classList.add('paused'); });
    }
    audioToggle.addEventListener('click', () => {
        isPlaying ? bgMusic.pause() : bgMusic.play();
        isPlaying = !isPlaying;
        audioToggle.classList.toggle('paused', !isPlaying);
    });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        const open  = mobileMenu.classList.contains('active');
        spans[0].style.transform = open ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        spans[1].style.opacity   = open ? '0' : '1';
        spans[2].style.transform = open ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
    });
    document.querySelectorAll('.mobile-link').forEach(l => {
        l.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.querySelectorAll('span').forEach(s => { s.style.transform = 'none'; s.style.opacity = '1'; });
        });
    });
}

// ============================================
// POLAROIDS
// ============================================
function initPolaroids() {
    polaroids = Array.from(document.querySelectorAll('.polaroid[data-index]'));
    showPolaroid(0);

    // Click = open stats panel
    polaroidStack.addEventListener('click', (e) => {
        if (e.target.classList.contains('polaroid-hint') || e.target.closest('.polaroid-hint')) return;
        if (!statsPanelOpen) openStatsPanel();
    });

    // Hint click
    const hint = polaroidStack.querySelector('.polaroid-hint');
    if (hint) hint.addEventListener('click', (e) => { e.stopPropagation(); openStatsPanel(); });

    if (statsCloseBtn) statsCloseBtn.addEventListener('click', (e) => { e.stopPropagation(); closeStatsPanel(); });

    // Auto-cycle every 3s
    setInterval(() => {
        if (!statsPanelOpen) {
            polaroidIndex = (polaroidIndex + 1) % polaroids.length;
            showPolaroid(polaroidIndex);
        }
    }, 3000);
}
function showPolaroid(idx) {
    polaroids.forEach((p, i) => {
        p.classList.remove('active', 'behind');
        if (i === idx) p.classList.add('active');
        else if (i === (idx + 1) % polaroids.length) p.classList.add('behind');
    });
}
function openStatsPanel() {
    statsPanelOpen = true;
    statsPanel.classList.add('visible');
    if (!statsAnimated) { statsAnimated = true; animateStatsPanelCounters(); }
}
function closeStatsPanel() {
    statsPanelOpen = false;
    statsPanel.classList.remove('visible');
}
function animateStatsPanelCounters() {
    document.querySelectorAll('.sp-item').forEach(item => {
        const target = parseInt(item.dataset.count);
        const suffix = item.dataset.suffix || '';
        animateValue(item.querySelector('.sp-num'), 0, target, 1600, suffix);
    });
}

// ============================================
// MENU
// ============================================
function initMenu() {
    renderMenu('all');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.filter);
        });
    });
}
function renderMenu(filter) {
    const filtered = filter === 'all' ? menuItems : menuItems.filter(i => i.category === filter);
    menuGrid.innerHTML = filtered.map((item, i) => `
        <div class="menu-item fade-in" style="transition-delay:${i*0.07}s">
            <div class="menu-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="menu-badge">₱${item.price.toLocaleString()}</span>
            </div>
            <div class="menu-content">
                <span class="menu-category">${item.category}</span>
                <h3 class="menu-title serif-font">${item.name}</h3>
                <p class="menu-desc">${item.desc}</p>
                <div class="menu-footer">
                    <span class="menu-price">₱${item.price.toLocaleString()}</span>
                    <button class="menu-btn" onclick="addToCart(${item.id})" title="Add to order">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    setTimeout(() => {
        document.querySelectorAll('.menu-item').forEach(el => el.classList.add('visible'));
        init3DTilt();
    }, 100);
}

// ============================================
// CART
// ============================================
function initCart() {
    cartNavBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    cartCheckoutBtn.addEventListener('click', openCheckout);
}

function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(itemId) {
    const item = menuItems.find(m => m.id === itemId);
    if (!item) return;

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id: item.id, name: item.name, price: item.price, image: item.image, qty: 1 });
    }

    updateCartUI();
    showAddNotification(item.name);
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    updateCartUI();
}

function changeQty(itemId, delta) {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(itemId);
    else updateCartUI();
}

function updateCartUI() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const totalAmt = cart.reduce((s, i) => s + i.price * i.qty, 0);

    // Nav count badge
    cartNavCount.textContent = totalQty;
    cartNavCount.classList.toggle('has-items', totalQty > 0);

    // Empty state
    cartEmpty.style.display = cart.length === 0 ? 'flex' : 'none';

    // Remove old items (keep cartEmpty)
    Array.from(cartItemsEl.children).forEach(child => {
        if (!child.id || child.id !== 'cartEmpty') {
            if (child.classList.contains('cart-item')) child.remove();
        }
    });

    // Render items
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.dataset.id = item.id;
        div.innerHTML = `
            <img class="cart-item-img" src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₱${(item.price * item.qty).toLocaleString()}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                <span class="qty-count">${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove"><i class="fas fa-trash-alt"></i></button>
        `;
        cartItemsEl.appendChild(div);
    });

    // Footer
    cartFooter.classList.toggle('visible', cart.length > 0);
    cartTotalAmount.textContent = `₱${totalAmt.toLocaleString()}`;
}

function showAddNotification(name) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position:fixed;top:90px;right:30px;
        background:var(--primary-dark);color:#fff;
        padding:13px 20px;border-radius:12px;
        box-shadow:0 10px 30px rgba(0,0,0,0.2);
        z-index:9999;font-weight:500;font-size:0.88rem;
        animation:slideInRight 0.3s ease;
        font-family:'Poppins',sans-serif;
        display:flex;align-items:center;gap:8px;
    `;
    notif.innerHTML = `<i class="fas fa-check-circle"></i> Added to order!`;
    document.body.appendChild(notif);
    setTimeout(() => {
        notif.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notif.remove(), 320);
    }, 2000);
}

// ============================================
// CHECKOUT
// ============================================
function initCheckout() {
    checkoutClose.addEventListener('click', closeCheckout);
    checkoutOverlay.addEventListener('click', (e) => {
        if (e.target === checkoutOverlay) closeCheckout();
    });

    checkoutNextBtn.addEventListener('click', () => {
        const name = customerNameInput.value.trim();
        if (!name) { customerNameInput.focus(); customerNameInput.style.borderColor = '#e63946'; return; }
        customerNameInput.style.borderColor = '';
        showReceipt(name);
    });

    checkoutRestartBtn.addEventListener('click', () => {
        cart = [];
        updateCartUI();
        closeCheckout();
        closeCart();
        customerNameInput.value = '';
        checkoutStep1.style.display = 'flex';
        checkoutStep2.style.display = 'none';
    });
}

function openCheckout() {
    if (cart.length === 0) return;

    // Populate step 1 preview
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    checkoutOrderPreview.innerHTML = cart.map(i => `
        <div class="preview-item">
            <span>${i.name} ×${i.qty}</span>
            <span>₱${(i.price * i.qty).toLocaleString()}</span>
        </div>
    `).join('') + `
        <div class="preview-total">
            <span>Total</span>
            <span>₱${total.toLocaleString()}</span>
        </div>
    `;

    checkoutStep1.style.display = 'flex';
    checkoutStep2.style.display = 'none';
    checkoutOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeCart();
}

function closeCheckout() {
    checkoutOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function showReceipt(name) {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const now   = new Date();
    const dateStr = now.toLocaleDateString('en-PH', { year:'numeric', month:'long', day:'numeric' });
    const timeStr = now.toLocaleTimeString('en-PH', { hour:'2-digit', minute:'2-digit' });

    receiptName.textContent = `Order for: ${name}`;
    receiptItems.innerHTML  = cart.map(i => `
        <div class="receipt-item">
            <span>${i.name} × ${i.qty}</span>
            <span>₱${(i.price * i.qty).toLocaleString()}</span>
        </div>
    `).join('');
    receiptTotal.innerHTML  = `<span>Total</span><span>₱${total.toLocaleString()}</span>`;
    receiptDate.textContent = `${dateStr} at ${timeStr}`;

    checkoutStep1.style.display = 'none';
    checkoutStep2.style.display = 'flex';
}

// ============================================
// REVIEWS TICKER (infinite auto-scroll, no arrows)
// ============================================
function initReviewsTicker() {
    if (!reviewsTicker) return;

    // Render reviews twice for seamless loop
    const html = reviews.map(r => `
        <div class="review-card">
            <div class="review-header">
                <img src="${r.img}" alt="${r.name}" class="review-avatar"
                     onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=FADADD&color=6B4F4F'">
                <div class="review-info">
                    <h4>${r.name}</h4>
                    <span class="review-location">${r.flag} ${r.location}</span>
                </div>
            </div>
            <div class="review-stars">
                ${'<i class="fas fa-star"></i>'.repeat(r.stars)}${'<i class="far fa-star"></i>'.repeat(5-r.stars)}
            </div>
            <p class="review-text">"${r.text}"</p>
        </div>
    `).join('');

    // Duplicate for seamless infinite loop
    reviewsTicker.innerHTML = html + html;
}

// ============================================
// CHAT
// ============================================
function initChat() {
    chatToggle.addEventListener('click', () => {
        chatWidget.classList.add('active');
        chatToggle.style.display = 'none';
        setTimeout(() => chatInput.focus(), 300);
    });
    chatClose.addEventListener('click', () => {
        chatWidget.classList.remove('active');
        chatToggle.style.display = 'flex';
    });
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });
    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', () => { addMessage(btn.dataset.msg, 'user'); processMessage(btn.dataset.msg); });
    });
}
function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    chatInput.value = '';
    processMessage(text);
}
function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.innerHTML = `<div class="message-content">${text}</div><span class="message-time">${new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>`;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
function processMessage(text) {
    setTimeout(() => addMessage(getBotResponse(text.toLowerCase()), 'bot'), 900);
}
function getBotResponse(input) {
    if (input.includes('best seller') || input.includes('favorite') || input.includes('popular'))
        return "Oh, that's easy — the Dubai Chocolate Chewy Cookie is the one everyone loses their mind over. 🍫 Pistachio filling, chewy center, golden edges. The Salted Caramel Oat Cookie is a close second!";
    if (input.includes('order') || input.includes('buy') || input.includes('how to'))
        return "You can actually add items to your cart right here on the site! 🛒 Then at checkout, screenshot your order and send it to Bianca's Facebook. Or DM @jcsnbianca or text 0909 606 0059!";
    if (input.includes('cart') || input.includes('basket'))
        return "Tap the basket icon 🧺 in the top nav to view your cart! Add items from the menu, then hit 'Place My Order' to get your order receipt to send to Bianca.";
    if (input.includes('deliver') || input.includes('shipping') || input.includes('location'))
        return "Same-day delivery around Marikina, and Grab/Lalamove for Metro Manila. Pickup at 580 JP Rizal Street (main) or near H. Bautista Elementary. Which works for you? 📍";
    if (input.includes('price') || input.includes('cost') || input.includes('how much'))
        return "Treats range from ₱50 (Ube Pandesal) to ₱4,500+ (Wedding Cakes). The viral Dubai Cookie is ₱120. Check the full menu above! 👆";
    if (input.includes('wedding') || input.includes('custom') || input.includes('birthday') || input.includes('cake'))
        return "Bianca loves custom cakes — birthdays, weddings, anything! Send your peg at least 3 days ahead. Prices start at ₱800 depending on size and design. 🎂";
    if (input.includes('oatmeal') || input.includes('oat'))
        return "Yes! We have Classic Oatmeal (₱55) and Salted Caramel Oat (₱60). Both thick, chewy, totally worth it. ☕";
    if (input.includes('hi') || input.includes('hello') || input.includes('hey'))
        return "Hey there! I'm Glen — Bianca's assistant and self-appointed chief cookie taster 🍪. What can I help you with today?";
    if (input.includes('thank'))
        return "Always happy to help! Every order keeps Bianca doing what she loves. Enjoy your treats! 🥰";
    if (input.includes('vegan') || input.includes('allergy') || input.includes('diet'))
        return "Most items contain dairy and eggs. For specific needs, message Bianca directly and she'll see what she can do. 🌱";
    if (input.includes('open') || input.includes('hour') || input.includes('time'))
        return "Open daily, 9AM to 7PM! 🌅 Mornings are when the first batch comes out fresh — highly recommend catching it then.";
    if (input.includes('voucher') || input.includes('discount') || input.includes('game') || input.includes('claw'))
        return "Try the Claw Machine in the 'Win a Voucher' section! 🎰 10% chance to win a discount. Worth a shot! 🎟️";
    const defaults = [
        "Hmm, that one's above my cookie expertise 😄 Try asking about our menu, how to order, or delivery!",
        "I'm better with cookie facts than trivia 🍪 For anything specific, text Bianca at 0909 606 0059!",
        "Great question, wrong assistant 😂 DM @jcsnbianca on Instagram — she'll know!"
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
}

// ============================================
// SCROLL EFFECTS
// ============================================
function initScrollEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 50);
        backToTop.classList.toggle('visible', scrollY > 500);
        document.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add('visible');
        });
        let current = '';
        sections.forEach(sec => { if (scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id'); });
        navLinks.forEach(link => { link.classList.toggle('active', link.getAttribute('href') === `#${current}`); });
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior:'smooth', block:'start' });
            mobileMenu.classList.remove('active');
        });
    });
}

// ============================================
// 3D TILT
// ============================================
function init3DTilt() {
    document.querySelectorAll('.tilt-card, .menu-item').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const rx = ((e.clientY - rect.top  - rect.height/2) / rect.height) * -10;
            const ry = ((e.clientX - rect.left - rect.width/2)  / rect.width)  *  10;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
        });
    });
}

// ============================================
// COUNTER ANIMATION
// ============================================
function animateValue(el, start, end, duration, suffix = '') {
    let startTime = null;
    const step = ts => {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(eased * (end - start) + start).toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

// ============================================
// CLAW MACHINE
// ============================================
function initClawMachine() {
    if (!clawCanvas) return;
    const ctx = clawCanvas.getContext('2d');
    const W = clawCanvas.width, H = clawCanvas.height;

    const prizes = [
        { emoji:'🍪', x:60,  y:350, r:22 },
        { emoji:'🧁', x:120, y:380, r:20 },
        { emoji:'🍫', x:180, y:360, r:22 },
        { emoji:'🎂', x:240, y:375, r:21 },
        { emoji:'🍬', x:300, y:355, r:19 },
        { emoji:'🍭', x:80,  y:410, r:20 },
        { emoji:'🥧', x:150, y:415, r:21 },
        { emoji:'🍩', x:215, y:400, r:20 },
        { emoji:'🧇', x:275, y:420, r:22 },
        { emoji:'🍰', x:50,  y:440, r:20 },
        { emoji:'🎁', x:310, y:445, r:21 },
        { emoji:'🍪', x:170, y:445, r:19 },
    ];

    let clawX = W/2, clawY = 60, clawOpen = true;
    let phase = 'idle', moveDir = 1;
    let caughtPrize = null, frameId = null;
    let won = false;

    function draw() {
        ctx.clearRect(0, 0, W, H);
        // Roof
        ctx.fillStyle = '#8C5E58';
        ctx.fillRect(0, 0, W, 15);
        // Rail
        ctx.fillStyle = '#C5A059';
        ctx.fillRect(clawX - 6, 15, 12, clawY - 15);
        // Prizes
        prizes.forEach(p => {
            if (p === caughtPrize && phase === 'rising') return;
            ctx.font = `${p.r*2}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.emoji, p.x, p.y);
        });
        drawClaw(clawX, clawY, clawOpen);
        if (caughtPrize && phase === 'rising') {
            ctx.font = `${caughtPrize.r*2}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(caughtPrize.emoji, clawX, clawY + 30);
        }
    }

    function drawClaw(x, y, open) {
        ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        const spread = open ? 20 : 6;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - spread, y+28); ctx.lineTo(x-spread-5, y+44); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + spread, y+28); ctx.lineTo(x+spread+5, y+44); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y+40); ctx.stroke();
        ctx.fillStyle = '#D98FA3'; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI*2); ctx.fill();
    }

    function idleLoop() {
        if (phase !== 'idle') return;
        clawX += moveDir * 1.4;
        if (clawX > W-40 || clawX < 40) moveDir *= -1;
        draw();
        frameId = requestAnimationFrame(idleLoop);
    }

    function dropLoop() {
        if (phase !== 'dropping') return;
        clawY += 3;
        if (clawY >= 320) {
            clawY = 320; phase = 'grabbing'; clawOpen = false;
            setTimeout(() => { phase = 'rising'; won = Math.random() < 0.10; riseLoop(); }, 400);
        }
        draw();
        frameId = requestAnimationFrame(dropLoop);
    }

    function riseLoop() {
        if (won) {
            let nearest = prizes[0], nd = Infinity;
            prizes.forEach(p => { const d = Math.abs(p.x - clawX); if (d < nd) { nd = d; nearest = p; } });
            caughtPrize = nearest;
        }
        function rise() {
            clawY -= 3;
            if (clawY <= 60) {
                clawY = 60; clawOpen = true; caughtPrize = null; draw();
                clawDropBtn.disabled = false;
                phase = 'done';
                won ? showWin() : showLose();
                setTimeout(() => { phase = 'idle'; idleLoop(); }, 3500);
                return;
            }
            draw();
            frameId = requestAnimationFrame(rise);
        }
        rise();
    }

    function showWin() {
        clawResult.className = 'claw-result win';
        clawResult.innerHTML = `🎉 You got it! <strong>10% OFF Voucher</strong> unlocked!<br><small>Screenshot this and show it when ordering.</small>`;
        addWinner();
    }
    function showLose() {
        const msgs = ["So close! The claw had other plans. 😅 Try again!", "Oof! Almost! The machine is just a little shy today 🙈", "The treats slipped away... but they're still in the menu! 🍪", "Not this time! But your next cookie is still 100% amazing. 😄"];
        clawResult.className = 'claw-result lose';
        clawResult.innerHTML = msgs[Math.floor(Math.random()*msgs.length)];
    }

    clawDropBtn.addEventListener('click', () => {
        if (phase !== 'idle') return;
        clawDropBtn.disabled = true;
        clawResult.className = 'claw-result';
        clawResult.innerHTML = '';
        cancelAnimationFrame(frameId);
        phase = 'dropping';
        dropLoop();
    });

    phase = 'idle'; idleLoop();
}

// ============================================
// WINNERS BOARD
// ============================================
function populateWinners() {
    if (!winnersList) return;
    fakeWinners.forEach(w => winnersList.appendChild(buildWinnerEl(w)));
}
function addWinner() {
    const emojis = ['🌸','🍪','🎀','⭐','🧁','🎂','🍫','✨'];
    const w = {
        name: 'Lucky Guest 🎉',
        emoji: emojis[Math.floor(Math.random()*emojis.length)],
        discount: '10% OFF Voucher'
    };
    winnersList.prepend(buildWinnerEl(w));
}
function buildWinnerEl(w) {
    const div = document.createElement('div');
    div.className = 'winner-item';
    div.innerHTML = `<span class="winner-avatar">${w.emoji}</span><div class="winner-info"><span class="winner-name">${w.name}</span><span class="winner-discount">${w.discount}</span></div>`;
    return div;
}

// ============================================
// DYNAMIC STYLES
// ============================================
const dynStyle = document.createElement('style');
dynStyle.textContent = `
    @keyframes slideInRight  { from{transform:translateX(110%);opacity:0;}to{transform:translateX(0);opacity:1;} }
    @keyframes slideOutRight { from{transform:translateX(0);opacity:1;}to{transform:translateX(110%);opacity:0;} }
    @keyframes pulse         { 0%,100%{transform:scale(1);}50%{transform:scale(1.1);} }
`;
document.head.appendChild(dynStyle);