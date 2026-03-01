/**
 * Pawfect Pals Pet Shop
 * JavaScript functionality for interactions and animations
 */

// ============================================================================
// MOBILE MENU TOGGLE
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    
    /**
     * Toggle mobile menu open/close
     */
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        menuOverlay.classList.toggle('active');
    }
    
    /**
     * Close mobile menu
     */
    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
    }
    
    // Toggle menu when hamburger icon is clicked
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    // Close menu when overlay is clicked
    menuOverlay.addEventListener('click', closeMobileMenu);
    
    // Close menu when a navigation link is clicked
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // ========================================================================
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // ========================================================================
    
    /**
     * Smooth scroll to section when navigation link is clicked
     */
    const allLinks = document.querySelectorAll('a[href^="#"]');
    
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            // Don't scroll if no target or target is just '#'
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Smooth scroll with offset to account for sticky header
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================================================
    // CART FUNCTIONALITY
    // ========================================================================
    
    let cartCount = 0;
    const cartBadge = document.getElementById('cartBadge');
    
    /**
     * Initialize Add to Cart buttons
     */
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get product information from the card
            const card = this.closest('.pastel-card');
            const productName = card.querySelector('h3').textContent;
            
            // Increase cart count
            cartCount++;
            updateCartBadge();
            
            // Show success message
            showCartAlert(productName);
            
            // Add visual feedback to button
            addButtonFeedback(this);
        });
    });
    
    /**
     * Update cart badge with current count
     */
    function updateCartBadge() {
        cartBadge.textContent = cartCount;
        
        // Add animation effect to badge
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 300);
    }
    
    /**
     * Show cart success alert
     */
    function showCartAlert(productName) {
        // Create alert element
        const alert = document.createElement('div');
        alert.className = 'fixed top-20 right-4 md:right-8 bg-green-400 text-white px-6 py-4 rounded-full shadow-lg z-50 animate-fadeInDown';
        alert.textContent = `Added "${productName}" to cart! 🐾`;
        
        document.body.appendChild(alert);
        
        // Add animation
        alert.style.animation = 'slideInRight 0.4s ease-out';
        
        // Remove alert after 3 seconds
        setTimeout(() => {
            alert.style.animation = 'slideOutRight 0.4s ease-in';
            setTimeout(() => {
                alert.remove();
            }, 400);
        }, 3000);
    }
    
    /**
     * Add button feedback animation
     */
    function addButtonFeedback(button) {
        const originalText = button.textContent;
        
        // Change button appearance
        button.style.transform = 'scale(0.95)';
        button.textContent = '✓ Added!';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.textContent = originalText;
        }, 800);
    }
    
    // ========================================================================
    // SHOP NOW BUTTON
    // ========================================================================
    
    const shopNowButton = document.querySelector('button:contains("Shop Now")');
    
    // Find Shop Now button (it's not easily selectable with :contains)
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (button.textContent.trim() === 'Shop Now') {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const productsSection = document.getElementById('products');
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = productsSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            });
        }
    });
    
    // ========================================================================
    // ANIMATIONS - CSS KEYFRAMES (loaded via inline styles)
    // ========================================================================
    
    // Add animation styles to document
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
        
        @keyframes fadeInDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .transition {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
    // ========================================================================
    // ADVANCED FEATURES
    // ========================================================================
    
    /**
     * Product card hover scale effect (via CSS, but we ensure smooth interaction)
     */
    const productCards = document.querySelectorAll('.pastel-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    /**
     * Detect if user is on mobile and adjust animations
     */
    function isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
            || window.innerWidth < 768;
    }
    
    /**
     * Disable animation-heavy features on mobile for better performance
     */
    if (isMobileDevice()) {
        const floatingPaws = document.querySelectorAll('.floating-paw');
        floatingPaws.forEach(paw => {
            paw.style.animation = 'none';
            paw.style.opacity = '0.1';
        });
    }
    
    /**
     * Add scroll event listener for navbar shadow effect
     */
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        
        if (window.scrollY > 0) {
            header.style.boxShadow = '0 4px 12px rgba(249, 168, 212, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }
    });
    
    /**
     * Initialize cart persistence (localStorage)
     */
    function loadCart() {
        const savedCart = localStorage.getItem('pawfectPalsCart');
        if (savedCart) {
            cartCount = parseInt(savedCart);
            cartBadge.textContent = cartCount;
        }
    }
    
    function saveCart() {
        localStorage.setItem('pawfectPalsCart', cartCount);
    }
    
    // Load cart on page load
    loadCart();
    
    // Update cart buttons to also save to localStorage
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            saveCart();
        });
    });
    
    /**
     * Performance: lazy load images when they come into view
     */
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '1';
                    observer.unobserve(img);
                }
            });
        });
        
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
            imageObserver.observe(img);
        });
    }
    
    // ========================================================================
    // KEYBOARD ACCESSIBILITY
    // ========================================================================
    
    /**
     * Close mobile menu with ESC key
     */
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeMobileMenu();
        }
    });
    
    /**
     * Add keyboard navigation for buttons
     */
    const interactableButtons = document.querySelectorAll('button, a');
    interactableButtons.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #F9A8D4';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
});

// ============================================================================
// END OF JAVASCRIPT
// ============================================================================
