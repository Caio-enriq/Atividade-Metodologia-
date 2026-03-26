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

// ===== NAVIGATION =====
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active from all
            navLinks.forEach(l => l.classList.remove('nav__link--active'));
            // Add to clicked
            link.classList.add('nav__link--active');

            const category = link.dataset.category;
            showToast(`📰 Seção "${capitalize(category)}" selecionada`, 'info');
        });
    });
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

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    populateStandings();
    initLogin();
    initNavigation();
    initHeaderScroll();
    initNewsCards();
});
