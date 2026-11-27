/* ═══════════════════════════════════════════════════════════════
   FindIt Campus · Site JavaScript
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Prevent double-submit on all forms ──
    document.querySelectorAll('form').forEach(f => {
        f.addEventListener('submit', () => {
            const b = f.querySelector('button[type=submit], button:not([type])');
            if (b) {
                b.disabled = true;
                b.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Processing...';
                setTimeout(() => {
                    b.disabled = false;
                    b.innerHTML = b.dataset.originalText || b.textContent;
                }, 4000);
            }
        });

        // Store original text
        const btn = f.querySelector('button[type=submit], button:not([type])');
        if (btn) btn.dataset.originalText = btn.innerHTML;
    });

    // ── Smooth fade-in for cards on scroll ──
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.listing-card, .feature, .stat-card, .card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s cubic-bezier(.4,0,.2,1), transform 0.5s cubic-bezier(.4,0,.2,1)';
        observer.observe(el);
    });

    // ── Active nav link highlight ──
    const path = window.location.pathname.toLowerCase();
    document.querySelectorAll('.navbar .nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href && path.startsWith(href.toLowerCase()) && href !== '/') {
            link.style.color = '#dbb668';
            link.style.background = 'rgba(255,254,250,0.08)';
        }
    });

    // ── Navbar shrink on scroll ──
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navbar.style.padding = '.55rem 0';
                navbar.style.boxShadow = '0 4px 24px rgba(20,46,36,.22)';
            } else {
                navbar.style.padding = '.85rem 0';
                navbar.style.boxShadow = '0 4px 20px rgba(20,46,36,.18)';
            }
        }, { passive: true });
    }

    // ── Auto-dismiss alerts after 5s ──
    document.querySelectorAll('.alert-success, .alert-danger').forEach(alert => {
        if (!alert.closest('.form-card')) {
            setTimeout(() => {
                alert.style.transition = 'opacity .4s ease, transform .4s ease';
                alert.style.opacity = '0';
                alert.style.transform = 'translateY(-10px)';
                setTimeout(() => alert.remove(), 400);
            }, 5000);
        }
    });

});
