// Blog posts data
const blogPosts = [
    {
        id: 1,
        title: "10 Tips for Perfect Wedding Photos",
        category: "weddings",
        date: "November 15, 2024",
        author: "Sarah Johnson",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
        excerpt: "Planning your wedding photography? Here are our top 10 tips to ensure your special day is captured perfectly, from choosing the right moments to working with your photographer.",
        slug: "perfect-wedding-photos"
    },
    {
        id: 2,
        title: "Lighting Techniques for Stunning Portraits",
        category: "tips",
        date: "November 10, 2024",
        author: "Mike Chen",
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&h=400&fit=crop",
        excerpt: "Master the art of portrait photography with these essential lighting techniques. Learn how to use natural and artificial light to create professional-looking portraits.",
        slug: "lighting-techniques-portraits"
    },
    {
        id: 3,
        title: "Behind the Scenes: Sarah & Michael's Wedding",
        category: "behind-scenes",
        date: "November 5, 2024",
        author: "Emma Rodriguez",
        image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&h=400&fit=crop",
        excerpt: "Take a peek behind the scenes of one of our most beautiful weddings this year. See how we captured every magical moment of Sarah and Michael's special day.",
        slug: "sarah-michael-wedding-bts"
    },
    {
        id: 4,
        title: "Best Cameras for Wedding Photography in 2024",
        category: "equipment",
        date: "October 28, 2024",
        author: "David Kim",
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop",
        excerpt: "Discover the top camera choices for wedding photographers in 2024. We review the latest models and share our professional recommendations.",
        slug: "best-cameras-wedding-2024"
    },
    {
        id: 5,
        title: "How to Choose the Perfect Wedding Photographer",
        category: "weddings",
        date: "October 20, 2024",
        author: "Sarah Johnson",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=400&fit=crop",
        excerpt: "Choosing the right photographer for your wedding is crucial. Here's our comprehensive guide to help you find the perfect match for your special day.",
        slug: "choose-wedding-photographer"
    },
    {
        id: 6,
        title: "Drone Photography: Capturing Unique Perspectives",
        category: "tips",
        date: "October 15, 2024",
        author: "Mike Chen",
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop",
        excerpt: "Aerial photography adds a stunning dimension to any event. Learn how drone photography can elevate your photos and videos with breathtaking perspectives.",
        slug: "drone-photography-tips"
    },
    {
        id: 7,
        title: "Real Wedding: A Rustic Barn Celebration",
        category: "client-stories",
        date: "October 8, 2024",
        author: "Emma Rodriguez",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop",
        excerpt: "Step into the charming world of Lisa and Tom's rustic barn wedding. See how we captured the warmth and joy of their countryside celebration.",
        slug: "rustic-barn-wedding"
    },
    {
        id: 8,
        title: "Posing Guide for Couples",
        category: "tips",
        date: "September 30, 2024",
        author: "Sarah Johnson",
        image: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&h=400&fit=crop",
        excerpt: "Feel awkward in front of the camera? Our ultimate posing guide will help couples look natural and romantic in every shot.",
        slug: "posing-guide-couples"
    }
];

// Render blog posts
function renderBlogPosts(filter = 'all') {
    const blogGrid = document.getElementById('blogGrid');
    if (!blogGrid) return;

    blogGrid.innerHTML = '';

    const filteredPosts = filter === 'all' 
        ? blogPosts 
        : blogPosts.filter(post => post.category === filter);

    filteredPosts.forEach((post, index) => {
        const article = document.createElement('article');
        article.className = 'blog-post-card';
        article.style.opacity = '0';
        article.style.transform = 'translateY(20px)';

        article.innerHTML = `
            <div class="blog-post-image" style="background-image: url('${post.image}')"></div>
            <div class="blog-post-content">
                <span class="blog-post-category">${getCategoryName(post.category)}</span>
                <h2><a href="blog-post.html?slug=${post.slug}">${post.title}</a></h2>
                <div class="blog-post-meta">
                    <span>📅 ${post.date}</span>
                    <span>✍️ ${post.author}</span>
                </div>
                <p class="blog-post-excerpt">${post.excerpt}</p>
                <a href="blog-post.html?slug=${post.slug}" class="read-more">Read More →</a>
            </div>
        `;

        blogGrid.appendChild(article);

        // Animate
        setTimeout(() => {
            article.style.transition = 'all 0.6s ease';
            article.style.opacity = '1';
            article.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function getCategoryName(category) {
    const names = {
        'tips': 'Photography Tips',
        'weddings': 'Weddings',
        'behind-scenes': 'Behind the Scenes',
        'equipment': 'Equipment',
        'client-stories': 'Client Stories'
    };
    return names[category] || category;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderBlogPosts();

    // Category filtering
    const categoryLinks = document.querySelectorAll('.category-list a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            categoryLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Filter posts
            const category = link.getAttribute('data-category');
            renderBlogPosts(category);
        });
    });
});
