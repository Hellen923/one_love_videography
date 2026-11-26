// Pricing page functionality
document.addEventListener('DOMContentLoaded', () => {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const pricingGrids = {
        photography: document.getElementById('photography'),
        videography: document.getElementById('videography'),
        combo: document.getElementById('combo')
    };

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get selected category
            const category = button.getAttribute('data-category');
            
            // Hide all grids
            Object.values(pricingGrids).forEach(grid => {
                if (grid) grid.classList.add('hidden');
            });
            
            // Show selected grid
            if (pricingGrids[category]) {
                pricingGrids[category].classList.remove('hidden');
                
                // Animate cards
                const cards = pricingGrids[category].querySelectorAll('.pricing-card');
                cards.forEach((card, index) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.5s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    });

    // Animate pricing cards on page load
    const initialCards = document.querySelectorAll('#photography .pricing-card');
    initialCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });

    // Animate add-ons on scroll
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const addons = entry.target.querySelectorAll('.addon-card');
                addons.forEach((addon, index) => {
                    setTimeout(() => {
                        addon.style.animation = 'fadeInUp 0.6s ease forwards';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    const addonsSection = document.querySelector('.addons-section');
    if (addonsSection) {
        observer.observe(addonsSection);
    }
});

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
