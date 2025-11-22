// Initialize Swiper Carousel
const swiper = new Swiper('.swiper-container', {
    direction: 'vertical',
    slidesPerView: 1,
    spaceBetween: 0,
    mousewheel: {
        invert: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '"></span>';
        },
    },
    keyboard: {
        enabled: true,
    },
});

// Interactive Bowl Slider
const bowlSlider = document.getElementById('bowlSlider');
const bowlOverlay = document.getElementById('bowlOverlay');
const sliderDivider = document.getElementById('sliderDivider');

if (bowlSlider && bowlOverlay && sliderDivider) {
    // Function to update the overlay clip-path and divider position
    function updateBowlMask(value) {
        const percentage = value / 100;
        bowlOverlay.style.clipPath = `inset(0 ${100 - percentage * 100}% 0 0)`;
        sliderDivider.style.left = `${percentage * 100}%`;
    }

    // Initialize at 50%
    updateBowlMask(50);

    // Initial animation to demonstrate interactivity
    let animationPlayed = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animationPlayed) {
                animationPlayed = true;
                // Animate from 30% to 70% and back to 50%
                setTimeout(() => {
                    let progress = 50;
                    const slideLeft = setInterval(() => {
                        progress -= 1;
                        if (progress <= 30) {
                            clearInterval(slideLeft);
                            setTimeout(() => {
                                const slideRight = setInterval(() => {
                                    progress += 1;
                                    if (progress >= 70) {
                                        clearInterval(slideRight);
                                        setTimeout(() => {
                                            const slideCenter = setInterval(() => {
                                                progress -= 1;
                                                if (progress <= 50) {
                                                    progress = 50;
                                                    clearInterval(slideCenter);
                                                }
                                                bowlSlider.value = progress;
                                                updateBowlMask(progress);
                                            }, 30);
                                        }, 300);
                                    }
                                    bowlSlider.value = progress;
                                    updateBowlMask(progress);
                                }, 30);
                            }, 300);
                        }
                        bowlSlider.value = progress;
                        updateBowlMask(progress);
                    }, 30);
                }, 800);
            }
        });
    }, { threshold: 0.5 });

    const bowlWrapper = document.querySelector('.bowl-wrapper');
    if (bowlWrapper) {
        observer.observe(bowlWrapper);
    }

    // Handle slider input
    bowlSlider.addEventListener('input', function (e) {
        updateBowlMask(e.target.value);
    });

    // Mouse tracking on bowl container
    const bowlContainer = document.querySelector('.bowl-wrapper');
    if (bowlContainer) {
        bowlContainer.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            const clampedPercentage = Math.max(0, Math.min(100, percentage));
            bowlSlider.value = clampedPercentage;
            updateBowlMask(clampedPercentage);
        });

        // Reset on mouse leave
        bowlContainer.addEventListener('mouseleave', function () {
            bowlSlider.value = 50;
            updateBowlMask(50);
        });
    }

    // Touch support for mobile
    bowlSlider.addEventListener('touchmove', function (e) {
        const rect = e.target.getBoundingClientRect();
        const touch = e.touches[0];
        const x = touch.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        e.target.value = percentage;
        updateBowlMask(percentage);
    });
}

// Smooth scrolling for buttons
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function () {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.pointerEvents = 'none';
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.animation = 'ripple 0.6s ease-out';

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation hints
document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        // Swiper handles this with keyboard option
    }
});