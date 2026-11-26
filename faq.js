// FAQ data
const faqs = [
    {
        category: 'booking',
        question: 'How far in advance should I book?',
        answer: 'We recommend booking 6-12 months in advance, especially for weddings and peak season events (May-October). However, we sometimes have availability for last-minute bookings, so don\'t hesitate to reach out!'
    },
    {
        category: 'booking',
        question: 'What is your deposit and payment policy?',
        answer: 'We require a 30% non-refundable deposit to secure your date. The remaining balance is due 2 weeks before your event. We accept credit cards, PayPal, Venmo, and Zelle.'
    },
    {
        category: 'booking',
        question: 'What is your cancellation policy?',
        answer: 'Deposits are non-refundable but can be transferred to a new date within 12 months, subject to availability. If you need to cancel due to unforeseen circumstances, please contact us as soon as possible to discuss options.'
    },
    {
        category: 'services',
        question: 'Do you offer both photography and videography?',
        answer: 'Yes! We offer both photography and videography services individually or as combo packages. Our combo packages offer the best value and ensure seamless coordination between our photo and video teams.'
    },
    {
        category: 'services',
        question: 'How many photographers/videographers will be at my event?',
        answer: 'This depends on your package. Most packages include 1-2 photographers and/or videographers. For larger events or premium packages, we can provide additional team members for comprehensive coverage.'
    },
    {
        category: 'services',
        question: 'Do you travel for destination events?',
        answer: 'Absolutely! We love destination events. Travel fees may apply depending on the location. Contact us with your event details for a custom quote.'
    },
    {
        category: 'services',
        question: 'Can we customize a package?',
        answer: 'Yes! While we offer standard packages, we\'re happy to create custom packages tailored to your specific needs and budget. Just let us know what you\'re looking for!'
    },
    {
        category: 'delivery',
        question: 'How long until we receive our photos/videos?',
        answer: 'Standard turnaround time is 4-6 weeks for photos and 8-10 weeks for videos. Rush delivery options are available for an additional fee (2-week delivery).'
    },
    {
        category: 'delivery',
        question: 'How will we receive our final photos and videos?',
        answer: 'All files are delivered digitally through a private online gallery where you can view, download, and share your photos and videos. You\'ll have full resolution files with print rights.'
    },
    {
        category: 'delivery',
        question: 'How many photos will we receive?',
        answer: 'The number varies by package, but typically you can expect 50-100 photos per hour of coverage. All delivered photos are professionally edited and color corrected.'
    },
    {
        category: 'delivery',
        question: 'Do you provide raw/unedited files?',
        answer: 'We only deliver professionally edited photos and videos that meet our quality standards. Raw files are not included as they don\'t represent our final artistic vision.'
    },
    {
        category: 'technical',
        question: 'What equipment do you use?',
        answer: 'We use professional-grade Canon and Sony cameras, high-quality lenses, professional lighting equipment, and 4K video capabilities. We also carry backup equipment for every shoot.'
    },
    {
        category: 'technical',
        question: 'Do you have backup equipment?',
        answer: 'Yes! We always bring backup cameras, lenses, and storage to every event. We also use dual card slots in all cameras to ensure your photos are doubly protected.'
    },
    {
        category: 'technical',
        question: 'What happens if you get sick or can\'t make it?',
        answer: 'We have a network of trusted professional photographers and videographers. In the unlikely event we can\'t make it, we\'ll arrange a qualified replacement at no extra cost to you.'
    },
    {
        category: 'technical',
        question: 'Do you offer drone photography/videography?',
        answer: 'Yes! Drone services are available as an add-on or included in premium packages. We are FAA Part 107 certified and fully insured for drone operations.'
    },
    {
        category: 'booking',
        question: 'Do you offer engagement sessions?',
        answer: 'Yes! Engagement sessions are a great way to get comfortable in front of the camera before your wedding. They\'re included in some packages or available as an add-on.'
    },
    {
        category: 'services',
        question: 'What is your style of photography/videography?',
        answer: 'Our style is natural, candid, and documentary-style with artistic flair. We focus on capturing authentic emotions and genuine moments while also creating beautifully composed shots.'
    },
    {
        category: 'booking',
        question: 'Are you insured?',
        answer: 'Yes, we carry comprehensive liability insurance and equipment insurance. We can provide certificates of insurance for your venue if required.'
    },
    {
        category: 'technical',
        question: 'Can we request specific shots or poses?',
        answer: 'Absolutely! We encourage you to share any must-have shots, special requests, or Pinterest boards with us. We\'ll review them before your event and make sure we capture everything important to you.'
    }
];

// Render FAQ items
function renderFAQs(filter = 'all') {
    const container = document.getElementById('faqContainer');
    if (!container) return;

    container.innerHTML = '';

    const filteredFAQs = filter === 'all' 
        ? faqs 
        : faqs.filter(faq => faq.category === filter);

    filteredFAQs.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.style.opacity = '0';
        faqItem.style.transform = 'translateY(20px)';

        faqItem.innerHTML = `
            <button class="faq-question">
                <span>${faq.question}</span>
                <span class="faq-icon">▼</span>
            </button>
            <div class="faq-answer">
                <div class="faq-answer-content">
                    ${faq.answer}
                </div>
            </div>
        `;

        container.appendChild(faqItem);

        // Add click handler
        const questionBtn = faqItem.querySelector('.faq-question');
        questionBtn.addEventListener('click', () => {
            faqItem.classList.toggle('active');
        });

        // Animate
        setTimeout(() => {
            faqItem.style.transition = 'all 0.5s ease';
            faqItem.style.opacity = '1';
            faqItem.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFAQs();

    // Category filtering
    const categoryBtns = document.querySelectorAll('.faq-cat-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter FAQs
            const category = btn.getAttribute('data-category');
            renderFAQs(category);
        });
    });
});
