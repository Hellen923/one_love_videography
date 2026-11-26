// Testimonials data
const testimonials = [
    {
        name: "Sarah & Michael",
        service: "Wedding Photography & Video",
        rating: 5,
        text: "One Love captured our wedding day perfectly! The photos are absolutely stunning and the video brings tears to our eyes every time we watch it. They made us feel so comfortable and natural throughout the day.",
        avatar: "SM"
    },
    {
        name: "Jennifer Martinez",
        service: "Family Portrait",
        rating: 5,
        text: "Amazing experience from start to finish! The photographer was patient with our kids and managed to capture beautiful candid moments. We received our photos quickly and the quality exceeded our expectations.",
        avatar: "JM"
    },
    {
        name: "Tech Innovations Corp",
        service: "Corporate Event",
        rating: 5,
        text: "Professional, punctual, and incredibly talented. One Love documented our annual conference beautifully. The highlight video they created was perfect for our marketing materials.",
        avatar: "TI"
    },
    {
        name: "David Johnson",
        service: "Music Video",
        rating: 5,
        text: "The team brought my artistic vision to life! Their creativity and technical skills are top-notch. The music video exceeded all my expectations and has gotten amazing feedback from fans.",
        avatar: "DJ"
    },
    {
        name: "Emily Chen",
        service: "Portrait Photography",
        rating: 5,
        text: "I needed professional headshots for my business and One Love delivered perfectly. They helped me feel confident in front of the camera and the final images are exactly what I needed.",
        avatar: "EC"
    },
    {
        name: "Marcus & Lisa Thompson",
        service: "Engagement Session",
        rating: 5,
        text: "Our engagement photos are absolutely beautiful! The locations they suggested were perfect and they captured our love story so authentically. Can't wait for them to shoot our wedding!",
        avatar: "MT"
    },
    {
        name: "Restaurant Bella Vista",
        service: "Commercial Photography",
        rating: 5,
        text: "The food photography for our menu and website is outstanding. They made our dishes look irresistible! Our online orders have increased significantly since updating with their photos.",
        avatar: "RB"
    },
    {
        name: "Amanda Rodriguez",
        service: "Maternity Photography",
        rating: 5,
        text: "Such a special experience! The photographer made me feel beautiful during a time when I didn't always feel that way. The photos are treasured memories of this precious time.",
        avatar: "AR"
    },
    {
        name: "James Wilson",
        service: "Real Estate Photography",
        rating: 5,
        text: "As a realtor, quality photos are crucial. One Love's real estate photography has helped my listings stand out and sell faster. Their drone shots are particularly impressive!",
        avatar: "JW"
    },
    {
        name: "Sophia & Carlos",
        service: "Wedding Video",
        rating: 5,
        text: "The wedding video is like a movie! They captured every important moment and the editing is cinematic. All our guests have been asking who our videographer was. Highly recommend!",
        avatar: "SC"
    },
    {
        name: "Green Earth Foundation",
        service: "Nonprofit Documentary",
        rating: 5,
        text: "One Love helped us tell our organization's story through powerful videography. Their documentary work has been instrumental in our fundraising efforts. True professionals with heart.",
        avatar: "GE"
    },
    {
        name: "Patricia Adams",
        service: "Senior Portraits",
        rating: 5,
        text: "My daughter's senior portraits are beautiful! They captured her personality perfectly and made the whole session fun. We'll treasure these photos forever.",
        avatar: "PA"
    }
];

// Render testimonials
function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;

    testimonials.forEach((testimonial, index) => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        const stars = '⭐'.repeat(testimonial.rating);
        
        card.innerHTML = `
            <div class="testimonial-header">
                <div class="client-avatar">${testimonial.avatar}</div>
                <div class="client-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.service}</p>
                </div>
            </div>
            <div class="testimonial-rating">${stars}</div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <span class="service-type">${testimonial.service}</span>
        `;
        
        grid.appendChild(card);
        
        // Animate card appearance
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTestimonials();
    
    // Video placeholder click handlers
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');
    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', () => {
            alert('Video testimonial would play here. In production, this would embed actual video content.');
        });
    });
});
