// ===================================
// Travel Website - Interactive Elements
// ===================================

document.addEventListener('DOMContentLoaded', function () {
    // Navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const contactBtn = document.getElementById('contact-btn');
    const bookNowBtn = document.getElementById('book-now-btn');

    // Cards
    const cards = document.querySelectorAll('.card');
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');

    // Background and hero text
    const bgImage = document.getElementById('bg-image');
    const heroTitle = document.querySelector('.hero-title');
    const heroLocation = document.querySelector('.hero-location');

    // ===================================
    // Card Swap Animation
    // ===================================

    function swapCardWithHero(card) {
        const cardImage = card.querySelector('.card-image');
        const cardTitle = card.querySelector('.card-title').textContent;
        const cardSubtitle = card.querySelector('.card-subtitle').textContent;

        const cardData = {
            image: cardImage.src,
            title: cardTitle,
            location: cardSubtitle
        };

        const tempHeroData = {
            image: bgImage.src,
            title: heroTitle.innerHTML,
            location: heroLocation.textContent
        };

        bgImage.style.transition = 'filter 0.4s ease';
        bgImage.style.filter = 'blur(20px)';
        cardImage.style.transition = 'filter 0.4s ease';
        cardImage.style.filter = 'blur(20px)';

        setTimeout(() => {
            bgImage.src = cardData.image;
            cardImage.src = tempHeroData.image;

            heroTitle.innerHTML = cardData.title;
            heroLocation.textContent = cardData.location;

            const simplifiedTitle = tempHeroData.title.replace(/<br>/g, ' ').replace(/Welcome to the jungle/i, 'Jungle').replace(/Welcome to/i, '').trim();
            card.querySelector('.card-title').textContent = simplifiedTitle || 'Jungle';
            card.querySelector('.card-subtitle').textContent = tempHeroData.location;

            setTimeout(() => {
                bgImage.style.filter = 'blur(0px)';
                cardImage.style.filter = 'blur(0px)';
            }, 50);
        }, 400);
    }

    // ===================================
    // Navigation Interactions
    // ===================================

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    contactBtn.addEventListener('click', function () {
        console.log('Contact clicked');
        window.location.href = 'mailto:siddhantsshende@gmail.com?subject=Contact Inquiry&body=Hello, I would like to contact you regarding.....';
    });

    // Book Now button - opens Gmail
    bookNowBtn.addEventListener('click', function () {
        console.log('Book Now clicked');
        window.location.href = 'mailto:siddhantsshende@gmail.com?subject=Booking Inquiry&body=Hello, I would like to inquire about booking a trip.';
    });

    // CTA Section Buttons
    const ctaBookBtn = document.getElementById('cta-book-btn');
    const ctaContactBtn = document.getElementById('cta-contact-btn');

    if (ctaBookBtn) {
        ctaBookBtn.addEventListener('click', function () {
            window.location.href = 'mailto:siddhantsshende@gmail.com?subject=Trip Booking Request&body=Hello, I would like to book a trip with VOYAGE.';
        });
    }

    if (ctaContactBtn) {
        ctaContactBtn.addEventListener('click', function () {
            window.location.href = 'mailto:siddhantsshende@gmail.com?subject=General Inquiry&body=Hello, I would like to get in touch with VOYAGE.';
        });
    }

    // ===================================
    // Card Interactions
    // ===================================

    cards.forEach(card => {
        card.addEventListener('click', function () {
            const destination = this.getAttribute('data-destination');
            console.log('Destination clicked:', destination);
            swapCardWithHero(this);
        });

        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.05)`;
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });

    // ===================================
    // Bottom Navigation
    // ===================================

    bottomNavItems.forEach(item => {
        item.addEventListener('click', function () {
            bottomNavItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            console.log('Bottom nav clicked:', this.textContent);
        });
    });

    // ===================================
    // Parallax Scrolling Effect
    // ===================================

    let ticking = false;

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                const scrolled = window.pageYOffset;
                if (bgImage) {
                    bgImage.style.transform = `translateY(${scrolled * 0.5}px) scale(1.1)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });

    // ===================================
    // Mouse Move Parallax on Hero
    // ===================================

    const hero = document.querySelector('.hero');

    hero.addEventListener('mousemove', function (e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        if (bgImage) {
            const moveX = (mouseX - 0.5) * 20;
            const moveY = (mouseY - 0.5) * 20;
            bgImage.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
        }
    });

    // ===================================
    // Keyboard Navigation
    // ===================================

    document.addEventListener('keydown', function (e) {
        const currentCard = document.querySelector('.card.focused');
        const cardArray = Array.from(cards);

        if (e.key === 'ArrowRight') {
            e.preventDefault();
            if (currentCard) {
                const currentIndex = cardArray.indexOf(currentCard);
                const nextIndex = (currentIndex + 1) % cardArray.length;
                currentCard.classList.remove('focused');
                cardArray[nextIndex].classList.add('focused');
                cardArray[nextIndex].focus();
            } else {
                cardArray[0].classList.add('focused');
                cardArray[0].focus();
            }
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (currentCard) {
                const currentIndex = cardArray.indexOf(currentCard);
                const prevIndex = (currentIndex - 1 + cardArray.length) % cardArray.length;
                currentCard.classList.remove('focused');
                cardArray[prevIndex].classList.add('focused');
                cardArray[prevIndex].focus();
            } else {
                cardArray[cardArray.length - 1].classList.add('focused');
                cardArray[cardArray.length - 1].focus();
            }
        }
    });

    // ===================================
    // Page Load Animation
    // ===================================

    window.addEventListener('load', function () {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.8s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // ===================================
    // Intersection Observer for Animations
    // ===================================

    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    cards.forEach(card => observer.observe(card));

    // ===================================
    // Dynamic Background Blur on Scroll
    // ===================================

    window.addEventListener('scroll', function () {
        const scrollPosition = window.pageYOffset;
        const blurAmount = Math.min(scrollPosition / 100, 5);

        if (bgImage) {
            bgImage.style.filter = `blur(${blurAmount}px)`;
        }
    });
});

// ===================================
// Utility Functions
// ===================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
