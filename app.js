// Avel Market - Core Front-End Database & Helper File (App.js)

const SEED_SHOPS = [
    {
        id: 1,
        name: "هایپرمارکت بزرگ ستاره",
        category: "supermarket",
        image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80",
        description: "انواع مواد غذایی، لبنیات، میوه و سبزیجات تازه در سریع‌ترین زمان",
        commission: 6,
        isOpen: true,
        address: "خیابان ولیعصر، نرسیده به میدان ونک",
        rating: 4.8
    },
    {
        id: 2,
        name: "سوپرمارکت شبانه‌روزی افق",
        category: "supermarket",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
        description: "تامین ۲۴ ساعته مایحتاج خانه شما با کیفیت ممتاز",
        commission: 5,
        isOpen: true,
        address: "بلوار مرزداران، نبش خیابان سرسبز",
        rating: 4.5
    },
    {
        id: 3,
        name: "داروخانه شبانه‌روزی شفا",
        category: "pharmacy",
        image: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80",
        description: "تهیه داروهای نسخه‌ای، اقلام بهداشتی و آرایشی و مکمل‌ها",
        commission: 10,
        isOpen: true,
        address: "میدان فاطمی، جنب ساختمان پزشکان شفا",
        rating: 4.9
    },
    {
        id: 4,
        name: "داروخانه دکتر کریمی",
        category: "pharmacy",
        image: "https://images.unsplash.com/photo-1628771065518-0d82f1118187?auto=format&fit=crop&w=600&q=80",
        description: "مشاوره دارویی و عرضه محصولات آرایشی بهداشتی خارجی و ایرانی",
        commission: 8,
        isOpen: true,
        address: "خیابان شریعتی، بالاتر از میرداماد",
        rating: 4.6
    },
    {
        id: 5,
        name: "نانوایی سنتی برکت (سنگک)",
        category: "bakery",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
        description: "نان سنگک داغ کنجدی پخته شده با آرد کامل و سنتی",
        commission: 4,
        isOpen: true,
        address: "خیابان مطهری، کوچه بنفشه",
        rating: 4.7
    },
    {
        id: 6,
        name: "نانوایی فانتزی یاس",
        category: "bakery",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
        description: "انواع نان‌های حجیم و فانتزی، نان تست، باگت و پیراشکی داغ",
        commission: 4,
        isOpen: true,
        address: "بلوار سعادت آباد، بین خیابان ۱۰ و ۱۲",
        rating: 4.4
    },
    {
        id: 7,
        name: "آجیل و خشکبار تواضع",
        category: "nuts",
        image: "https://images.unsplash.com/photo-1541795795328-f073b763494e?auto=format&fit=crop&w=600&q=80",
        description: "برترین مرجع خرید پسته اکبری، بادام هندی و مغزیجات درجه یک",
        commission: 8,
        isOpen: true,
        address: "خیابان ولیعصر، پارک ساعی",
        rating: 4.9
    },
    {
        id: 8,
        name: "آجیل کده باران",
        category: "nuts",
        image: "https://images.unsplash.com/photo-1596560548464-f01068e31f1a?auto=format&fit=crop&w=600&q=80",
        description: "تنوع بی‌نظیر آجیل‌های مخلوط، میوه خشک و تنقلات باکیفیت",
        commission: 7,
        isOpen: true,
        address: "خیابان پاسداران، بوستان پنجم",
        rating: 4.5
    },
    {
        id: 9,
        name: "شیرینی‌سرای بزرگ لادن",
        category: "confectionery",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
        description: "کیک‌های تولد سفارشی، شیرینی‌های تر و خشک سنتی با طعم اصیل",
        commission: 9,
        isOpen: true,
        address: "تجریش، ابتدای خیابان ولیعصر",
        rating: 4.8
    },
    {
        id: 10,
        name: "شیرینی و شکلات کندو",
        category: "confectionery",
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
        description: "انواع دسر فرانسوی، ماکارون، شکلات‌های دست‌ساز و کیک‌های مدرن",
        commission: 8,
        isOpen: true,
        address: "شهرک غرب، بلوار فرحزادی",
        rating: 4.7
    }
];

const SEED_PRODUCTS = [
    // Supermarket 1 Products
    { id: 101, shopId: 1, name: "شیر پرچرب ۱ لیتری هراز", price: 34000, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=150&q=80", description: "شیر تازه پاستوریزه و هموژنیزه پرچرب", qty: 25 },
    { id: 102, shopId: 1, name: "پنیر سفید ایرانی روزانه ۵۰۰ گرمی", price: 68000, image: "https://images.unsplash.com/photo-1486887396153-fa416525c308?auto=format&fit=crop&w=150&q=80", description: "پنیر فتا با طعم خامه ای و لذیذ", qty: 30 },
    { id: 103, shopId: 1, name: "ماست سون دبه ای ۲.۲ کیلویی کاله", price: 115000, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=150&q=80", description: "ماست همزده پرچرب سون خوش طعم", qty: 15 },
    { id: 104, shopId: 1, name: "چیپس نمکی مزمز بزرگ", price: 25000, image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=150&q=80", description: "چیپس سیب زمینی ترد با طعم نمک دریا", qty: 50 },
    { id: 105, shopId: 1, name: "نوشابه قوطی کوکاکولا ۳۳۰ میلی", price: 18000, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=150&q=80", description: "نوشابه گازدار با طعم کلاسیک کولا", qty: 100 },

    // Supermarket 2 Products
    { id: 201, shopId: 2, name: "روغن مایع آفتابگردان ۱.۸ لیتری اویلا", price: 128000, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=150&q=80", description: "روغن مخصوص پخت و پز و سالاد بدون کلسترول", qty: 20 },
    { id: 202, shopId: 2, name: "رب گوجه فرنگی ۸۰۰ گرمی تبرک", price: 55000, image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=150&q=80", description: "تهیه شده از گوجه های درجه یک با رنگ و بوی عالی", qty: 40 },
    { id: 203, shopId: 2, name: "تخم مرغ ۲۰ عددی تلاونگ", price: 95000, image: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?auto=format&fit=crop&w=150&q=80", description: "تخم مرغ تازه و شناسنامه‌دار بسته بندی شده", qty: 12 },

    // Pharmacy 3 Products
    { id: 301, shopId: 3, name: "قرص مسکن استامینوفن کدیین (بسته ۲۰ تایی)", price: 22000, image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=150&q=80", description: "تسکین دهنده دردهای خفیف تا متوسط با تجویز پزشک", qty: 80 },
    { id: 302, shopId: 3, name: "کپسول مولتی ویتامین مینرال فارماتون (۳۰ عددی)", price: 290000, image: "https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=150&q=80", description: "تقویت سیستم ایمنی و افزایش انرژی روزانه فوق العاده", qty: 25 },
    { id: 303, shopId: 3, name: "ژل ضدعفونی کننده دست هیدرودرم", price: 35000, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=150&q=80", description: "پاک کننده سریع پوست بدون نیاز به آبکشی با رایحه مطبوع", qty: 60 },

    // Pharmacy 4 Products
    { id: 401, shopId: 4, name: "کرم ضد آفتاب فاقد چربی سینره SPF50", price: 185000, image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=150&q=80", description: "محافظت کامل پوست در برابر اشعه های مضر خورشید", qty: 15 },
    { id: 402, shopId: 4, name: "شامپو تقویت کننده مو سریتا ۲۵۰ میلی", price: 140000, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=150&q=80", description: "کنترل ریزش مو و تحریک رویش مجدد موهای نازک", qty: 30 },

    // Bakery 5 Products
    { id: 501, shopId: 5, name: "نان سنگک سنتی ساده", price: 8000, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", description: "نان سنگک داغ و برشته سنتی ایرانی", qty: 200 },
    { id: 502, shopId: 5, name: "نان سنگک کنجدی دو رو", price: 15000, image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=150&q=80", description: "تزیین شده با دانه های کنجد سفید و مرغوب بسیار پرطرفدار", qty: 150 },

    // Bakery 6 Products
    { id: 601, shopId: 6, name: "نان تست طلایی سه نان", price: 42000, image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=150&q=80", description: "نان تست نرم گندم مناسب برای صبحانه و عصرانه و ساندویچ", qty: 40 },
    { id: 602, shopId: 6, name: "نان همبرگر ۴ عددی نان آوران", price: 28000, image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=150&q=80", description: "نان همبرگری گرد کنجدی نرم و تازه", qty: 50 },

    // Nuts 7 Products
    { id: 701, shopId: 7, name: "پسته اکبری شور درجه یک (۵۰۰ گرم)", price: 480000, image: "https://images.unsplash.com/photo-1541795795328-f073b763494e?auto=format&fit=crop&w=150&q=80", description: "پسته خندان زعفرانی درشت و مرغوب با طعم عالی", qty: 18 },
    { id: 702, shopId: 7, name: "مغز بادام هندی خام زعفرانی (۵۰۰ گرم)", price: 390000, image: "https://images.unsplash.com/photo-1596560548464-f01068e31f1a?auto=format&fit=crop&w=150&q=80", description: "بادام هندی لوکس سایز ۳۲۰ برشته شده با زعفران اعلا", qty: 22 },
    { id: 703, shopId: 7, name: "بادام زمینی روکش‌دار فلفلی (۵۰۰ گرم)", price: 110000, image: "https://images.unsplash.com/photo-1541795795328-f073b763494e?auto=format&fit=crop&w=150&q=80", description: "تنقلات بسیار خوشمزه و اسپایسی برای دورهمی ها", qty: 35 },

    // Nuts 8 Products
    { id: 801, shopId: 8, name: "آجیل مخلوط چهار مغز اعلا (۵۰۰ گرم)", price: 440000, image: "https://images.unsplash.com/photo-1596560548464-f01068e31f1a?auto=format&fit=crop&w=150&q=80", description: "شامل پسته، بادام درختی، بادام هندی و فندق شور شده", qty: 25 },
    { id: 802, shopId: 8, name: "انجیر خشک استهبان گرید A (۵۰۰ گرم)", price: 260000, image: "https://images.unsplash.com/photo-1596560548464-f01068e31f1a?auto=format&fit=crop&w=150&q=80", description: "انجیر خشک دهان‌بست و نیمه‌باز شیرین و ارگانیک", qty: 15 },

    // Confectionery 9 Products
    { id: 901, shopId: 9, name: "شیرینی خامه ای تر مخلوط (یک کیلوگرم)", price: 210000, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=150&q=80", description: "مجموعه ای از رولت ها، نان خامه ای و شیرینی های تر لطیف", qty: 10 },
    { id: 902, shopId: 9, name: "جعبه شیرینی دانمارکی داغ (یک کیلوگرم)", price: 160000, image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=150&q=80", description: "شیرینی گل محمدی تازه با کرم عالی و رویه شکر", qty: 15 },
    { id: 903, shopId: 9, name: "کیک شکلاتی بی بی ۶ نفره", price: 280000, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=150&q=80", description: "کیک دبل چاکلت فوق العاده مرطوب و لذیذ با خامه شکلاتی", qty: 8 },

    // Confectionery 10 Products
    { id: 1001, shopId: 10, name: "بسته ماکارون رنگارنگ فرانسوی (۸ عددی)", price: 180000, image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=150&q=80", description: "شیرینی های فانتزی ماکارون با فیلینگ های شکلات، توت فرنگی و پسته", qty: 20 },
    { id: 1002, shopId: 10, name: "تارت میوه های فصل مدرن (۴ عددی)", price: 150000, image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=150&q=80", description: "خمیر کراست ترد همراه با کرم پاتیستیر و میوه های تازه اسلایس شده", qty: 12 }
];

const SEED_COURIERS = [
    { id: 1, name: "علی محمدی", phone: "09121111111", isOnline: true, isFree: true },
    { id: 2, name: "رضا احمدی", phone: "09122222222", isOnline: true, isFree: true },
    { id: 3, name: "حسین حسینی", phone: "09123333333", isOnline: false, isFree: true }
];

const SEED_COUPONS = [
    { code: "AVEL10", percent: 10, description: "۱۰ درصد تخفیف اولین خرید" },
    { code: "WELCOME", percent: 15, description: "۱۵ درصد تخفیف ویژه کاربران جدید" },
    { code: "EID", percent: 20, description: "۲۰ درصد تخفیف جشنواره عیدانه اول مارکت" }
];

// Initialize local database if not exists
function initDB() {
    if (!localStorage.getItem("avel_db_initialized")) {
        const db = {
            users: [
                {
                    name: "آرتین اکبرپور",
                    phone: "09124318514",
                    address: "ایران، سمنان، دامغان",
                    referralCode: "ARTIN8514",
                    refEarnings: 0,
                    location: { lat: 36.1643, lng: 54.3475 } // Damghan Coordinates
                }
            ],
            shops: SEED_SHOPS,
            products: SEED_PRODUCTS,
            couriers: SEED_COURIERS,
            coupons: SEED_COUPONS,
            orders: [
                {
                    id: 2026101,
                    customerName: "آرتین اکبرپور",
                    customerPhone: "09124318514",
                    customerAddress: "ایران، سمنان، دامغان",
                    shopId: 1,
                    shopName: "هایپرمارکت بزرگ ستاره",
                    items: [
                        { productId: 101, name: "شیر پرچرب ۱ لیتری هراز", price: 34000, quantity: 2 },
                        { productId: 102, name: "پنیر سفید ایرانی روزانه ۵۰۰ گرمی", price: 68000, quantity: 1 }
                    ],
                    subtotal: 136000,
                    deliveryFee: 15000,
                    discount: 13600,
                    total: 137400,
                    status: "preparing", // pending, preparing, delivering, delivered, cancelled
                    date: new Date().toISOString().split('T')[0],
                    courierId: null,
                    courierName: null,
                    paymentMethod: "online",
                    isPaid: true
                }
            ],
            comments: [
                {
                    id: 1,
                    name: "آرتین اکبرپور",
                    phone: "09124318514",
                    text: "اول مارکت عالیه! تحویل فوق العاده سریع بود و محصولات کاملا تازه به دستم رسید. ممنون از تیم خوبتون.",
                    date: "۱۴۰۴/۱۲/۱۰",
                    status: "approved"
                }
            ],
            currentUser: null,
            cart: {
                shopId: null,
                items: [] // { productId, name, price, quantity, image }
            }
        };
        localStorage.setItem("avel_db", JSON.stringify(db));
        localStorage.setItem("avel_db_initialized", "true");
    }
}

// Fetch database object
function getDB() {
    initDB();
    return JSON.parse(localStorage.getItem("avel_db"));
}

// Save database object
function saveDB(db) {
    localStorage.setItem("avel_db", JSON.stringify(db));
}

// Notification Toast Utility
function showToast(message, type = "success") {
    // Remove existing toast if any
    const existingToast = document.querySelector(".toast-notification");
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement("div");
    toast.className = `toast-notification toast-${type}`;
    
    let icon = "check-circle";
    if (type === "error") icon = "exclamation-triangle";
    if (type === "info") icon = "info-circle";

    toast.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    // Trigger animation frame
    setTimeout(() => {
        toast.classList.add("show");
    }, 50);

    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}

// Cart Helpers
function getCart() {
    const db = getDB();
    return db.cart || { shopId: null, items: [] };
}

function saveCart(cart) {
    const db = getDB();
    db.cart = cart;
    saveDB(db);
}

function addToCart(productId, shopId, productObj) {
    const cart = getCart();
    
    // If cart has items from another shop, prompt clear cart
    if (cart.shopId && cart.shopId !== shopId && cart.items.length > 0) {
        return {
            status: "shop_conflict",
            message: "شما اقلامی از فروشگاه دیگری در سبد خرید دارید. آیا مایل به خالی کردن سبد خرید قبلی هستید؟"
        };
    }

    cart.shopId = shopId;
    const existingItem = cart.items.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.items.push({
            productId: productId,
            name: productObj.name,
            price: productObj.price,
            image: productObj.image,
            quantity: 1
        });
    }

    saveCart(cart);
    showToast("محصول به سبد خرید اضافه شد");
    return { status: "success" };
}

function updateCartQuantity(productId, change) {
    const cart = getCart();
    const item = cart.items.find(item => item.productId === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart.items = cart.items.filter(item => item.productId !== productId);
    }
    
    if (cart.items.length === 0) {
        cart.shopId = null;
    }

    saveCart(cart);
    return cart;
}

function deleteFromCart(productId) {
    const cart = getCart();
    cart.items = cart.items.filter(item => item.productId !== productId);
    if (cart.items.length === 0) {
        cart.shopId = null;
    }
    saveCart(cart);
    showToast("محصول از سبد خرید حذف شد", "error");
    return cart;
}

function clearCart() {
    const cart = { shopId: null, items: [] };
    saveCart(cart);
}

// Formats number as Tomans Currency (e.g., 25,000 تومان)
function formatCurrency(price) {
    return Number(price).toLocaleString('fa-IR') + " تومان";
}

// Persian Numbers converter
function toPersianDigits(num) {
    const id = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num.toString().replace(/[0-9]/g, function (w) {
        return id[+w];
    });
}

// Standard bottom nav generator to avoid repeating in every file
function renderBottomNavigation(activePage = 'home') {
    const container = document.querySelector('.app-container');
    if (!container) return;

    // Check if bottom-nav already exists, remove if so
    const existingNav = document.querySelector('.bottom-nav');
    if (existingNav) existingNav.remove();

    const nav = document.createElement('div');
    nav.className = 'bottom-nav';
    nav.innerHTML = `
        <a href="profile.html" class="bottom-nav-item ${activePage === 'profile' ? 'active' : ''}">
            <i class="fas fa-user-circle"></i>
            <span>پروفایل</span>
        </a>
        <a href="comments.html" class="bottom-nav-item ${activePage === 'comments' ? 'active' : ''}">
            <i class="fas fa-comment-alt"></i>
            <span>نظرات</span>
        </a>
        <div class="bottom-nav-home-wrapper">
            <a href="home.html" class="bottom-nav-home-btn">
                <i class="fas fa-home"></i>
            </a>
        </div>
        <a href="cart.html" class="bottom-nav-item ${activePage === 'cart' ? 'active' : ''}">
            <div class="relative">
                <i class="fas fa-shopping-basket"></i>
                <span id="nav-cart-badge" class="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center hidden">۰</span>
            </div>
            <span>سبد خرید</span>
        </a>
        <a href="about.html" class="bottom-nav-item ${activePage === 'about' ? 'active' : ''}">
            <i class="fas fa-info-circle"></i>
            <span>درباره ما</span>
        </a>
    `;

    container.appendChild(nav);
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById('nav-cart-badge');
    if (!badge) return;

    const cart = getCart();
    const count = cart.items.reduce((acc, item) => acc + item.quantity, 0);

    if (count > 0) {
        badge.textContent = toPersianDigits(count);
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

// Standard Auth check
function checkAuth() {
    const db = getDB();
    if (!db.currentUser) {
        window.location.href = 'login.html';
    }
    return db.currentUser;
}

// Initial Call
initDB();
