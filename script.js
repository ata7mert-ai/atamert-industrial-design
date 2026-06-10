/* ==========================================================================
   PORTFOLIO DATABASE & CONFIGURATION
   ========================================================================== */
const PROJECTS_DATA = {
    zestation: {
        title: "ZESTATION",
        category: "YACHT & TRANSPORTATION",
        tags: ["Catamaran Concept", "Rhino 3D", "KeyShot", "Outriggers", "Yacht Design"],
        descEn: "Zestation is a futuristic luxury yacht/catamaran concept combining high-speed stabilization technology with spacious, luxury social decks. It features floating outriggers that act as stabilizers, a premium timber deck, and a panoramic wrapping glass cabin. The project covers the full development process from conceptual ideation to CAD styling and Keyshot visual realization.",
        descTr: "Zestation, yüksek hızlı dengeleme teknolojisini geniş ve lüks sosyal güvertelerle birleştiren fütüristik, premium lüks bir katamaran konseptidir. Dengeleyici görevi gören yüzer gövdelere, birinci sınıf ahşap güverteye ve panoramik cam kabine sahiptir. Proje, kavramsal fikir aşamasından CAD modellemeye ve Keyshot görselleştirmesine kadar uzanan tüm süreci kapsamaktadır.",
        phases: {
            sketches: { labelEn: "01. Ideation", labelTr: "01. Fikir Aşaması", count: 9 },
            modeling: { labelEn: "02. CAD Modeling", labelTr: "02. CAD Modelleme", count: 11 },
            rendering: { labelEn: "03. Renders", labelTr: "03. Renderlar", count: 9 },
            logo: { labelEn: "04. Branding", labelTr: "04. Markalama", count: 2 },
            prototype: { labelEn: "05. Prototype", labelTr: "05. Prototip", count: 9 }
        },
        video: "web_assets/projects/zestation/zestation_trailer.mp4",
        videoTitleEn: "Zestation Conceptual Trailer",
        videoTitleTr: "Zestation Konsept Fragmanı"
    },
    venture: {
        title: "VENTURE",
        category: "TRANSPORTATION DESIGN",
        tags: ["Adventure Motorcycle", "Transportation Design", "Keyshot", "Off-Road", "Future Mobility"],
        descEn: "Venture is a premium adventure motorcycle concept developed around the themes of freedom, exploration, and emotional mobility. The design process focused on combining advanced transportation design language with real-world adventure functionality. Inspired by the evolving relationship between riders, technology, and modern mobility, the project explores the connection between rider, machine, and environment through flowing surfaces, protective forms, and dynamic proportions.",
        descTr: "Venture; özgürlük, keşif ve duygusal mobilite temaları etrafında geliştirilen fütüristik premium bir macera motosikleti konseptidir. Tasarım süreci, ileri ulaşım tasarımı dili ile gerçek dünya macera kullanımını bir araya getirmeyi hedeflemiştir. Sürücü, teknoloji ve modern mobilite arasındaki gelişen ilişkiden ilham alan proje; akıcı yüzeyler, koruyucu formlar ve dinamik oranlar üzerinden sürücü, makine ve çevre arasındaki bağlantıyı araştırmaktadır.",
        phases: {
            sketches: { labelEn: "01. Hand Sketches", labelTr: "01. El Çizimleri", count: 21 },
            ai_visualize: { labelEn: "02. AI Visualization", labelTr: "02. Yapay Zeka Keşfi", count: 13 },
            modeling: { labelEn: "03. CAD Modeling", labelTr: "03. CAD Modelleme", count: 8 },
            rendering: { labelEn: "04. Renders", labelTr: "04. Renderlar", count: 8 },
            logo: { labelEn: "05. Logo Design", labelTr: "05. Logo Tasarımı", count: 1 }
        }
    },
    movo: {
        title: "MOVO",
        category: "FURNITURE & WORKSPACE",
        tags: ["Modular Furniture", "Ergonomics", "Collaborative Workspaces", "Office System"],
        descEn: "Movo is a modular office furniture system designed to adapt to the highly dynamic needs of modern collaborative workspaces. The system consists of an ergonomic height-adjustable desk and a mobile pedestal drawer unit that offers tactile, modular storage and divider configurations. The project balances functional mechanics with high-end aesthetic details.",
        descTr: "Movo, modern ortak çalışma alanlarının dinamik ve esnek ihtiyaçlarına uyum sağlamak için tasarlanmış modüler bir ofis mobilyası sistemidir. Sistem, ergonomik yüksekliği ayarlanabilir bir çalışma masası ile modüler depolama ve bölücü konfigürasyonları sunan hareketli bir keson ünitesinden oluşur. Proje, fonksiyonel mekaniği üst düzey estetik detaylarla dengeler.",
        phases: {
            sketches: { labelEn: "01. Ideation Sketches", labelTr: "01. Fikir Çizimleri", count: 10 },
            modeling: { labelEn: "02. CAD Assembly", labelTr: "02. CAD Modelleme", count: 16 },
            rendering: { labelEn: "03. Renders", labelTr: "03. Renderlar", count: 7 },
            prototype: { labelEn: "04. Physical Prototype", labelTr: "04. Fiziksel Prototip", count: 16 }
        }
    },
    biovance: {
        title: "BIOVANCE",
        category: "CONSUMER TECHNOLOGY",
        tags: ["Agricultural Drone", "Industrial Design", "Prototype Model", "Multi-rotor"],
        descEn: "Biovance is a conceptual multi-rotor agricultural and transport drone optimized for cargo transport, stable operations, and rugged outdoor durability. The project highlights a complete design workflow from hand sketching, 3D modeling, to physical painted models and test videos. The aerodynamic fuselage and rotor geometries were developed to marry performance metrics with industrial aesthetics.",
        descTr: "Biovance, kargo taşımacılığı, kararlı çalışma ve zorlu dış mekan dayanıklılığı için optimize edilmiş, konsept çok rotorlu bir tarım ve taşıma drone sistemidir. Proje; el çiziminden 3D modellemeye, boyanmış fiziksel makete ve test videolarına kadar eksiksiz bir endüstriyel tasarım iş akışını gösterir. Aerodinamik gövde ve rotor geometrisi, performans ile estetiği birleştirmek için geliştirilmiştir.",
        phases: {
            sketches: { labelEn: "01. Sketches", labelTr: "01. Eskizler", count: 3 },
            modeling: { labelEn: "02. Modeling", labelTr: "02. CAD Modelleme", count: 9 },
            prototype: { labelEn: "03. Model Making", labelTr: "03. Maket Yapımı", count: 4 }
        },
        videos: [
            "web_assets/projects/biovance/videos/1.mp4",
            "web_assets/projects/biovance/videos/2.mp4",
            "web_assets/projects/biovance/videos/3.mp4",
            "web_assets/projects/biovance/videos/4.mp4",
            "web_assets/projects/biovance/videos/5.mp4",
            "web_assets/projects/biovance/videos/9.mp4",
            "web_assets/projects/biovance/videos/10.mp4"
        ],
        videoTitleEn: "Biovance Prototype Video Logs",
        videoTitleTr: "Biovance Prototip Video Günlükleri"
    }
};

const PROJECT_KEYS = Object.keys(PROJECTS_DATA);
let currentProjectIndex = 0;
let currentLightboxImages = [];
let currentLightboxIndex = 0;

/* ==========================================================================
   INITIALIZATION & MAIN EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initCursor();
    initTheme();
    initLanguage();
    initScrollAnimations();
    initProjectPanel();
    initLightbox();
    initMobileNav();
});

/* ==========================================================================
   CUSTOM CURSOR LOGIC
   ========================================================================== */
function initCursor() {
    const cursor = document.querySelector(".custom-cursor");
    const follower = document.querySelector(".custom-cursor-follower");
    
    if (!cursor || !follower) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
    });

    // Follower animation loop
    function animateFollower() {
        posX += (mouseX - posX) * 0.15;
        posY += (mouseY - posY) * 0.15;

        follower.style.left = posX + "px";
        follower.style.top = posY + "px";

        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Cursor scaling on interactive elements
    const interactives = document.querySelectorAll("a, button, .project-card, input, textarea, .tag");
    interactives.forEach(el => {
        el.addEventListener("mouseenter", () => {
            cursor.style.transform = "translate(-50%, -50%) scale(1.5)";
            cursor.style.backgroundColor = "transparent";
            cursor.style.border = "1px solid var(--accent)";
            follower.style.transform = "translate(-50%, -50%) scale(0.6)";
            follower.style.borderColor = "var(--text-primary)";
        });
        el.addEventListener("mouseleave", () => {
            cursor.style.transform = "translate(-50%, -50%) scale(1)";
            cursor.style.backgroundColor = "var(--accent)";
            cursor.style.border = "none";
            follower.style.transform = "translate(-50%, -50%) scale(1)";
            follower.style.borderColor = "var(--accent)";
        });
    });
}

/* ==========================================================================
   THEME SWITCHER
   ========================================================================== */
function initTheme() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;

    // Load cached theme
    const cachedTheme = localStorage.getItem("theme") || "dark";
    if (cachedTheme === "light") {
        document.body.classList.remove("dark-theme");
        document.body.classList.add("light-theme");
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        document.body.classList.add("dark-theme");
        document.body.classList.remove("light-theme");
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-theme");
        if (isDark) {
            document.body.classList.remove("dark-theme");
            document.body.classList.add("light-theme");
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem("theme", "light");
        } else {
            document.body.classList.add("dark-theme");
            document.body.classList.remove("light-theme");
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem("theme", "dark");
        }
    });
}

/* ==========================================================================
   LANGUAGE TOGGLER
   ========================================================================== */
function initLanguage() {
    const langToggle = document.getElementById("lang-toggle");
    if (!langToggle) return;

    // Load cached language
    const cachedLang = localStorage.getItem("lang") || "en";
    setLanguage(cachedLang);

    langToggle.addEventListener("click", () => {
        const currentLang = document.body.classList.contains("lang-en") ? "en" : "tr";
        const nextLang = currentLang === "en" ? "tr" : "en";
        setLanguage(nextLang);
    });
}

function setLanguage(lang) {
    const isEn = lang === "en";
    if (isEn) {
        document.body.classList.remove("lang-tr");
        document.body.classList.add("lang-en");
        localStorage.setItem("lang", "en");
    } else {
        document.body.classList.remove("lang-en");
        document.body.classList.add("lang-tr");
        localStorage.setItem("lang", "tr");
    }
    
    // Dynamic page translation helper
    const elements = document.querySelectorAll("[data-lang-en]");
    elements.forEach(el => {
        const enText = el.getAttribute("data-lang-en");
        const trText = el.getAttribute("data-lang-tr");
        el.textContent = isEn ? enText : trText;
    });

    // If details panel is active, refresh the description/tab labels instantly
    const panel = document.getElementById("project-detail-panel");
    if (panel && panel.classList.contains("active")) {
        const activeProjKey = PROJECT_KEYS[currentProjectIndex];
        refreshPanelLanguageCopy(activeProjKey);
    }
}

function refreshPanelLanguageCopy(projectKey) {
    const proj = PROJECTS_DATA[projectKey];
    const isEn = document.body.classList.contains("lang-en");
    
    // Update description
    const descEl = document.querySelector(".proj-detail-desc");
    if (descEl) descEl.textContent = isEn ? proj.descEn : proj.descTr;
    
    // Update tab labels
    const tabBtns = document.querySelectorAll(".process-tabs .tab-btn");
    tabBtns.forEach(btn => {
        const phaseKey = btn.getAttribute("data-phase");
        if (phaseKey && proj.phases[phaseKey]) {
            btn.textContent = isEn ? proj.phases[phaseKey].labelEn : proj.phases[phaseKey].labelTr;
        }
    });
    
    // Update video header
    const videoHeader = document.querySelector(".video-section-title");
    if (videoHeader) {
        videoHeader.textContent = isEn ? (proj.videoTitleEn || "Project Video") : (proj.videoTitleTr || "Proje Videosu");
    }
}

/* ==========================================================================
   MOBILE NAV LOGIC
   ========================================================================== */
function initMobileNav() {
    const toggle = document.querySelector(".mobile-nav-toggle");
    const overlay = document.querySelector(".mobile-nav-overlay");
    const links = document.querySelectorAll(".mobile-nav-links a");
    
    if (!toggle || !overlay) return;

    toggle.addEventListener("click", () => {
        overlay.classList.toggle("active");
        const icon = toggle.querySelector("i");
        if (overlay.classList.contains("active")) {
            icon.className = "fa-solid fa-xmark";
            document.body.style.overflow = "hidden";
        } else {
            icon.className = "fa-solid fa-bars";
            document.body.style.overflow = "";
        }
    });

    links.forEach(link => {
        link.addEventListener("click", () => {
            overlay.classList.remove("active");
            toggle.querySelector("i").className = "fa-solid fa-bars";
            document.body.style.overflow = "";
        });
    });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
    const elements = document.querySelectorAll(".fade-in-scroll");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    elements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   IMMERSIVE PROJECT DETAIL PANEL LOGIC
   ========================================================================== */
function initProjectPanel() {
    const panel = document.getElementById("project-detail-panel");
    const closeBtn = document.getElementById("close-panel");
    const prevBtn = document.getElementById("prev-project-btn");
    const nextBtn = document.getElementById("next-project-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (!panel || !closeBtn || !prevBtn || !nextBtn) return;

    // Open Panel
    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const projectKey = card.getAttribute("data-project");
            currentProjectIndex = PROJECT_KEYS.indexOf(projectKey);
            openProjectPanel(projectKey);
        });
    });

    // Close Panel
    closeBtn.addEventListener("click", closeProjectPanel);

    // Prev / Next Panel Navigation
    prevBtn.addEventListener("click", () => {
        currentProjectIndex = (currentProjectIndex - 1 + PROJECT_KEYS.length) % PROJECT_KEYS.length;
        openProjectPanel(PROJECT_KEYS[currentProjectIndex]);
    });

    nextBtn.addEventListener("click", () => {
        currentProjectIndex = (currentProjectIndex + 1) % PROJECT_KEYS.length;
        openProjectPanel(PROJECT_KEYS[currentProjectIndex]);
    });
}

function openProjectPanel(projectKey) {
    const panel = document.getElementById("project-detail-panel");
    const container = document.getElementById("dynamic-project-content");
    
    if (!panel || !container) return;

    // Inject content template
    container.innerHTML = generateProjectHTML(projectKey);
    
    // Register Tab Switchers & Lighbox click elements
    setupPanelEvents();

    // Trigger Slide
    panel.classList.add("active");
    document.body.classList.add("panel-active");
    
    // Scroll container back to top
    document.querySelector(".panel-content-wrapper").scrollTop = 0;
}

function closeProjectPanel() {
    const panel = document.getElementById("project-detail-panel");
    if (!panel) return;
    
    panel.classList.remove("active");
    document.body.classList.remove("panel-active");
    
    // Stop any playing video in the panel
    const video = panel.querySelector("video");
    if (video) video.pause();
}

function generateProjectHTML(projectKey) {
    const proj = PROJECTS_DATA[projectKey];
    const isEn = document.body.classList.contains("lang-en");
    
    const tagsHTML = proj.tags.map(tag => `<span class="tag">${tag}</span>`).join("");
    
    // Find the first phase to set as active tab
    const phaseKeys = Object.keys(proj.phases);
    const firstPhaseKey = phaseKeys[0];
    
    // Build tabs header
    const tabsHTML = phaseKeys.map((pk, idx) => {
        const label = isEn ? proj.phases[pk].labelEn : proj.phases[pk].labelTr;
        const activeClass = idx === 0 ? "active" : "";
        return `<button class="tab-btn ${activeClass}" data-phase="${pk}">${label}</button>`;
    }).join("");

    // Build galleries contents
    const galleriesHTML = phaseKeys.map((pk, idx) => {
        const activeClass = idx === 0 ? "active" : "";
        const filesCount = proj.phases[pk].count;
        
        let gridItems = "";
        for (let i = 1; i <= filesCount; i++) {
            const imgSrc = `web_assets/projects/${projectKey}/${pk}/${i}.jpg`;
            const caption = `${proj.title} - ${isEn ? proj.phases[pk].labelEn : proj.phases[pk].labelTr} (${i})`;
            gridItems += `
                <div class="gallery-item" data-src="${imgSrc}" data-caption="${caption}">
                    <img src="${imgSrc}" alt="${caption}" loading="lazy">
                    <div class="gallery-zoom-overlay">
                        <i class="fa-solid fa-magnifying-glass-plus"></i>
                    </div>
                </div>
            `;
        }

        return `
            <div class="process-section ${activeClass}" id="section-${pk}">
                <div class="process-grid-layout">
                    ${gridItems}
                </div>
            </div>
        `;
    }).join("");

    // Build video content if exists
    let videoSectionHTML = "";
    if (proj.video) {
        const videoTitle = isEn ? (proj.videoTitleEn || "Project Trailer") : (proj.videoTitleTr || "Proje Fragmanı");
        videoSectionHTML = `
            <div class="video-section-wrapper">
                <h4 class="video-section-title">${videoTitle}</h4>
                <div class="video-container">
                    <video src="${proj.video}" controls preload="metadata" playsinline></video>
                </div>
            </div>
        `;
    } else if (proj.videos && proj.videos.length > 0) {
        // Multi-video grid for Biovance
        const videoTitle = isEn ? (proj.videoTitleEn || "Prototype Videos") : (proj.videoTitleTr || "Prototip Videoları");
        const videoGridItems = proj.videos.map(vUrl => `
            <div class="video-container">
                <video src="${vUrl}" controls preload="metadata" playsinline loop muted></video>
            </div>
        `).join("");

        videoSectionHTML = `
            <div class="video-section-wrapper">
                <h4 class="video-section-title">${videoTitle}</h4>
                <div class="video-grid">
                    ${videoGridItems}
                </div>
            </div>
        `;
    }

    // Hero visual: render 1 or first image
    const heroVisualSrc = `web_assets/projects/${projectKey}/rendering/1.jpg`;
    // Fallback if no rendering folder
    const finalHeroVisual = projectKey === "biovance" ? `web_assets/projects/${projectKey}/prototype/1.jpg` : heroVisualSrc;

    return `
        <div class="proj-detail-hero">
            <div class="proj-detail-intro">
                <span class="badge">${proj.category}</span>
                <h2>${proj.title}</h2>
                <div class="proj-detail-tags">${tagsHTML}</div>
                <p class="proj-detail-desc">${isEn ? proj.descEn : proj.descTr}</p>
            </div>
            <div class="proj-detail-gallery-thumb">
                <img src="${finalHeroVisual}" alt="${proj.title} Showcase image">
            </div>
        </div>

        <div class="process-tabs">
            ${tabsHTML}
        </div>

        <div class="process-contents">
            ${galleriesHTML}
        </div>

        ${videoSectionHTML}
    `;
}

function setupPanelEvents() {
    // 1. Tab switches
    const tabs = document.querySelectorAll(".process-tabs .tab-btn");
    const sections = document.querySelectorAll(".process-contents .process-section");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            // Remove active classes
            tabs.forEach(t => t.classList.remove("active"));
            sections.forEach(s => s.classList.remove("active"));

            // Add active class to clicked tab
            tab.classList.add("active");
            
            // Show corresponding section
            const phase = tab.getAttribute("data-phase");
            const targetSec = document.getElementById(`section-${phase}`);
            if (targetSec) targetSec.classList.add("active");
        });
    });

    // 2. Lightbox bindings
    const galleryItems = document.querySelectorAll(".gallery-item");
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const src = item.getAttribute("data-src");
            const caption = item.getAttribute("data-caption");
            
            // Build current list for navigation
            const activeSection = document.querySelector(".process-contents .process-section.active");
            const siblingItems = activeSection.querySelectorAll(".gallery-item");
            
            currentLightboxImages = Array.from(siblingItems).map(el => ({
                src: el.getAttribute("data-src"),
                caption: el.getAttribute("data-caption")
            }));
            
            currentLightboxIndex = currentLightboxImages.findIndex(img => img.src === src);
            openLightbox();
        });
    });
}

/* ==========================================================================
   LIGHTBOX ZOOM VIEWER LOGIC
   ========================================================================== */
function initLightbox() {
    const lightbox = document.getElementById("image-lightbox");
    const closeBtn = document.getElementById("close-lightbox");
    const prevBtn = document.getElementById("prev-lightbox");
    const nextBtn = document.getElementById("next-lightbox");

    if (!lightbox || !closeBtn || !prevBtn || !nextBtn) return;

    closeBtn.addEventListener("click", closeLightbox);
    
    prevBtn.addEventListener("click", () => {
        if (currentLightboxImages.length <= 1) return;
        currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
        updateLightboxContent();
    });

    nextBtn.addEventListener("click", () => {
        if (currentLightboxImages.length <= 1) return;
        currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
        updateLightboxContent();
    });

    // Close on overlay click
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard support
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft" && currentLightboxImages.length > 1) {
            currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
            updateLightboxContent();
        }
        if (e.key === "ArrowRight" && currentLightboxImages.length > 1) {
            currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
            updateLightboxContent();
        }
    });
}

function openLightbox() {
    const lightbox = document.getElementById("image-lightbox");
    if (!lightbox) return;
    
    updateLightboxContent();
    lightbox.classList.add("active");
}

function closeLightbox() {
    const lightbox = document.getElementById("image-lightbox");
    if (lightbox) lightbox.classList.remove("active");
}

function updateLightboxContent() {
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    
    if (!img || !caption || currentLightboxImages.length === 0) return;

    const currentImg = currentLightboxImages[currentLightboxIndex];
    img.src = currentImg.src;
    caption.textContent = currentImg.caption;
}
