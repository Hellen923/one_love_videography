// Terms and Privacy navigation
document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.terms-nav-btn');
    const panels = document.querySelectorAll('.terms-panel');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');

            // Hide all panels
            panels.forEach(panel => panel.classList.remove('active'));

            // Show selected panel
            const sectionId = button.getAttribute('data-section');
            const targetPanel = document.getElementById(sectionId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // Check for hash in URL
    const hash = window.location.hash.substring(1);
    if (hash === 'privacy') {
        const privacyBtn = document.querySelector('[data-section="privacy"]');
        if (privacyBtn) {
            privacyBtn.click();
        }
    }
});
