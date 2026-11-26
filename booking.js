// Booking form handling
document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    const serviceSelect = document.getElementById('serviceType');

    // Check URL parameters for pre-selected package
    const urlParams = new URLSearchParams(window.location.search);
    const packageParam = urlParams.get('package');
    
    if (packageParam) {
        // Map package names to service types
        const packageMap = {
            'photo-basic': 'wedding-photo',
            'photo-professional': 'wedding-photo',
            'photo-elite': 'wedding-photo',
            'video-highlight': 'wedding-video',
            'video-complete': 'wedding-video',
            'video-cinematic': 'wedding-video',
            'combo-essential': 'wedding-combo',
            'combo-premium': 'wedding-combo',
            'combo-ultimate': 'wedding-combo'
        };

        if (packageMap[packageParam]) {
            serviceSelect.value = packageMap[packageParam];
        }
    }

    // Set minimum date to today
    const eventDateInput = document.getElementById('eventDate');
    const today = new Date().toISOString().split('T')[0];
    eventDateInput.setAttribute('min', today);

    // Form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            serviceType: document.getElementById('serviceType').value,
            eventDate: document.getElementById('eventDate').value,
            location: document.getElementById('location').value,
            budget: document.getElementById('budget').value,
            message: document.getElementById('message').value,
            hearAbout: document.getElementById('hearAbout').value,
            newsletter: document.getElementById('newsletter').checked
        };

        console.log('Booking submitted:', formData);

        // Show success message
        showSuccessMessage();

        // Reset form
        bookingForm.reset();
    });

    // Real-time validation feedback
    const inputs = bookingForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
    });
});

function validateInput(input) {
    if (input.hasAttribute('required') && !input.value.trim()) {
        input.style.borderColor = '#e74c3c';
    } else {
        input.style.borderColor = '#27ae60';
    }
}

function showSuccessMessage() {
    // Create success overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    const messageBox = document.createElement('div');
    messageBox.style.cssText = `
        background: white;
        padding: 3rem;
        border-radius: 15px;
        text-align: center;
        max-width: 500px;
        margin: 1rem;
    `;

    messageBox.innerHTML = `
        <div style="font-size: 4rem; margin-bottom: 1rem;">✓</div>
        <h2 style="color: #27ae60; margin-bottom: 1rem;">Booking Request Received!</h2>
        <p style="color: #555; margin-bottom: 2rem; line-height: 1.6;">
            Thank you for your interest! We've received your booking request and will get back to you within 24 hours.
        </p>
        <button class="btn btn-primary" onclick="this.closest('div[style*=fixed]').remove()">Close</button>
    `;

    overlay.appendChild(messageBox);
    document.body.appendChild(overlay);

    // Auto-close after 5 seconds
    setTimeout(() => {
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.5s ease';
        setTimeout(() => overlay.remove(), 500);
    }, 5000);
}

// Add entrance animations
document.querySelectorAll('.info-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateX(20px)';
    setTimeout(() => {
        card.style.transition = 'all 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateX(0)';
    }, index * 150);
});
