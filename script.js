/* ==========================================
   SportPulse - JavaScript
   ========================================== */

// ===== STANDINGS DATA =====
const standingsData = [
    { pos: 1, club: "Flamengo",    emoji: "🔴", pts: 28, w: 8, d: 4, l: 1, gd: 18 },
    { pos: 2, club: "Palmeiras",   emoji: "🟢", pts: 27, w: 8, d: 3, l: 2, gd: 14 },
    { pos: 3, club: "Botafogo",    emoji: "⚫", pts: 25, w: 7, d: 4, l: 2, gd: 11 },
    { pos: 4, club: "Atlético-MG", emoji: "⬛", pts: 23, w: 7, d: 2, l: 4, gd: 9  },
    { pos: 5, club: "Grêmio",      emoji: "🔵", pts: 21, w: 6, d: 3, l: 4, gd: 7  },
    { pos: 6, club: "São Paulo",   emoji: "🔴", pts: 20, w: 6, d: 2, l: 5, gd: 5  },
    { pos: 7, club: "Fluminense",  emoji: "🟤", pts: 19, w: 5, d: 4, l: 4, gd: 3  },
    { pos: 8, club: "Internacional", emoji: "🔴", pts: 18, w: 5, d: 3, l: 5, gd: 2  },
];

// ===== POPULATE STANDINGS TABLE =====
function populateStandings() {
    const tbody = document.getElementById('standings-body');
    if (!tbody) return;

    tbody.innerHTML = standingsData.map(team => {
        let posClass = 'pos--normal';
        if (team.pos <= 4) posClass = 'pos--libertadores';
        else if (team.pos <= 6) posClass = 'pos--sulamericana';

        const gdDisplay = team.gd > 0 ? `+${team.gd}` : team.gd;

        return `
            <tr>
                <td class="col-pos">
                    <span class="pos-indicator ${posClass}">${team.pos}</span>
                </td>
                <td class="col-club">
                    <div class="club-name">
                        <span class="club-emoji">${team.emoji}</span>
                        ${team.club}
                    </div>
                </td>
                <td class="col-pts">${team.pts}</td>
                <td>${team.w}</td>
                <td>${team.d}</td>
                <td>${team.l}</td>
                <td>${gdDisplay}</td>
            </tr>
        `;
    }).join('');
}

// ===== LOGIN DROPDOWN =====
function initLogin() {
    const toggleBtn = document.getElementById('login-toggle-btn');
    const dropdown = document.getElementById('login-dropdown');
    const closeBtn = document.getElementById('login-close-btn');
    const loginForm = document.getElementById('login-form');
    const forgotLink = document.getElementById('forgot-password-link');
    const forgotPanel = document.getElementById('forgot-panel');
    const forgotForm = document.getElementById('forgot-form');
    const backToLogin = document.getElementById('back-to-login');

    // Toggle dropdown
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('login-dropdown--open');
    });

    // Close dropdown
    closeBtn.addEventListener('click', () => {
        dropdown.classList.remove('login-dropdown--open');
        resetLoginForms();
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && !toggleBtn.contains(e.target)) {
            dropdown.classList.remove('login-dropdown--open');
            resetLoginForms();
        }
    });

    // Login form submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('login-user').value.trim();
        const pass = document.getElementById('login-pass').value.trim();

        if (user && pass) {
            showToast('✅ Login realizado com sucesso!', 'success');
            dropdown.classList.remove('login-dropdown--open');
            loginForm.reset();
        }
    });

    // Forgot password toggle
    forgotLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        document.querySelector('.login-dropdown__header h3').textContent = 'Recuperar senha';
        forgotPanel.style.display = 'block';
    });

    // Back to login
    backToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        resetLoginForms();
    });

    // Forgot form submit
    forgotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('forgot-email').value.trim();
        if (email) {
            showToast('📧 E-mail de recuperação enviado!', 'info');
            dropdown.classList.remove('login-dropdown--open');
            resetLoginForms();
            forgotForm.reset();
        }
    });

    function resetLoginForms() {
        loginForm.style.display = 'block';
        forgotPanel.style.display = 'none';
        document.querySelector('.login-dropdown__header h3').textContent = 'Acesse sua conta';
    }
}

// ===== NAVIGATION & FILTERING =====
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav__link, #logo');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Handle active states
            if (link.classList.contains('nav__link')) {
                document.querySelectorAll('.nav__link').forEach(l => l.classList.remove('nav__link--active'));
                link.classList.add('nav__link--active');
            } else {
                document.querySelectorAll('.nav__link').forEach(l => l.classList.remove('nav__link--active'));
            }

            const category = link.dataset.category;
            filterCategory(category);

            if (category !== 'all') {
                const displayCat = category === 'nba' ? 'NBA' : capitalize(category);
                showToast(`📰 Filtrando por "${displayCat}"`, 'info');
            } else {
                showToast(`📰 Exibindo todas as seções`, 'info');
            }
        });
    });
}

function filterCategory(category) {
    const targets = document.querySelectorAll('.targetable');
    
    targets.forEach(target => {
        if (category === 'all' || target.dataset.category === category) {
            target.classList.remove('hidden-item');
            
            // Retrigger reveal animation if applicable
            if (target.classList.contains('reveal')) {
                target.classList.remove('active');
                setTimeout(() => target.classList.add('active'), 50);
            }
        } else {
            target.classList.add('hidden-item');
        }
    });

    // Special logic for standings table (only for futebol)
    const standings = document.getElementById('standings');
    if (standings) {
        if (category === 'futebol' || category === 'all') {
            standings.classList.remove('hidden-item');
        } else {
            standings.classList.add('hidden-item');
        }
    }
}

// ===== HEADER SCROLL EFFECT =====
function initHeaderScroll() {
    const header = document.getElementById('header');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 20) {
                    header.classList.add('header--scrolled');
                } else {
                    header.classList.remove('header--scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ===== NEWS CARD CLICK =====
function initNewsCards() {
    const cards = document.querySelectorAll('.news-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('.news-card__title').textContent;
            showToast(`📖 Abrindo: "${title.substring(0, 40)}..."`, 'info');
        });
    });
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = message;
    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('toast--visible');
    });

    // Auto-remove
    setTimeout(() => {
        toast.classList.remove('toast--visible');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ===== UTILITY =====
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ===== ANIMATE STATS =====
function animateStats() {
    const statElements = document.querySelectorAll('.stat-item__number');
    if (!statElements.length) return;

    let animated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statElements.forEach(el => {
                    const target = parseInt(el.getAttribute('data-target'), 10);
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;

                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            el.textContent = Math.ceil(current).toLocaleString('pt-BR');
                            requestAnimationFrame(updateCounter);
                        } else {
                            if (target >= 10000) {
                                el.textContent = (target / 1000).toFixed(1) + 'k';
                            } else {
                                el.textContent = target.toLocaleString('pt-BR');
                            }
                        }
                    };
                    updateCounter();
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('stats-bar');
    if (statsSection) observer.observe(statsSection);
}

// ===== TICKER DUPLICATION =====
function initTicker() {
    const track = document.querySelector('.ticker__track');
    const content = document.getElementById('ticker-content');
    if (track && content) {
        const clone = content.cloneNode(true);
        clone.id = 'ticker-content-clone';
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    }
}

// ===== MARQUEE DUPLICATION (Vídeos Ao Vivo) =====
function initMarquees() {
    const tracks = document.querySelectorAll('.video-marquee__track');
    tracks.forEach(track => {
        const span = track.querySelector('span');
        if (span) {
            const clone = span.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
        }
    });
}

// ===== REVEAL ON SCROLL =====
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    populateStandings();
    initLogin();
    initNavigation();
    initHeaderScroll();
    initNewsCards();
    initTicker();
    initMarquees();
    initReveal();
    animateStats();
});
