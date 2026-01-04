// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const header = document.getElementById('header');
const categoryCards = document.querySelectorAll('.category-card');
const orderBtns = document.querySelectorAll('.btn-order');
const searchInput = document.querySelector('.search-input');

// Header scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Modal Controls
loginBtn.addEventListener('click', () => openModal(loginModal));
signupBtn.addEventListener('click', () => openModal(signupModal));

closeLogin.addEventListener('click', () => closeModal(loginModal));
closeSignup.addEventListener('click', () => closeModal(signupModal));

switchToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(loginModal);
    openModal(signupModal);
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(signupModal);
    openModal(loginModal);
});

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modals on outside click
[loginModal, signupModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
});

// Form submissions
document.querySelectorAll('.auth-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = form.querySelector('input[type="tel"]').value;
        
        if (phone && phone.length >= 10) {
            alert(`OTP sent to ${phone}! Check your messages.`);
            closeModal(form.closest('.modal'));
        } else {
            alert('Please enter a valid phone number');
        }
    });
});

// Category hover effects
categoryCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const category = card.dataset.category;
        console.log(`Exploring ${category.toUpperCase()} category!`);
    });
    
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        alert(`Redirecting to ${category} restaurants...`);
    });
});

// Order button effects
orderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.textContent = 'Added to Cart! 🎉';
        btn.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
        
        setTimeout(() => {
            btn.textContent = 'Order Now';
            btn.style.background = 'linear-gradient(135deg, #ff6b6b, #feca57)';
        }, 2000);
    });
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    console.log(`Searching for: ${query}`);
    
    if (query.length > 2) {
        setTimeout(() => {
            console.log(`Found results for "${query}"`);
        }, 500);
    }
});

// Location autocomplete simulation
document.querySelector('.location-field').addEventListener('input', (e) => {
    const query = e.target.value;
    if (query.includes('Hyderabad')) {
        e.target.value = 'Hyderabad, Telangana - 20 mins';
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.category-card, .restaurant-card, .section-title').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});
