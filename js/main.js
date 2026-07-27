/* ==========================================================================
   Main Application Script - Fastwork Service & Portfolio Platform
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Current State
    let currentLang = localStorage.getItem('site_lang') || 'th';
    let soundEnabled = localStorage.getItem('site_sound') !== 'false';
    let currentTheme = localStorage.getItem('site_theme') || 'light';

    // Apply Initial Theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();

    // Web Audio API Synthesizer for UI sound effects
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    function playClickSound() {
        if (!soundEnabled || !audioCtx) return;
        try {
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.08);
        } catch (e) {
            console.warn('Audio play error:', e);
        }
    }

    // Sound Button Setup
    const soundBtn = document.getElementById('soundBtn');
    const soundIcon = document.getElementById('soundIcon');

    function updateSoundUI() {
        if (!soundIcon) return;
        if (soundEnabled) {
            soundIcon.className = 'fa-solid fa-volume-high';
            soundBtn.style.opacity = '1';
        } else {
            soundIcon.className = 'fa-solid fa-volume-xmark';
            soundBtn.style.opacity = '0.5';
        }
    }
    updateSoundUI();

    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            localStorage.setItem('site_sound', soundEnabled);
            updateSoundUI();
            if (soundEnabled) playClickSound();
            showToast(soundEnabled ? 'เปิดเสียงเอฟเฟกต์แล้ว' : 'ปิดเสียงเอฟเฟกต์แล้ว', 'info');
        });
    }

    // Global Click Listener for Sounds
    document.querySelectorAll('button, a, .tab-btn, .calc-box, .calc-box-check').forEach(el => {
        el.addEventListener('click', () => playClickSound());
    });

    /* ==========================================================================
       Language Switcher (i18n)
       ========================================================================== */
    const langBtn = document.getElementById('langBtn');
    const langLabel = document.getElementById('langLabel');

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('site_lang', lang);
        document.documentElement.lang = lang;
        if (langLabel) langLabel.textContent = lang.toUpperCase();

        const dict = translations[lang];
        if (!dict) return;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const keyPath = el.getAttribute('data-i18n').split('.');
            let val = dict;
            for (const key of keyPath) {
                if (val) val = val[key];
            }
            if (val !== undefined) {
                el.textContent = val;
            }
        });

        startTypingEffect();
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const newLang = currentLang === 'th' ? 'en' : 'th';
            setLanguage(newLang);
            showToast(newLang === 'th' ? 'เปลี่ยนเป็นภาษาไทย 🇹🇭' : 'Switched to English 🇬🇧', 'success');
        });
    }

    /* ==========================================================================
       Theme Toggle
       ========================================================================== */
    const themeBtn = document.getElementById('themeBtn');
    const themeIcon = document.getElementById('themeIcon');

    function updateThemeIcon() {
        if (!themeIcon) return;
        themeIcon.className = currentTheme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('site_theme', currentTheme);
            updateThemeIcon();
            showToast(currentTheme === 'dark' ? 'เปิดโหมดมืด (Dark Mode)' : 'เปิดโหมดสว่าง (Light Mode)', 'info');
        });
    }

    /* ==========================================================================
       Dynamic Typing Effect
       ========================================================================== */
    const typingTextEl = document.getElementById('typingText');
    const rolesByLang = {
        th: ['Vue.js 3 & Next.js 14', 'Node.js & Python API', 'OpenAI GPT & AI Chatbot', 'Admin Dashboard & Database'],
        en: ['Vue.js 3 & Next.js 14', 'Node.js & Python API', 'OpenAI GPT & AI Chatbot', 'Admin Dashboard & Database']
    };
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimer = null;

    function startTypingEffect() {
        if (typingTimer) clearTimeout(typingTimer);
        roleIndex = 0;
        charIndex = 0;
        isDeleting = false;
        type();
    }

    function type() {
        if (!typingTextEl) return;
        const currentRoles = rolesByLang[currentLang] || rolesByLang.th;
        const currentWord = currentRoles[roleIndex % currentRoles.length];

        if (isDeleting) {
            typingTextEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingTextEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentWord.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex++;
            speed = 500;
        }

        typingTimer = setTimeout(type, speed);
    }

    /* ==========================================================================
       Cursor Glow Follower
       ========================================================================== */
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    /* ==========================================================================
       Navbar Scroll & Mobile Menu Toggle
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    function highlightActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 200;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);

            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                if (link) link.classList.add('active');
            }
        });
    }

    /* ==========================================================================
       Stat Counter Animation
       ========================================================================== */
    let counted = false;
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateStats() {
        if (counted || statNumbers.length === 0) return;
        const heroStats = document.querySelector('.hero-stats');
        if (!heroStats) return;

        const rect = heroStats.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
            counted = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                let count = 0;
                const speed = 2000 / target;

                const counter = setInterval(() => {
                    count++;
                    stat.textContent = count;
                    if (count >= target) {
                        clearInterval(counter);
                        stat.textContent = target;
                    }
                }, Math.max(speed, 20));
            });
        }
    }
    window.addEventListener('scroll', animateStats);

    /* ==========================================================================
       Interactive Price Calculator Logic
       ========================================================================== */
    const baseTypeInputs = document.querySelectorAll('input[name="baseType"]');
    const addonCheckboxes = document.querySelectorAll('.addon-check');
    const calcTotalPriceEl = document.getElementById('calcTotalPrice');
    const calcDaysEl = document.getElementById('calcDays');
    const calcSelectedListEl = document.getElementById('calcSelectedList');
    const sendCustomQuoteBtn = document.getElementById('sendCustomQuoteBtn');

    function updateCalculator() {
        let total = 0;
        let totalDays = 0;
        let selectedItems = [];

        // Base type selection
        const checkedBase = document.querySelector('input[name="baseType"]:checked');
        if (checkedBase) {
            const basePrice = parseInt(checkedBase.value);
            const baseDays = parseInt(checkedBase.getAttribute('data-days'));
            const baseName = checkedBase.getAttribute('data-name');
            total += basePrice;
            totalDays += baseDays;
            selectedItems.push({ name: baseName, price: basePrice });
        }

        // Add-on selections
        addonCheckboxes.forEach(chk => {
            if (chk.checked) {
                const price = parseInt(chk.value);
                const days = parseInt(chk.getAttribute('data-days'));
                const name = chk.getAttribute('data-name');
                total += price;
                totalDays += days;
                selectedItems.push({ name: name, price: price });
            }
        });

        // Update UI
        if (calcTotalPriceEl) calcTotalPriceEl.textContent = '฿' + total.toLocaleString();
        if (calcDaysEl) calcDaysEl.textContent = totalDays + ' วัน';

        if (calcSelectedListEl) {
            calcSelectedListEl.innerHTML = selectedItems.map(item => `
                <div class="summary-item-line">
                    <span>• ${item.name}</span>
                    <strong>+฿${item.price.toLocaleString()}</strong>
                </div>
            `).join('');
        }

        return { total, totalDays, selectedItems };
    }

    baseTypeInputs.forEach(i => i.addEventListener('change', updateCalculator));
    addonCheckboxes.forEach(c => c.addEventListener('change', updateCalculator));
    updateCalculator();

    if (sendCustomQuoteBtn) {
        sendCustomQuoteBtn.addEventListener('click', () => {
            const estimate = updateCalculator();
            const contactPackageSelect = document.getElementById('contactPackage');
            const contactMessageTextarea = document.getElementById('contactMessage');
            const contactSection = document.getElementById('contact');

            if (contactPackageSelect) contactPackageSelect.value = "Custom Quote";
            if (contactMessageTextarea) {
                const itemsText = estimate.selectedItems.map(i => `- ${i.name} (฿${i.price.toLocaleString()})`).join('\n');
                contactMessageTextarea.value = `สวัสดีครับ สนใจประเมินราคาระบบตามสั่ง (Custom Quote):\n${itemsText}\n\nระยะเวลาประเมิน: ${estimate.totalDays} วัน\nราคารวมประเมิน: ฿${estimate.total.toLocaleString()}\n\nรายละเอียดเพิ่มเติม: `;
            }

            if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
            showToast('สร้างใบเสนอราคาใส่แบบฟอร์มแล้ว สามารถกรอกชื่อและส่งได้เลยครับ!', 'success');
        });
    }

    /* ==========================================================================
       Package Selection Button Triggers
       ========================================================================== */
    const packMap = {
        p1: "Branding Online (฿5,500)",
        p2: "Starter Web (฿9,900)",
        p3: "Business WebApp (฿25,000)",
        p4: "Enterprise & AI (฿35,900)"
    };

    document.querySelectorAll('.select-pack-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const packId = btn.getAttribute('data-pack');
            const packName = packMap[packId] || "Custom Quote";
            const contactPackageSelect = document.getElementById('contactPackage');
            const contactSection = document.getElementById('contact');

            if (contactPackageSelect) contactPackageSelect.value = packName;
            if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });

            showToast(`เลือกแพ็กเกจ ${packName} เรียบร้อยแล้วครับ!`, 'success');
        });
    });

    /* ==========================================================================
       Skills Category Filtering
       ========================================================================== */
    const skillTabs = document.querySelectorAll('.skills-tabs .tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ==========================================================================
       Project Detail Modal & Data
       ========================================================================== */
    const projectsData = {
        p1: {
            title: "Smart AI Analytics Dashboard",
            img: "assets/images/project1.jpg",
            category: "Web Application / AI",
            description: "ระบบแดชบอร์ดบริหารข้อมูลสำหรับองค์กร เชื่อมต่อข้อมูลเรียลไทม์จากระบบ ERP และโซเชียลมีเดีย มีระบบ AI ช่วยทำความเข้าใจพฤติกรรมลูกค้า แจ้งเตือนวิเคราะห์โอกาสทำกำไรอัตโนมัติ",
            features: [
                "Real-time Data Streaming via WebSockets",
                "Automated AI Summary Reports & Insights (GPT API)",
                "Customizable Widget Drag-and-Drop Layout",
                "LINE Notify Automated Order Alerts"
            ],
            tech: ["Vue 3", "Next.js", "Node.js", "Python FastAPI", "OpenAI API", "PostgreSQL"],
            liveUrl: "https://example.com/demo1",
            githubUrl: "https://github.com/example/analytics-dashboard"
        },
        p2: {
            title: "IoT Smart Home Control Mobile App",
            img: "assets/images/project2.jpg",
            category: "Mobile Application & IoT",
            description: "แอปพลิเคชันสำหรับสมาร์ตโฟนเพื่อควบคุมระบบไฟฟ้า แสงสว่าง และกล้องวงจรปิดในบ้าน มีระบบสั่งการด้วยเสียง คำนวณค่าไฟฟ้าล่วงหน้า และตั้งเวลาการทำงานอัตโนมัติ",
            features: [
                "Biometric TouchID / FaceID Authentication",
                "Real-time Device State Synchronization",
                "Voice Command Recognition",
                "Electricity Cost Estimation & Alerts"
            ],
            tech: ["React Native", "Expo", "MQTT", "Node.js", "Firebase", "WebSockets"],
            liveUrl: "https://example.com/demo2",
            githubUrl: "https://github.com/example/smarthome-app"
        },
        p3: {
            title: "Luxury Fashion E-Commerce Store",
            img: "assets/images/project3.jpg",
            category: "E-Commerce & Admin Portal",
            description: "เว็บไซต์ซื้อขายสินค้าแฟชั่นแบรนด์เนม ออกแบบด้วยสไตล์ Minimalist Luxury รองรับระบบชำระเงิน Stripe, PromptPay และบัตรเครดิต มีระบบจัดการคลังสินค้าอัตโนมัติ",
            features: [
                "Seamless Multi-Currency Checkout (Stripe & PromptPay)",
                "Full Server-Side Rendering (SSR) for Instant Load",
                "Wishlist & Real-time Stock Counter",
                "Integrated Admin Order Management Dashboard"
            ],
            tech: ["Next.js 14", "Stripe API", "PostgreSQL", "Prisma ORM", "Tailwind CSS"],
            liveUrl: "https://example.com/demo3",
            githubUrl: "https://github.com/example/luxury-ecommerce"
        }
    };

    const projectModal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    document.querySelectorAll('.view-project-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projId = btn.getAttribute('data-id');
            const data = projectsData[projId];
            if (!data || !modalBody) return;

            modalBody.innerHTML = `
                <div style="max-height: 80vh;">
                    <img src="${data.img}" alt="${data.title}" style="width:100%; height:260px; object-fit:cover; border-radius:16px; margin-bottom:1.5rem; border:1px solid var(--border-color);">
                    <span class="tag" style="margin-bottom:0.5rem; display:inline-block;">${data.category}</span>
                    <h2 style="font-size:1.75rem; margin-bottom:1rem;">${data.title}</h2>
                    <p style="color:var(--text-muted); margin-bottom:1.5rem; font-size:1rem; line-height:1.6;">${data.description}</p>
                    
                    <h4 style="font-size:1.1rem; margin-bottom:0.8rem; color:var(--accent-secondary);">คุณสมบัติเด่น (Key Features):</h4>
                    <ul style="padding-left:1.25rem; margin-bottom:1.5rem; color:var(--text-muted);">
                        ${data.features.map(f => `<li style="margin-bottom:0.4rem;">${f}</li>`).join('')}
                    </ul>

                    <h4 style="font-size:1.1rem; margin-bottom:0.8rem; color:var(--accent-secondary);">เทคโนโลยีที่ใช้ (Tech Stack):</h4>
                    <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:2rem;">
                        ${data.tech.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>

                    <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                        <a href="${data.liveUrl}" target="_blank" class="btn btn-primary btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
                        <a href="${data.githubUrl}" target="_blank" class="btn btn-outline btn-sm"><i class="fa-brands fa-github"></i> GitHub Code</a>
                    </div>
                </div>
            `;

            projectModal.classList.add('active');
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', () => projectModal.classList.remove('active'));
    if (projectModal) projectModal.addEventListener('click', (e) => { if (e.target === projectModal) projectModal.classList.remove('active'); });

    /* ==========================================================================
       Resume Modal Viewer
       ========================================================================== */
    const openResumeBtn = document.getElementById('openResumeBtn');
    const resumeModal = document.getElementById('resumeModal');
    const resumeCloseBtn = document.getElementById('resumeCloseBtn');

    if (openResumeBtn && resumeModal) openResumeBtn.addEventListener('click', () => resumeModal.classList.add('active'));
    if (resumeCloseBtn && resumeModal) resumeCloseBtn.addEventListener('click', () => resumeModal.classList.remove('active'));
    if (resumeModal) resumeModal.addEventListener('click', (e) => { if (e.target === resumeModal) resumeModal.classList.remove('active'); });

    /* ==========================================================================
       Contact Form & Email Copy
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const emailText = document.getElementById('emailText');

    if (copyEmailBtn && emailText) {
        copyEmailBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(emailText.textContent.trim()).then(() => {
                showToast('คัดลอกอีเมลเรียบร้อยแล้ว! (Copied Email)', 'success');
            }).catch(() => {
                showToast('ไม่สามารถคัดลอกได้', 'warning');
            });
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName').value;
            showToast(`ขอบคุณครับคุณ ${name}! ส่งข้อความประเมินราคาเรียบร้อยแล้ว ผมจะติดต่อกลับโดยเร็วที่สุดครับ`, 'success');
            contactForm.reset();
        });
    }

    /* ==========================================================================
       Toast Helper
       ========================================================================== */
    function showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        let icon = 'fa-circle-info';
        if (type === 'success') icon = 'fa-circle-check';
        if (type === 'warning') icon = 'fa-triangle-exclamation';

        toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // Set Initial Language Text
    setLanguage(currentLang);
});
