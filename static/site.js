/* ===== base.html: inline script 1 ===== */
(function() {
  if (!document.documentElement.classList.contains('page-base')) return;

        document.addEventListener("DOMContentLoaded", function() {
            // ===== منو =====
            const menuButton = document.getElementById("menu-toggle");
            const navList = document.getElementById("nav-list");
            menuButton.addEventListener("click", function() {
                const open = navList.classList.toggle("is-open");
                menuButton.setAttribute("aria-expanded", String(open));
            });
            document.querySelectorAll(".nav-link").forEach(function(link) {
                link.addEventListener("click", function() {
                    navList.classList.remove("is-open");
                    menuButton.setAttribute("aria-expanded", "false");
                });
            });

            // ===== ریویل =====
            const revealObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: .12 });
            document.querySelectorAll(".reveal").forEach(function(element) {
                revealObserver.observe(element);
            });

            // ===== هایلایت ناو =====
            const navLinks = document.querySelectorAll(".nav-link");
            const sections = document.querySelectorAll("main section[id]");
            const navObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        navLinks.forEach(function(link) {
                            link.classList.toggle("is-active", link.dataset.section === entry.target.id);
                        });
                    }
                });
            }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
            sections.forEach(function(section) {
                navObserver.observe(section);
            });

            // ===== آمار =====
            const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
            function toPersianDigits(value) {
                return String(value).replace(/\d/g, function(d) {
                    return persianDigits[d];
                });
            }
            const statsPanel = document.querySelector(".stats-panel");
            let started = false;
            const statsObserver = new IntersectionObserver(function(entries) {
                if (!entries[0].isIntersecting || started) return;
                started = true;
                document.querySelectorAll(".stat-value").forEach(function(el) {
                    const target = Number(el.dataset.count),
                        start = performance.now(),
                        duration = 1100;
                    function count(now) {
                        const progress = Math.min((now - start) / duration, 1);
                        const number = Math.floor(target * (1 - Math.pow(1 - progress, 3)));
                        const label = el.closest('.stat').querySelector('.stat-label').textContent.trim();
                        const suffix = (label === 'رضایت مشتریان') ? '%' : '+';
                        el.textContent = toPersianDigits(number) + suffix;
                        if (progress < 1) requestAnimationFrame(count);
                    }
                    requestAnimationFrame(count);
                });
                statsObserver.disconnect();
            }, { threshold: .4 });
            statsObserver.observe(statsPanel);

            // ===== FAQ =====
            document.querySelectorAll(".faq-question").forEach(function(button) {
                button.addEventListener("click", function() {
                    const item = button.closest(".faq-item"),
                        next = !item.classList.contains("is-open");
                    document.querySelectorAll(".faq-item").forEach(function(faq) {
                        faq.classList.remove("is-open");
                        faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");
                    });
                    if (next) {
                        item.classList.add("is-open");
                        button.setAttribute("aria-expanded", "true");
                    }
                });
            });

            // ===== فرم =====
            const form = document.getElementById("contact-form");
            const status = document.getElementById("form-status");
            form.addEventListener("submit", function(event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    status.textContent = "لطفاً همه فیلدهای ضروری را به‌درستی تکمیل کنید.";
                    form.reportValidity();
                    return;
                }
            });

            // ===== اسکرول به بالا =====
            const scrollTop = document.getElementById("scroll-top");
            window.addEventListener("scroll", function() {
                scrollTop.classList.toggle("is-visible", window.scrollY > 500);
            }, { passive: true });
            scrollTop.addEventListener("click", function() {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });

            // ===== تایپینگ هرو =====
            const paragraph = document.getElementById('paragraphh');
            let originalText = paragraph.textContent.replace(/\s+/g, ' ').trim();
            paragraph.textContent = '';
            let charIndex = 0;
            const typingSpeed = 50;
            function typeWriter() {
                if (charIndex < originalText.length) {
                    paragraph.textContent += originalText.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeWriter, typingSpeed);
                }
            }
            typeWriter();

            // ===== اسکرول افقی قالب‌ها =====
            const templateGrid = document.querySelector('.template-grid');
            if (templateGrid) {
                let isDown = false;
                let startX = 0, scrollLeftPos = 0;
                let velocity = 0, rafId = null;
                let lastMoveX = 0, lastMoveTime = 0;

                templateGrid.addEventListener('mousedown', (e) => {
                    isDown = true;
                    templateGrid.style.cursor = 'grabbing';
                    templateGrid.style.userSelect = 'none';
                    templateGrid.style.scrollSnapType = 'none';
                    startX = e.pageX - templateGrid.offsetLeft;
                    scrollLeftPos = templateGrid.scrollLeft;
                    velocity = 0;
                    lastMoveX = e.pageX;
                    lastMoveTime = Date.now();
                    cancelAnimationFrame(rafId);
                });

                templateGrid.addEventListener('mousemove', (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const now = Date.now();
                    const currentX = e.pageX;
                    const walk = (currentX - templateGrid.offsetLeft) - startX;
                    templateGrid.scrollLeft = scrollLeftPos - walk;
                    const deltaTime = now - lastMoveTime;
                    if (deltaTime > 0) {
                        velocity = ((currentX - lastMoveX) / deltaTime) * 12;
                    }
                    lastMoveX = currentX;
                    lastMoveTime = now;
                });

                templateGrid.addEventListener('mouseup', () => {
                    if (isDown) {
                        isDown = false;
                        templateGrid.style.cursor = 'grab';
                        templateGrid.style.userSelect = '';
                        rafId = requestAnimationFrame(startInertia);
                    }
                });
                templateGrid.addEventListener('mouseleave', () => {
                    if (isDown) {
                        isDown = false;
                        templateGrid.style.cursor = 'grab';
                        templateGrid.style.userSelect = '';
                        velocity = 0;
                        cancelAnimationFrame(rafId);
                        templateGrid.style.scrollSnapType = 'x mandatory';
                    }
                });

                templateGrid.addEventListener('touchstart', (e) => {
                    const touch = e.touches[0];
                    isDown = true;
                    templateGrid.style.scrollSnapType = 'none';
                    startX = touch.pageX - templateGrid.offsetLeft;
                    scrollLeftPos = templateGrid.scrollLeft;
                    velocity = 0;
                    lastMoveX = touch.pageX;
                    lastMoveTime = Date.now();
                    cancelAnimationFrame(rafId);
                }, { passive: true });

                templateGrid.addEventListener('touchmove', (e) => {
                    if (!isDown) return;
                    const touch = e.touches[0];
                    const now = Date.now();
                    const currentX = touch.pageX;
                    const walk = (currentX - templateGrid.offsetLeft) - startX;
                    templateGrid.scrollLeft = scrollLeftPos - walk;
                    const deltaTime = now - lastMoveTime;
                    if (deltaTime > 0) {
                        velocity = ((currentX - lastMoveX) / deltaTime) * 12;
                    }
                    lastMoveX = currentX;
                    lastMoveTime = now;
                    e.preventDefault();
                }, { passive: false });

                templateGrid.addEventListener('touchend', () => {
                    if (isDown) {
                        isDown = false;
                        rafId = requestAnimationFrame(startInertia);
                    }
                });

                function startInertia() {
                    if (Math.abs(velocity) < 0.3) {
                        cancelAnimationFrame(rafId);
                        templateGrid.style.scrollSnapType = 'x mandatory';
                        return;
                    }
                    velocity *= 0.94;
                    templateGrid.scrollLeft -= velocity;
                    rafId = requestAnimationFrame(startInertia);
                }
                templateGrid.style.cursor = 'grab';
            }

            // ===== اسلایدر تیم (فقط در تبلت/موبایل) =====
            const teamGrid = document.getElementById('teamGrid');
            const teamCards = teamGrid.querySelectorAll('.team-card');
            let teamSliderTimer = null;
            let currentTeamIndex = 0;

            function showTeamCard(index) {
                teamCards.forEach((card, i) => {
                    card.classList.toggle('active', i === index);
                });
            }

            function startTeamSlider() {
                stopTeamSlider();
                if (teamCards.length <= 1 || window.innerWidth > 900) return;
                currentTeamIndex = 0;
                showTeamCard(currentTeamIndex);
                teamSliderTimer = setInterval(() => {
                    currentTeamIndex = (currentTeamIndex + 1) % teamCards.length;
                    showTeamCard(currentTeamIndex);
                }, 3000);
            }

            function stopTeamSlider() {
                if (teamSliderTimer) {
                    clearInterval(teamSliderTimer);
                    teamSliderTimer = null;
                }
            }

            function checkTeamSlider() {
                if (window.innerWidth <= 900) {
                    startTeamSlider();
                } else {
                    stopTeamSlider();
                    teamCards.forEach(card => card.classList.remove('active'));
                }
            }
            checkTeamSlider();
            window.addEventListener('resize', checkTeamSlider);

            // ===== دارک‌مود =====
            const themeToggle = document.getElementById('theme-toggle');
            const htmlElement = document.documentElement;
            const moonIcon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #f1c40f;"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>`;
            const sunIcon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #f39c12;"><circle cx="12" cy="12" r="4" /><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" /></svg>`;

            function toggleTheme() {
                const currentTheme = htmlElement.getAttribute('data-theme');
                if (currentTheme === 'dark') {
                    htmlElement.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                    themeToggle.innerHTML = sunIcon;
                } else {
                    htmlElement.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                    themeToggle.innerHTML = moonIcon;
                }
            }

            function loadTheme() {
                const saved = localStorage.getItem('theme');
                if (saved === 'light') {
                    htmlElement.removeAttribute('data-theme');
                    themeToggle.innerHTML = sunIcon;
                } else {
                    // پیش‌فرض: دارک
                    htmlElement.setAttribute('data-theme', 'dark');
                    themeToggle.innerHTML = moonIcon;
                }
            }

            themeToggle.addEventListener('click', toggleTheme);
            loadTheme();

            // ===== فانوس =====
            const glow = document.getElementById('cursor-glow');
            if (glow) {
                document.addEventListener('mousemove', (e) => {
                    glow.style.left = e.clientX + 'px';
                    glow.style.top = e.clientY + 'px';
                });
            }
        });


// ===== اسلایدر نمونه کار (فقط موبایل) =====
const portfolioGrid = document.querySelector('#templates .card-grid');
const portfolioCards = portfolioGrid ? portfolioGrid.querySelectorAll('.showcase-card') : [];
let portfolioTimer = null;
let currentPortfolioIndex = 0;

function showPortfolioCard(index) {
portfolioCards.forEach((card, i) => {
card.classList.toggle('active', i === index);
});
}

function startPortfolioSlider() {
stopPortfolioSlider();
if (portfolioCards.length <= 1 || window.innerWidth > 900) return;
currentPortfolioIndex = 0;
showPortfolioCard(currentPortfolioIndex);
portfolioTimer = setInterval(() => {
currentPortfolioIndex = (currentPortfolioIndex + 1) % portfolioCards.length;
showPortfolioCard(currentPortfolioIndex);
}, 4000);
}

function stopPortfolioSlider() {
if (portfolioTimer) {
clearInterval(portfolioTimer);
portfolioTimer = null;
}
}

function checkPortfolioSlider() {
if (window.innerWidth <= 900) {
startPortfolioSlider();
} else {
stopPortfolioSlider();
portfolioCards.forEach(card => card.classList.remove('active'));
// در دسکتاپ اولین کارت را دوباره active کن تا اگر بعداً به موبایل برگشت، مشکلی نباشد
if (portfolioCards.length) portfolioCards[0].classList.add('active');
}
}
checkPortfolioSlider();
window.addEventListener('resize', checkPortfolioSlider);
    
})();

/* ===== about.html: inline script 1 ===== */
(function() {
  if (!document.documentElement.classList.contains('page-about')) return;

        (function() {
            const themeToggle = document.getElementById('theme-toggle');
            const htmlElement = document.documentElement;

            // آیکون‌های دکمه
            const moonIcon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #f1c40f;"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>`;
const sunIcon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #f39c12;"><circle cx="12" cy="12" r="4" /><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" /></svg>`;

            function toggleTheme() {
                const current = htmlElement.getAttribute('data-theme');
                if (current === 'dark') {
                    htmlElement.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                    themeToggle.innerHTML = sunIcon;
                } else {
                    htmlElement.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                    themeToggle.innerHTML = moonIcon;
                }
            }

            function loadTheme() {
                const saved = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                let theme = 'dark'; // پیش‌فرض دارک
                if (saved) theme = saved;
                else if (prefersDark) theme = 'dark';

                if (theme === 'dark') {
                    htmlElement.setAttribute('data-theme', 'dark');
                    themeToggle.innerHTML = moonIcon;
                } else {
                    htmlElement.removeAttribute('data-theme');
                    themeToggle.innerHTML = sunIcon;
                }
            }

            if (themeToggle) {
                themeToggle.addEventListener('click', toggleTheme);
                loadTheme();
            }
        })();

                // ===== فانوس: ردیابی ماوس =====
        const glow = document.getElementById('cursor-glow');
        if (glow) {
            document.addEventListener('mousemove', (e) => {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
            });
}
    
})();

/* ===== login.html: inline script 1 ===== */
(function() {
  if (!document.documentElement.classList.contains('page-login')) return;

        (function () {
            var root = document.documentElement;
            var btn = document.getElementById('themeToggle');
            var saved = localStorage.getItem('theme');
            if (saved !== 'light') root.setAttribute('data-theme', 'dark');

            btn.addEventListener('click', function () {
                if (root.getAttribute('data-theme') === 'dark') {
                    root.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                } else {
                    root.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                }
            });
        })();
    
})();

/* ===== register.html: inline script 1 ===== */
(function() {
  if (!document.documentElement.classList.contains('page-register')) return;

        (function () {
            var root = document.documentElement;
            var btn = document.getElementById('themeToggle');
            var saved = localStorage.getItem('theme');
            if (saved !== 'light') root.setAttribute('data-theme', 'dark');

            btn.addEventListener('click', function () {
                if (root.getAttribute('data-theme') === 'dark') {
                    root.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                } else {
                    root.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                }
            });
        })();
    
})();