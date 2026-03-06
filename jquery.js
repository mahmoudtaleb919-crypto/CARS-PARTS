/**
 * AutoParts Pro - jQuery Version
 * Alternative jQuery-based functionality
 * This file provides additional jQuery animations and effects
 */

$(document).ready(function() {
    // Initialize jQuery-specific effects
    initJQueryAnimations();
    initParallaxEffect();
    initProductHoverEffects();
    initNavbarScrollAnimation();
    initRevealAnimations();
});

/**
 * jQuery-specific Animations
 */
function initJQueryAnimations() {
    // Fade in elements on load
    $('.hero-content > *').each(function(i) {
        $(this).css({
            'opacity': 0,
            'transform': 'translateY(30px)'
        });
        
        setTimeout(() => {
            $(this).animate({
                'opacity': 1,
                'transform': 'translateY(0)'
            }, 800, 'easeOutExpo');
        }, i * 200);
    });
    
    // Stagger animation for category cards
    $('.category-card').each(function(i) {
        $(this).css('opacity', 0);
        
        setTimeout(() => {
            $(this).animate({
                'opacity': 1
            }, 500, 'easeOutExpo');
        }, i * 100);
    });
}

/**
 * Parallax Effect for Hero
 */
function initParallaxEffect() {
    const hero = $('.hero');
    
    $(window).on('scroll', function() {
        const scrolled = $(window).scrollTop();
        const heroBg = $('.hero-bg');
        
        heroBg.css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
    });
}

/**
 * Enhanced Product Hover Effects
 */
function initProductHoverEffects() {
    // Using event delegation for dynamically added elements
    $(document).on('mouseenter', '.product-card', function() {
        $(this).find('.product-image img').animate({
            'scale': 1.1
        }, 300, 'easeOutExpo');
        
        $(this).find('.add-to-cart').animate({
            'backgroundColor': '#e63946',
            'borderColor': '#e63946',
            'color': '#ffffff'
        }, 200);
    });
    
    $(document).on('mouseleave', '.product-card', function() {
        $(this).find('.product-image img').animate({
            'scale': 1
        }, 300, 'easeOutExpo');
        
        $(this).find('.add-to-cart').animate({
            'backgroundColor': '',
            'borderColor': '',
            'color': ''
        }, 200);
    });
}

/**
 * Navbar Scroll Animation
 */
function initNavbarScrollAnimation() {
    const navbar = $('.navbar');
    const navContainer = $('.nav-container');
    
    $(window).on('scroll', function() {
        const scrollTop = $(this).scrollTop();
        
        if (scrollTop > 100) {
            navContainer.animate({
                'paddingTop': '10px',
                'paddingBottom': '10px'
            }, 200);
        } else {
            navContainer.animate({
                'paddingTop': '0',
                'paddingBottom': '0'
            }, 200);
        }
    });
}

/**
 * Reveal Animations on Scroll
 */
function initRevealAnimations() {
    // Create observer for reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('reveal-active');
            }
        });
    }, observerOptions);
    
    // Observe sections
    $('.section-header, .category-card, .stat-card, .contact-item').each(function() {
        $(this).css({
            'opacity': 0,
            'transform': 'translateY(50px)'
        });
        observer.observe(this);
    });
    
    // Animate when reveal class is added
    $(document).on('mouseenter', '.reveal-active', function() {
        $(this).animate({
            'opacity': 1,
            'transform': 'translateY(0)'
        }, 600, 'easeOutExpo');
    });
}

// Additional jQuery utility functions

/**
 * Custom easing function
 */
$.easing.easeOutExpo = function(x, t, b, c, d) {
    return t === d ? b + c : c * (-Math.pow(2, -10 * t / d) + 1) + b;
};

/**
 * Loading animation
 */
function showLoading(element) {
    $(element).html('<div class="loading-spinner"></div>');
}

function hideLoading(element) {
    $(element).find('.loading-spinner').remove();
}

/**
 * Toast notification
 */
function showToast(message, type = 'success') {
    const toast = $(`
        <div class="toast toast-${type}">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `);
    
    $('body').append(toast);
    
    toast.animate({
        'opacity': 1,
        'transform': 'translateY(0)'
    }, 300);
    
    setTimeout(() => {
        toast.animate({
            'opacity': 0,
            'transform': 'translateY(-20px)'
        }, 300, function() {
            $(this).remove();
        });
    }, 3000);
}

/**
 * Smooth scroll to element
 */
$.fn.smoothScrollTo = function(speed = 500) {
    const target = $(this).attr('href');
    if (target && $(target).length) {
        $('html, body').animate({
            scrollTop: $(target).offset().top - 80
        }, speed);
    }
    return this;
};

/**
 * Count up animation
 */
$.fn.countUp = function(options) {
    const settings = $.extend({
        duration: 2000,
        suffix: ''
    }, options);
    
    return this.each(function() {
        const target = parseInt($(this).data('target'));
        const element = $(this);
        const duration = settings.duration;
        const increment = target / (duration / 16);
        let current = 0;
        
        function update() {
            current += increment;
            if (current < target) {
                element.text(Math.floor(current) + settings.suffix);
                requestAnimationFrame(update);
            } else {
                element.text(target + settings.suffix);
            }
        }
        
        update();
    });
};

/**
 * Accordion functionality
 */
$.fn.accordion = function(options) {
    const settings = $.extend({
        speed: 300,
        oneOpen: true
    }, options);
    
    return this.each(function() {
        const container = $(this);
        const items = container.children();
        
        items.each(function() {
            const item = $(this);
            const header = item.find('.accordion-header');
            const content = item.find('.accordion-content');
            
            header.on('click', function() {
                if (settings.oneOpen) {
                    items.not(item).removeClass('active').find('.accordion-content').slideUp(settings.speed);
                }
                
                item.toggleClass('active');
                content.slideToggle(settings.speed);
            });
        });
    });
};

/**
 * Tabs functionality
 */
$.fn.tabs = function() {
    return this.each(function() {
        const container = $(this);
        const tabs = container.find('.tab');
        const contents = container.find('.tab-content');
        
        tabs.on('click', function() {
            const target = $(this).data('tab');
            
            tabs.removeClass('active');
            $(this).addClass('active');
            
            contents.hide();
            $('#' + target).fadeIn(300);
        });
    });
};

/**
 * Modal functionality
 */
$.fn.modal = function(options) {
    const settings = $.extend({
        closeOnOverlay: true,
        closeOnEsc: true
    }, options);
    
    const modal = $(this);
    const overlay = $('.modal-overlay');
    
    function open() {
        modal.addClass('active');
        overlay.fadeIn(300);
    }
    
    function close() {
        modal.removeClass('active');
        overlay.fadeOut(300);
    }
    
    // Event listeners
    modal.find('.modal-close').on('click', close);
    
    if (settings.closeOnOverlay) {
        overlay.on('click', close);
    }
    
    if (settings.closeOnEsc) {
        $(document).on('keydown', function(e) {
            if (e.key === 'Escape' && modal.hasClass('active')) {
                close();
            }
        });
    }
    
    return { open, close };
};

/**
 * Image lazy load enhancement
 */
function initLazyLoad() {
    $('img[data-src]').each(function() {
        const img = $(this);
        
        img.on('load', function() {
            $(this).animate({ 'opacity': 1 }, 300);
        });
        
        // Trigger load if already in viewport
        if (img.offset().top < $(window).height()) {
            img.attr('src', img.data('src')).attr('data-src', '');
        }
    });
}

// Initialize lazy load
initLazyLoad();

// Re-init on scroll (for dynamically loaded content)
$(window).on('scroll', _.throttle(initLazyLoad, 200));

/**
 * Form validation enhancement
 */
$.fn.validateForm = function(rules) {
    const form = $(this);
    let isValid = true;
    
    form.find('input, textarea, select').each(function() {
        const input = $(this);
        const name = input.attr('name');
        const rule = rules[name];
        
        if (rule) {
            if (rule.required && !input.val().trim()) {
                showInputError(input, rule.messages.required);
                isValid = false;
            } else if (rule.pattern && !rule.pattern.test(input.val())) {
                showInputError(input, rule.messages.invalid);
                isValid = false;
            } else {
                clearInputError(input);
            }
        }
    });
    
    return isValid;
};

function showInputError(input, message) {
    input.addClass('error');
    input.siblings('.error-message').text(message).fadeIn();
}

function clearInputError(input) {
    input.removeClass('error');
    input.siblings('.error-message').fadeOut();
}

/**
 * Debounce function
 */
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

/**
 * Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions to global scope for use in script.js
window.showToast = showToast;
window.debounce = debounce;
window.throttle = throttle;
