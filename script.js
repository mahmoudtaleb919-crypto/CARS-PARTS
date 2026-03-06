/**
 * AutoParts Pro - Global Auto Parts Marketplace
 * Main JavaScript File
 */

$(document).ready(function() {
    // Initialize all functions
    initTypingAnimation();
    initNavbar();
    initMobileMenu();
    initProducts();
    initSearch();
    initFilters();
    initCart();
    initThemeToggle();
    initCounters();
    initContactForm();
    initScrollTop();
    initSmoothScroll();
    initCategoryCards();
});

/**
 * Typing Animation for Hero Title
 */
function initTypingAnimation() {
    const text = "M.TALEB Global Auto Parts Marketplace";
    const typingText = $('#typingText');
    let index = 0;
    
    function type() {
        if (index < text.length) {
            typingText.text(text.substring(0, index + 1));
            index++;
            setTimeout(type, 100);
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 500);
}

/**
 * Navbar Scroll Effect
 */
function initNavbar() {
    const navbar = $('#navbar');
    
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 50) {
            navbar.addClass('scrolled');
        } else {
            navbar.removeClass('scrolled');
        }
    });
    
    // Active nav link on scroll
    const sections = $('section, footer');
    
    $(window).on('scroll', function() {
        let current = '';
        
        sections.each(function() {
            const sectionTop = $(this).offset().top;
            const sectionHeight = $(this).outerHeight();
            
            if ($(window).scrollTop() >= sectionTop - 200) {
                current = $(this).attr('id');
            }
        });
        
        $('.nav-links a').removeClass('active');
        if (current) {
            $('.nav-links a[href="#' + current + '"]').addClass('active');
        }
    });
}

/**
 * Mobile Menu
 */
function initMobileMenu() {
    const mobileMenuBtn = $('#mobileMenuBtn');
    const mobileMenu = $('#mobileMenu');
    const mobileOverlay = $('#mobileOverlay');
    const mobileClose = $('#mobileClose');
    const mobileLinks = $('.mobile-nav-links a');
    
    mobileMenuBtn.on('click', function() {
        mobileMenu.addClass('active');
        mobileOverlay.addClass('active');
        $('body').css('overflow', 'hidden');
    });
    
    function closeMenu() {
        mobileMenu.removeClass('active');
        mobileOverlay.removeClass('active');
        $('body').css('overflow', '');
    }
    
    mobileClose.on('click', closeMenu);
    mobileOverlay.on('click', closeMenu);
    
    mobileLinks.on('click', closeMenu);
}

/**
 * Products Data and Rendering
 */
const products = [
    {
        id: 1,
        name: "Performance Air Filter Pro",
        category: "engine",
        price: 89.99,
        rating: 5,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Ceramic Brake Pads Set",
        category: "brakes",
        price: 129.99,
        rating: 4,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        name: "LED Headlight Conversion Kit",
        category: "electrical",
        price: 199.99,
        rating: 5,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        name: "Sport Suspension Coilovers",
        category: "suspension",
        price: 899.99,
        rating: 5,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        name: "Turbocharger Performance Kit",
        category: "engine",
        price: 1299.99,
        rating: 4,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        name: "Racing Oil Filter Premium",
        category: "engine",
        price: 34.99,
        rating: 5,
        reviews: 445,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop"
    },
    {
        id: 7,
        name: "Carbon Fiber Side Mirrors",
        category: "exterior",
        price: 249.99,
        rating: 4,
        reviews: 123,
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=400&fit=crop"
    },
    {
        id: 8,
        name: "Car Battery Platinum 70Ah",
        category: "electrical",
        price: 159.99,
        rating: 5,
        reviews: 278,
        image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=400&h=400&fit=crop"
    },
    {
        id: 9,
        name: "Performance Spark Plugs Set",
        category: "engine",
        price: 59.99,
        rating: 4,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=400&fit=crop"
    },
    {
        id: 10,
        name: "Sport Steering Wheel Leather",
        category: "interior",
        price: 329.99,
        rating: 5,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=400&fit=crop"
    },
    {
        id: 11,
        name: "Rear Spoiler Carbon Fiber",
        category: "exterior",
        price: 399.99,
        rating: 4,
        reviews: 78,
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop"
    },
    {
        id: 12,
        name: "Shock Absorbers Heavy Duty",
        category: "suspension",
        price: 449.99,
        rating: 5,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1494905998402-395d579af97f?w=400&h=400&fit=crop"
    }
];

let currentFilter = 'all';
let currentSearch = '';

function initProducts() {
    renderProducts(products);
}

function renderProducts(productsToRender) {
    const productsGrid = $('#productsGrid');
    const noResults = $('#noResults');
    
    if (productsToRender.length === 0) {
        productsGrid.html('');
        noResults.fadeIn();
        return;
    }
    
    noResults.fadeOut();
    
    const productsHTML = productsToRender.map(product => createProductCard(product)).join('');
    productsGrid.html(productsHTML);
    
    // Add animation
    $('.product-card').each(function(index) {
        $(this).css({
            'opacity': 0,
            'transform': 'translateY(30px)'
        });
        
        setTimeout(() => {
            $(this).animate({
                'opacity': 1,
                'transform': 'translateY(0)'
            }, 300 + (index * 50));
        }, 100);
    });
}

function createProductCard(product) {
    const stars = generateStars(product.rating);
    const categoryLabel = product.category.charAt(0).toUpperCase() + product.category.slice(1);
    
    return `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <div class="product-image">
                <span class="product-badge">${categoryLabel}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${stars}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i>
                    <span>Add to Cart</span>
                </button>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="fas fa-star empty"></i>';
        }
    }
    return stars;
}

/**
 * Search Functionality
 */
function initSearch() {
    const searchInput = $('#searchInput');
    let debounceTimer;
    
    searchInput.on('input', function() {
        clearTimeout(debounceTimer);
        
        debounceTimer = setTimeout(() => {
            currentSearch = $(this).val().toLowerCase();
            filterProducts();
        }, 300);
    });
}

/**
 * Filter Functionality
 */
function initFilters() {
    const filterBtns = $('.filter-btn');
    
    filterBtns.on('click', function() {
        filterBtns.removeClass('active');
        $(this).addClass('active');
        
        currentFilter = $(this).data('filter');
        filterProducts();
    });
}

function filterProducts() {
    let filtered = products;
    
    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    
    // Filter by search
    if (currentSearch) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(currentSearch) ||
            p.category.toLowerCase().includes(currentSearch)
        );
    }
    
    renderProducts(filtered);
}

/**
 * Category Cards
 */
function initCategoryCards() {
    const categoryCards = $('.category-card');
    
    categoryCards.on('click', function() {
        const category = $(this).data('category');
        
        // Update filter buttons
        $('.filter-btn').removeClass('active');
        
        // Map category to filter
        let filterCategory = category;
        if (category === 'interior' || category === 'exterior') {
            filterCategory = 'engine'; // Default for demo
        }
        
        $(`.filter-btn[data-filter="${filterCategory}"]`).addClass('active');
        currentFilter = filterCategory;
        
        // Scroll to products
        $('html, body').animate({
            scrollTop: $('#products').offset().top - 100
        }, 500);
        
        filterProducts();
    });
}

/**
 * Shopping Cart
 */
let cart = JSON.parse(localStorage.getItem('autoparts_cart')) || [];

function initCart() {
    updateCartBadge();
    renderCartItems();
    
    // Add to cart button click
    $(document).on('click', '.add-to-cart', function() {
        const productId = $(this).data('id');
        addToCart(productId);
        
        // Visual feedback
        $(this).addClass('added');
        $(this).find('span').text('Added!');
        
        setTimeout(() => {
            $(this).removeClass('added');
            $(this).find('span').text('Add to Cart');
        }, 1500);
    });
    
    // Open cart sidebar
    $('#cartBtn').on('click', function() {
        $('#cartSidebar').addClass('active');
        $('#cartOverlay').addClass('active');
        $('body').css('overflow', 'hidden');
    });
    
    // Close cart sidebar
    $('#cartClose, #cartOverlay').on('click', function() {
        $('#cartSidebar').removeClass('active');
        $('#cartOverlay').removeClass('active');
        $('body').css('overflow', '');
    });
    
    // Checkout button
    $('#checkoutBtn').on('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Thank you for your order! Total: $' + calculateTotal().toFixed(2));
        cart = [];
        saveCart();
        renderCartItems();
        updateCartBadge();
    });
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push({
                ...product,
                quantity: 1
            });
        }
    }
    
    saveCart();
    updateCartBadge();
    renderCartItems();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    renderCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCartItems();
        }
    }
}

function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function saveCart() {
    localStorage.setItem('autoparts_cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('#cartBadge').text(totalItems);
    
    if (totalItems > 0) {
        $('#cartBadge').fadeIn();
    } else {
        $('#cartBadge').fadeOut();
    }
}

function renderCartItems() {
    const cartItemsContainer = $('#cartItems');
    const cartTotal = $('#cartTotal');
    const cartEmpty = $('#cartEmpty');
    
    if (cart.length === 0) {
        cartItemsContainer.html(`
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `);
        cartTotal.text('$0.00');
        return;
    }
    
    const cartHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn decrease" data-id="${item.id}">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn increase" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    cartItemsContainer.html(cartHTML);
    cartTotal.text('$' + calculateTotal().toFixed(2));
    
    // Quantity buttons
    $('.qty-btn.decrease').on('click', function() {
        updateQuantity($(this).data('id'), -1);
    });
    
    $('.qty-btn.increase').on('click', function() {
        updateQuantity($(this).data('id'), 1);
    });
    
    // Remove buttons
    $('.cart-item-remove').on('click', function() {
        removeFromCart($(this).data('id'));
    });
}

/**
 * Theme Toggle (Dark/Light Mode)
 */
function initThemeToggle() {
    const themeToggle = $('#themeToggle');
    const html = $('html');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('autoparts_theme') || 'dark';
    html.attr('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.on('click', function() {
        const currentTheme = html.attr('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.attr('data-theme', newTheme);
        localStorage.setItem('autoparts_theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = $('#themeToggle i');
    if (theme === 'dark') {
        icon.removeClass('fa-sun').addClass('fa-moon');
    } else {
        icon.removeClass('fa-moon').addClass('fa-sun');
    }
}

/**
 * Statistics Counter Animation
 */
function initCounters() {
    const counters = $('.counter');
    let animated = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.5 });
    
    const aboutSection = $('#about');
    if (aboutSection.length) {
        observer.observe(aboutSection[0]);
    }
}

function animateCounters() {
    $('.counter').each(function() {
        const target = parseInt($(this).data('target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                $(this).text(Math.floor(current).toLocaleString());
                requestAnimationFrame(updateCounter);
            } else {
                $(this).text(target.toLocaleString() + (target >= 1000 ? '+' : '+'));
            }
        };
        
        updateCounter();
    });
}

/**
 * Contact Form Validation
 */
function initContactForm() {
    const form = $('#contactForm');
    
    form.on('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Clear previous errors
        $('.error-message').text('');
        $('.form-group').removeClass('error');
        
        // Validate Name
        const name = $('#name').val().trim();
        if (name === '') {
            $('#nameError').text('Name is required');
            isValid = false;
        } else if (name.length < 2) {
            $('#nameError').text('Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate Email
        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            $('#emailError').text('Email is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#emailError').text('Please enter a valid email');
            isValid = false;
        }
        
        // Validate Subject
        const subject = $('#subject').val().trim();
        if (subject === '') {
            $('#subjectError').text('Subject is required');
            isValid = false;
        }
        
        // Validate Message
        const message = $('#message').val().trim();
        if (message === '') {
            $('#messageError').text('Message is required');
            isValid = false;
        } else if (message.length < 10) {
            $('#messageError').text('Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            $('#formStatus').removeClass('error').addClass('success').text('Thank you! Your message has been sent successfully.').fadeIn();
            
            // Reset form
            form[0].reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                $('#formStatus').fadeOut();
            }, 5000);
        } else {
            $('#formStatus').removeClass('success').addClass('error').text('Please fix the errors above.').fadeIn();
        }
    });
    
    // Real-time validation
    $('#name, #email, #subject, #message').on('input', function() {
        $(this).siblings('.error-message').text('');
    });
}

/**
 * Scroll to Top Button
 */
function initScrollTop() {
    const scrollTopBtn = $('#scrollTop');
    
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 300) {
            scrollTopBtn.addClass('visible');
        } else {
            scrollTopBtn.removeClass('visible');
        }
    });
    
    scrollTopBtn.on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });
}

/**
 * Smooth Scroll for Navigation
 */
function initSmoothScroll() {
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this).attr('href');
        
        if (target !== '#' && $(target).length) {
            e.preventDefault();
            
            $('html, body').animate({
                scrollTop: $(target).offset().top - 80
            }, 500);
        }
    });
}
