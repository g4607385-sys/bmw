// 9 XIL BMW AVTOMOBILLARI MA'LUMOTLAR BAZASI
const bmwCars = [
    {
        id: 1,
        name: "BMW M4 Competition",
        category: "sedan",
        tag: "M-POWER",
        price: "$98,500",
        engine: "3.0L Twin-Turbo I6 (510 ot kuchi)",
        condition: "Yangi (0 km) • Zavod kafolati",
        acceleration: "3.5 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1400&q=80",
        desc: "Poyga treki va shahar ko'chalari uchun mukammal muvozanatlangan sport kupe."
    },
    {
        id: 2,
        name: "BMW M5 CS",
        category: "sedan",
        tag: "LIMITED EDITION",
        price: "$142,000",
        engine: "4.4L V8 Twin-Turbo (635 ot kuchi)",
        condition: "Yangi (0 km) • Karbon paket",
        acceleration: "2.9 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=80",
        desc: "BMW tarixidagi eng tezkor va kuchli biznes-klass sport sedani."
    },
    {
        id: 3,
        name: "BMW X5 M Competition",
        category: "suv",
        tag: "SUV FLAGSHIP",
        price: "$124,000",
        engine: "4.4L V8 Mild-Hybrid (625 ot kuchi)",
        condition: "Yangi (0 km) • xDrive 4x4",
        acceleration: "3.8 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1400&q=80",
        desc: "Har qanday yo'lda ustunlikni ta'minlovchi hashamatli va qudratli krossover."
    },
    {
        id: 4,
        name: "BMW i8 Roadster",
        category: "electric",
        tag: "HYBRID SPORT",
        price: "$135,000",
        engine: "1.5L Turbo + eDrive (374 ot kuchi)",
        condition: "Ideal (4,200 km) • Tekshirilgan",
        acceleration: "4.4 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?auto=format&fit=crop&w=1400&q=80",
        desc: "Kelajak dizayni va ekologik gibrid texnologiyasining yorqin namunasi."
    },
    {
        id: 5,
        name: "BMW 7 Series (760i xDrive)",
        category: "sedan",
        tag: "LUXURY CLASS",
        price: "$118,000",
        engine: "4.4L V8 TwinPower (544 ot kuchi)",
        condition: "Yangi (0 km) • Executive Lounge",
        acceleration: "4.2 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=1400&q=80",
        desc: "Orqa o'rindiq yo'lovchilari uchun 31 dyuymli 8K kinoteatr ekraniga ega flagman."
    },
    {
        id: 6,
        name: "BMW X6 M60i",
        category: "suv",
        tag: "SPORT COUPE SUV",
        price: "$105,000",
        engine: "4.4L V8 Twin-Turbo (530 ot kuchi)",
        condition: "Yangi (0 km) • M-Sport Pro",
        acceleration: "4.3 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=1400&q=80",
        desc: "Krossover kuchi va kupe nafisligini o'zida birlashtirgan agressiv dizayn."
    },
    {
        id: 7,
        name: "BMW i4 M50 Gran Coupe",
        category: "electric",
        tag: "100% ELECTRIC",
        price: "$74,500",
        engine: "Dual Electric Motor (544 ot kuchi)",
        condition: "Yangi (0 km) • 510 km zaxira",
        acceleration: "3.9 sek (0-100 km/soat)",
        image: "",
        desc: "M bo'linmasi tomonidan yaratilgan birinchi to'liq elektr sport avtomobili."
    },
    {
        id: 8,
        name: "BMW M2 Coupe (G87)",
        category: "sedan",
        tag: "PURE DRIFT",
        price: "$72,000",
        engine: "3.0L Twin-Turbo I6 (460 ot kuchi)",
        condition: "Yangi (0 km) • Orqa tortish (RWD)",
        acceleration: "4.1 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1400&q=80",
        desc: "Ixcham o'lcham, yengil vazn va sof mexanik haydash hissiyoti."
    },
    {
        id: 9,
        name: "BMW X7 xDrive40i",
        category: "suv",
        tag: "7 O'RINLI FLAGMAN",
        price: "$112,000",
        engine: "3.0L Inline-6 Turbo (381 ot kuchi)",
        condition: "Yangi (0 km) • Pnevmo podveska",
        acceleration: "5.8 sek (0-100 km/soat)",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1400&q=80",
        desc: "Katta oila va uzoq safarlar uchun yaratilgan eng keng va hashamatli BMW."
    }
];

// 1. RESPONSIVE NAVBAR BOSHQARUVI
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.querySelector('i').classList.add('fa-bars');
        hamburger.querySelector('i').classList.remove('fa-times');
        
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// 2. AVTOMATIK KARUSEL YARATISH VA BOSHQARISH
const slidesContainer = document.getElementById('slides-container');
const dotsContainer = document.getElementById('carousel-dots');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentSlide = 0;
let slideInterval;

function initCarousel() {
    bmwCars.forEach((car, index) => {
        // Slayd yaratish
        const slide = document.createElement('div');
        slide.className = `slide ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <div class="slide-content">
                <span class="slide-badge">${car.tag}</span>
                <h1>${car.name}</h1>
                <p>${car.desc} — <strong>${car.price}</strong> dan boshlanadi.</p>
                <div class="slide-btns">
                    <a href="#models" class="btn-primary">Modellarni Ko'rish</a>
                </div>
            </div>
        `;
        slidesContainer.appendChild(slide);

        // Nuqta (dot) yaratish
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    startAutoSlide();
}

function updateSlides() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === currentSlide);
    });

    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % bmwCars.length;
    updateSlides();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + bmwCars.length) % bmwCars.length;
    updateSlides();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlides();
    resetAutoSlide();
}

function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 4500); // Har 4.5 soniyada avtomatik almashadi
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

// 3. AVTOMOBIL KARTOCHKALARINI CHIQARISH VA FILTRLASH
const modelsGrid = document.getElementById('models-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderCars(filter = 'all') {
    modelsGrid.innerHTML = '';
    const filteredCars = filter === 'all' 
        ? bmwCars 
        : bmwCars.filter(car => car.category === filter);

    filteredCars.forEach(car => {
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-img-box">
                <img src="${car.image}" alt="${car.name}">
                <span class="car-tag">${car.tag}</span>
            </div>
            <div class="car-info">
                <h3>${car.name}</h3>
                <div class="car-specs">
                    <div><span>Dvigatel:</span> <span class="val">${car.engine}</span></div>
                    <div><span>Mator holati:</span> <span class="val">${car.condition}</span></div>
                    <div><span>Tezlanish:</span> <span class="val">${car.acceleration}</span></div>
                </div>
                <div class="car-bottom">
                    <div class="car-price">
                        <span>Boshlang'ich narx:</span>
                        ${car.price}
                    </div>
                    <button class="btn-buy" onclick="openBuyModal(${car.id})">Sotib olish</button>
                </div>
            </div>
        `;
        modelsGrid.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCars(btn.getAttribute('data-filter'));
    });
});

// 4. SOTIB OLISH MODAL OYNASI LOGIKASI
const modal = document.getElementById('buy-modal');
const closeModal = document.getElementById('close-modal');
const orderForm = document.getElementById('order-form');

function openBuyModal(carId) {
    const car = bmwCars.find(c => c.id === carId);
    if (!car) return;

    document.getElementById('modal-car-title').textContent = car.name;
    document.getElementById('modal-car-img').src = car.image;
    document.getElementById('modal-car-price').textContent = car.price;
    document.getElementById('modal-car-engine').textContent = car.engine;

    modal.classList.add('show');
}

closeModal.addEventListener('click', () => {
    modal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const carName = document.getElementById('modal-car-title').textContent;

    alert(`Rahmat, ${name}! Sizning "${carName}" avtomobili uchun buyurtmangiz qabul qilindi. Menejerlarimiz tez orada ${phone} raqamiga bog'lanishadi.`);
    
    orderForm.reset();
    modal.classList.remove('show');
});

// Sahifa yuklanganda ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    renderCars();
});