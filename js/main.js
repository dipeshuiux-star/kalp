// ==========================================================================
// Kalp Design Studio - Main JavaScript
// ==========================================================================

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            if (!mobileMenu.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                mobileMenu.classList.remove('active');
            }
        }
    });
});

// Trainer Carousel
function initTrainerCarousel() {
    const carousel = document.querySelector('.trainer-carousel');
    if (!carousel) return;
    
    const track = carousel.querySelector('.trainer-carousel-track');
    const cards = carousel.querySelectorAll('.trainer-card');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    const cardWidth = cards[0].offsetWidth + 24; // Include gap
    
    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
                updateCarousel();
            }
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });
    }
    
    // Auto-scroll on mobile
    if (window.innerWidth <= 768) {
        let autoScrollInterval = setInterval(function() {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateCarousel();
        }, 3000);
        
        carousel.addEventListener('mouseenter', function() {
            clearInterval(autoScrollInterval);
        });
        
        carousel.addEventListener('mouseleave', function() {
            autoScrollInterval = setInterval(function() {
                if (currentIndex < cards.length - 1) {
                    currentIndex++;
                } else {
                    currentIndex = 0;
                }
                updateCarousel();
            }, 3000);
        });
    }
}

// Initialize carousel when DOM is ready
document.addEventListener('DOMContentLoaded', initTrainerCarousel);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Category Filter Toggle
function initCategoryFilters() {
    const filterButtons = document.querySelectorAll('.category-filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter products/workshops (for now, just visual feedback)
            const category = this.dataset.category;
            // In a real implementation, you would filter the items here
        });
    });
}

document.addEventListener('DOMContentLoaded', initCategoryFilters);

// Wishlist Toggle
function initWishlist() {
    const wishlistButtons = document.querySelectorAll('.product-card-wishlist');
    
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            // In a real implementation, you would save to localStorage or send to server
        });
    });
}

document.addEventListener('DOMContentLoaded', initWishlist);

// Like Toggle for Workshops
function initWorkshopLikes() {
    const likeButtons = document.querySelectorAll('.workshop-card-like');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            // In a real implementation, you would save to localStorage or send to server
        });
    });
}

document.addEventListener('DOMContentLoaded', initWorkshopLikes);

// Card Click Handlers
document.addEventListener('DOMContentLoaded', function() {
    // Product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const link = this.querySelector('a');
            if (link) {
                window.location.href = link.href;
            }
        });
    });
    
    // Workshop cards
    document.querySelectorAll('.workshop-card').forEach(card => {
        card.addEventListener('click', function() {
            const link = this.querySelector('a');
            if (link) {
                window.location.href = link.href;
            }
        });
    });
    
    // Trainer cards
    document.querySelectorAll('.trainer-card').forEach(card => {
        card.addEventListener('click', function() {
            const link = this.querySelector('a');
            if (link) {
                window.location.href = link.href;
            }
        });
    });
});

// Search Bar (Static - no real search logic)
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.querySelector('.search-bar form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = this.querySelector('input').value;
            if (query.trim()) {
                // In a real implementation, you would perform search here
                alert('Search functionality coming soon! You searched for: ' + query);
            }
        });
    }
});

// Sticky Header Enhancement
window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    }
});

