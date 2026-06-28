/**
 * Desert Survival Workshop Interaction Script
 * Handles scroll-triggered fade animations and staggered expert answers reveal.
 */

document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. General Fade-Up Animations on Scroll
    // ==========================================
    const fadeElements = document.querySelectorAll('.fade-up-on-scroll');
    
    const fadeObserverOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Play animation once
            }
        });
    }, fadeObserverOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));

    // ==========================================
    // 2. Expert Answers Sequential Click Reveal
    // ==========================================
    const revealNextBtn = document.getElementById('reveal-next-btn');
    let currentRevealRank = 1;

    if (revealNextBtn) {
        revealNextBtn.addEventListener('click', () => {
            if (currentRevealRank <= 15) {
                // Find the badge matching the current rank value
                const badge = document.querySelector(`.expert-badge[data-rank="${currentRevealRank}"]`);
                if (badge) {
                    const rankValue = badge.getAttribute('data-rank');
                    badge.textContent = rankValue;
                    badge.classList.add('revealed');
                    
                    // Highlight the revealed row and gently scroll it into view if needed
                    const row = badge.closest('.table-row');
                    if (row) {
                        row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        row.style.transition = 'background-color 0.3s ease';
                        row.style.backgroundColor = 'rgba(220, 174, 108, 0.2)';
                        setTimeout(() => {
                            row.style.backgroundColor = '';
                        }, 1000);
                    }
                }
                
                currentRevealRank++;
                
                // Update button text or disable it when all are revealed
                if (currentRevealRank <= 15) {
                    revealNextBtn.textContent = `Reveal Next (${currentRevealRank})`;
                } else {
                    revealNextBtn.textContent = 'All Revealed';
                    revealNextBtn.disabled = true;
                }
            }
        });
    }
});
