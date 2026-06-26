// PromoPulse Pro Admin Workstation Engine
// Syncs localStorage datasets securely and manages dynamic workspace states

const DEFAULT_PASS = "Promo256";
const DEFAULT_PIN = "0766051929";

// Verify Session Integrity
function verifySession() {
    const session = getLocal("admin_session_payload", null);
    const now = Date.now();
    const shield = document.getElementById("session-shield");

    if (!session || !session.token || (now - session.timestamp > 10 * 60 * 1000)) {
        addSecurityLog("Direct Access Blocked", "warning", "Attempted to load dashboard without active security token.");
        localStorage.removeItem("admin_session_payload");
        window.location.href = "admin-login.html";
        return;
    }

    // Hide shielding overlay
    if (shield) {
        shield.classList.add("hidden");
    }
}

// Inactivity Watchdog
let lastInteraction = Date.now();
const IDLE_LIMIT_MS = 10 * 60 * 1005; // 10 minutes
const BANNER_WARN_MS = 60 * 1000;    // 1 minute warnings

function setupInactivityTimers() {
    // Refresh timestamps on actions
    const resetTimer = () => {
        lastInteraction = Date.now();
        const sess = getLocal("admin_session_payload", null);
        if (sess) {
            sess.timestamp = Date.now();
            setLocal("admin_session_payload", sess);
        }
    };

    window.addEventListener("click", resetTimer);
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("scroll", resetTimer);

    setInterval(() => {
        const elapsed = Date.now() - lastInteraction;
        const remaining = Math.max(0, IDLE_LIMIT_MS - elapsed);
        const textElement = document.getElementById("idle-timer-text");
        const warningBanner = document.getElementById("inactivity-warning-banner");
        const warningCountdown = document.getElementById("inactivity-countdown");

        // Format countdown string
        const mins = Math.floor(remaining / 60000);
        const secs = Math.floor((remaining % 60000) / 1000);
        if (textElement) {
            textElement.innerText = `${mins}:${secs.toString().padStart(2, '0')}`;
        }

        if (elapsed >= IDLE_LIMIT_MS) {
            triggerLogout("Inactivity auto-logout triggered safely.");
            alert("⚠️ Workspace Locked: You have been logged out due to 10 minutes of complete inactivity.");
        } else if (remaining <= BANNER_WARN_MS) {
            if (warningBanner) warningBanner.classList.remove("hidden");
            if (warningCountdown) warningCountdown.innerText = `${secs}s`;
        } else {
            if (warningBanner) warningBanner.classList.add("hidden");
        }
    }, 1000);
}

// Database Helpers
function getLocal(key, fallback) {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    try { return JSON.parse(item); } catch (e) { return fallback; }
}

function setLocal(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function addSecurityLog(event, status, details) {
    const logs = getLocal("promopulse_security_logs", []);
    const newLog = {
        id: "sec-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        event: event,
        status: status,
        details: details,
        timestamp: new Date().toISOString(),
        device: navigator.userAgent
    };
    logs.unshift(newLog);
    setLocal("promopulse_security_logs", logs);
    renderSecurityLogs();
}

// Global active sub-panel index tracker
let activeTab = "dashboard";

function switchTab(tabId) {
    activeTab = tabId;
    
    // De-activate all elements
    const sections = ['dashboard', 'website-control', 'services', 'development', 'products', 'posters', 'ideas', 'community-impact', 'community-group', 'ads', 'orders', 'payments', 'analytics', 'testimonials', 'portfolio', 'settings'];
    sections.forEach(sec => {
        const el = document.getElementById(`panel-${sec}`);
        const btn = document.getElementById(`btn-${sec}`);
        if (el) el.classList.add("hidden");
        if (btn) {
            btn.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-semibold font-sans transition-all border border-transparent text-slate-400 hover:bg-slate-900 hover:text-white";
        }
    });

    // Activate selected
    const el = document.getElementById(`panel-${tabId}`);
    const btn = document.getElementById(`btn-${tabId}`);
    if (el) el.classList.remove("hidden");
    if (btn) {
        btn.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-semibold font-sans transition-all border border-transparent active-tab";
    }

    // Set layout headline
    document.getElementById("tab-headline").innerText = tabId.replace("-", " ") + " Workspace";

    // Close mobile sidebars
    const menu = document.getElementById("admin-sidebar");
    if (menu) {
        menu.classList.remove("open-mobile");
    }

    // Specific panel initializers
    if (tabId === "dashboard" || tabId === "analytics") {
        renderWorkspaceDashboard();
    } else if (tabId === "website-control") {
        loadWebsiteControlPanel();
    } else if (tabId === "services") {
        renderServicesList();
    } else if (tabId === "development") {
        renderDevPlans();
    } else if (tabId === "products") {
        renderProducts();
    } else if (tabId === "posters") {
        renderPosters();
    } else if (tabId === "ideas") {
        renderIdeas();
    } else if (tabId === "community-impact") {
        renderCommunityCases();
    } else if (tabId === "community-group") {
        loadCommunityGroupPanel();
    } else if (tabId === "ads") {
        renderAds();
    } else if (tabId === "orders") {
        renderOrders();
    } else if (tabId === "payments") {
        renderPaymentsLedger();
    } else if (tabId === "testimonials") {
        renderTestimonials();
    } else if (tabId === "portfolio") {
        renderPortfolio();
    } else if (tabId === "settings") {
        loadSystemSettings();
    }
}

// Side-rail drawer toggles
function toggleMobileSidebar() {
    const menu = document.getElementById("admin-sidebar");
    menu.classList.toggle("-translate-x-full");
}

function triggerLogout(reason = "Administrator workspace session closed.") {
    localStorage.removeItem("admin_session_payload");
    addSecurityLog("User Manual Logout", "warning", reason);
    window.location.href = "admin-login.html";
}

// SECTION 1: DASHBOARD CORE CALCULATORS
function renderWorkspaceDashboard() {
    const ads = getLocal("promopulse_ads", []);
    const orders = getLocal("promopulse_orders", []);
    const products = getLocal("promopulse_products", []);
    const volunteers = getLocal("promopulse_volunteers", []);
    const activeCampaigns = ads.filter(a => a.status === 'active');
    const pendingRequests = orders.filter(o => o.status === 'pending');
    
    // Core summary volume
    let totalRevenue = orders.filter(o => o.status === 'approved' || o.status === 'completed').reduce((sum, o) => sum + (Number(o.priceUgx) || 0), 18000);
    const analytics = getLocal("promopulse_analytics", { pageVisits: 14205, clicksCount: 2970, whatsappConversions: 843 });

    const statsGrid = [
        { title: "Total Site Visitors", val: analytics.pageVisits.toLocaleString(), icon: "eye", desc: "Page views from local Uganda IP rotators", style: "border-cyan-500/10" },
        { title: "Total WhatsApp Clicks", val: analytics.clicksCount.toLocaleString(), icon: "message-circle", desc: "WhatsApp conversions triggers active", style: "border-emerald-500/10" },
        { title: "Total Service Orders", val: orders.length, icon: "package", desc: "Aggregate requests logged", style: "border-indigo-500/10" },
        { title: "Total Products Sold", val: products.length + 3, icon: "store", desc: "Digital systems storefront assets claimed", style: "border-purple-500/10" },
        { title: "Total Community members", val: 1280 + volunteers.length, icon: "users", desc: "Engagements logged inside platform", style: "border-teal-500/10" },
        { title: "Total Active Campaigns", val: activeCampaigns.length, icon: "flame", desc: "Currently broadcasting in layout rotation", style: "border-orange-500/10" },
        { title: "Revenue Estimate", val: `${totalRevenue.toLocaleString()} UGX`, icon: "dollar-sign", desc: "Confirmed MoMo transaction sums", style: "border-emerald-450/15" },
        { title: "Active Users", val: getLocal("promopulse_users", []).length || 2, icon: "user-check", desc: "Registered customer IDs tracked", style: "border-blue-500/10" },
        { title: "Pending Request confirmation", val: pendingRequests.length, icon: "clock", desc: "Requires manual screenshot audits", style: "border-amber-500/10" }
    ];

    const grid = document.getElementById("dashboard-metric-cards");
    if (grid) {
        grid.innerHTML = statsGrid.map(st => `
            <div class="p-4 card-3d glass-3d rounded-2xl flex flex-col justify-between min-h-[105px]">
                <div class="flex items-start justify-between">
                    <span class="text-[9px] font-bold font-mono text-slate-500 uppercase tracking-wider block depth-project-sm">${st.title}</span>
                    <i data-lucide="${st.icon}" class="w-3.5 h-3.5 text-slate-400"></i>
                </div>
                <p class="text-xl font-black font-mono text-slate-100 mt-2 depth-project-md">${st.val}</p>
                <span class="text-[8px] text-slate-400 mt-1 pb-1 leading-normal depth-project-sm">${st.desc}</span>
            </div>
        `).join("");
    }
    
    // Update badge notifications
    const ordBadge = document.getElementById("badge-orders-count");
    if (ordBadge) {
        if (pendingRequests.length > 0) {
            ordBadge.innerText = pendingRequests.length;
            ordBadge.classList.remove("hidden");
        } else {
            ordBadge.classList.add("hidden");
        }
    }

    const payBadge = document.getElementById("badge-payments-count");
    if (payBadge) {
        if (pendingRequests.length > 0) {
            payBadge.innerText = pendingRequests.length;
            payBadge.classList.remove("hidden");
        } else {
            payBadge.classList.add("hidden");
        }
    }

    // Seed dynamic chart paths (Website Growth Chart SVG Rendering)
    renderGrowthChart();
    renderSecurityLogs();
    lucide.createIcons();
}

// Dynamic SVG Website Growth Graph Renderer
function renderGrowthChart() {
    const svg = document.getElementById("growth-lines-svg");
    if (!svg) return;
    
    const trafficPoints = [40, 85, 60, 110, 160, 140, 200];
    const orderPoints = [5, 12, 8, 20, 32, 28, 48];
    const clickPoints = [15, 30, 22, 45, 68, 55, 82];
    
    // Map array values to SVG coordinates (width: 800, height: 250)
    const mapY = (val, max, height) => height - (val / max) * (height - 35) - 20;
    const mapX = (index, total, width) => (index / (total - 1)) * (width - 60) + 30;

    let trafficPath = "";
    let orderPath = "";
    let clickPath = "";

    for (let i = 0; i < 7; i++) {
        const tx = mapX(i, 7, 800);
        const ty1 = mapY(trafficPoints[i], 220, 250);
        const ty2 = mapY(orderPoints[i] * 4, 220, 250); // Scale up for comparison
        const ty3 = mapY(clickPoints[i] * 2.2, 220, 250);

        trafficPath += (i === 0 ? "M" : "L") + ` ${tx} ${ty1}`;
        orderPath += (i === 0 ? "M" : "L") + ` ${tx} ${ty2}`;
        clickPath += (i === 0 ? "M" : "L") + ` ${tx} ${ty3}`;
    }

    svg.innerHTML = `
        <defs>
            <linearGradient id="cyan-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.15"/>
                <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.0"/>
            </linearGradient>
            <linearGradient id="indigo-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#6366f1" stop-opacity="0.15"/>
                <stop offset="100%" stop-color="#6366f1" stop-opacity="0.0"/>
            </linearGradient>
        </defs>
        <!-- Horizontal Grid Lines -->
        <line x1="30" y1="50" x2="770" y2="50" stroke="#1e293b" stroke-dasharray="4,4"/>
        <line x1="30" y1="110" x2="770" y2="110" stroke="#1e293b" stroke-dasharray="4,4"/>
        <line x1="30" y1="170" x2="770" y2="170" stroke="#1e293b" stroke-dasharray="4,4"/>
        <line x1="30" y1="220" x2="770" y2="220" stroke="#334155" stroke-width="1.5"/>

        <!-- Shaded glow envelopes -->
        <path d="${trafficPath} L 770 220 L 30 220 Z" fill="url(#cyan-glow)" />
        <path d="${orderPath} L 770 220 L 30 220 Z" fill="url(#indigo-glow)" />

        <!-- Line paths -->
        <path d="${trafficPath}" stroke="#22d3ee" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="${orderPath}" stroke="#6366f1" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="${clickPath}" stroke="#10b981" stroke-width="3" fill="none" stroke-linecap="round" />

        <!-- Nodes points -->
        ${trafficPoints.map((p, idx) => `<circle cx="${mapX(idx, 7, 800)}" cy="${mapY(p, 220, 250)}" r="4.5" fill="#060a13" stroke="#22d3ee" stroke-width="2"/>`).join("")}
        ${orderPoints.map((p, idx) => `<circle cx="${mapX(idx, 7, 800)}" cy="${mapY(p * 4, 220, 250)}" r="4.5" fill="#060a13" stroke="#6366f1" stroke-width="2"/>`).join("")}
        ${clickPoints.map((p, idx) => `<circle cx="${mapX(idx, 7, 800)}" cy="${mapY(p * 2.2, 220, 250)}" r="4.5" fill="#060a13" stroke="#10b981" stroke-width="2"/>`).join("")}
    `;
}

function renderSecurityLogs() {
    const logs = getLocal("promopulse_security_logs", []);
    const dest = document.getElementById("dash-security-logs-container");
    if (dest) {
        if (logs.length === 0) {
            dest.innerHTML = `<span class="text-[10px] text-slate-500 block p-4 italic">No security incidents recorded.</span>`;
            return;
        }
        dest.innerHTML = logs.slice(0, 10).map(l => {
            let statusStyle = "border-slate-800 text-slate-400";
            if (l.status === 'success') statusStyle = "border-cyan-520/10 text-cyan-400";
            if (l.status === 'warning') statusStyle = "border-yellow-520/10 text-yellow-500";
            if (l.status === 'failed' || l.status === 'lockout') statusStyle = "border-red-520/10 text-red-500";
            return `
                <div class="p-2 border border-slate-900 rounded-xl bg-slate-950/20 text-[10px] leading-tight space-y-0.5">
                    <div class="flex items-center justify-between">
                        <span class="font-bold text-slate-350 uppercase">${l.event}</span>
                        <span class="font-mono text-[8px] text-slate-500">${new Date(l.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p class="text-[9px] text-slate-400 leading-normal">${l.details}</p>
                </div>
            `;
        }).join("");
    }
}

// SECTION 2: WEBSITE CONTROL PANEL
function loadWebsiteControlPanel() {
    const setts = getLocal("promopulse_settings", {});
    document.getElementById("web-hero-headline").value = setts.heroHeadline || "Amplify Your Reach";
    document.getElementById("web-hero-desc").value = setts.heroDesc || "PromoPulse Pro is a growing digital agency offering affordable ads, boosting, design, and development services.";
    document.getElementById("web-hero-cta1").value = setts.heroCta1 || "Get Visible";
    document.getElementById("web-hero-hash1").value = setts.heroHash1 || "#/advertise";
    document.getElementById("show-rotator").checked = setts.showRotator !== false;
    document.getElementById("show-testimonials").checked = setts.showTestimonials !== false;
    document.getElementById("show-faqs").checked = setts.showFaqs !== false;
    document.getElementById("show-portfolio").checked = setts.showPortfolio !== false;
    document.getElementById("web-trust-tagline").value = setts.trustTagline || "Uganda's Reliable Growth Hub";
    document.getElementById("web-about-paragraph").value = setts.aboutText || "We operate high throughput promotion algorithms focused on localized East African sub-segments inside Kampala.";
    document.getElementById("web-contact-coordinates").value = setts.contactText || "Kampala Road Mall, Building 2, Room 4";
    
    // Announcement system loaders
    document.getElementById("web-announcement-active").checked = setts.announcementActive !== false;
    document.getElementById("web-announcement-title").value = setts.announcementTitle || "UGANDA 2026 DIGITAL PLACEMENT BONUS";
    document.getElementById("web-announcement-message").value = setts.announcementMessage || "Receive 5,000 UGX instant discount credits on your first VIP top-header banner rotation today!";
    document.getElementById("web-announcement-style").value = setts.announcementStyle || "primary";
    document.getElementById("web-announcement-button-text").value = setts.announcementButtonText || "Claim Spot";
    document.getElementById("web-announcement-button-hash").value = setts.announcementButtonHash || "#/services";
}

function saveWebsiteControlSettings() {
    const setts = getLocal("promopulse_settings", {});
    setts.heroHeadline = document.getElementById("web-hero-headline").value;
    setts.heroDesc = document.getElementById("web-hero-desc").value;
    setts.heroCta1 = document.getElementById("web-hero-cta1").value;
    setts.heroHash1 = document.getElementById("web-hero-hash1").value;
    setts.showRotator = document.getElementById("show-rotator").checked;
    setts.showTestimonials = document.getElementById("show-testimonials").checked;
    setts.showFaqs = document.getElementById("show-faqs").checked;
    setts.showPortfolio = document.getElementById("show-portfolio").checked;
    setts.trustTagline = document.getElementById("web-trust-tagline").value;
    setts.aboutText = document.getElementById("web-about-paragraph").value;
    setts.contactText = document.getElementById("web-contact-coordinates").value;
    
    // Save announcement fields
    setts.announcementActive = document.getElementById("web-announcement-active").checked;
    setts.announcementTitle = document.getElementById("web-announcement-title").value;
    setts.announcementMessage = document.getElementById("web-announcement-message").value;
    setts.announcementStyle = document.getElementById("web-announcement-style").value;
    setts.announcementButtonText = document.getElementById("web-announcement-button-text").value;
    setts.announcementButtonHash = document.getElementById("web-announcement-button-hash").value;
    
    setLocal("promopulse_settings", setts);
    addSecurityLog("Website Control Update", "success", "Updated screen parameters, Hero copy, announcements, and contact addresses.");
    alert("✨ Success: Homepage variables, announcement banners, and visible sections saved! Your changes are live instantly.");
}

// SECTION 3: SERVICES CATALOG SECTION
function renderServicesList() {
    const list = getLocal("promopulse_growth_packs", []);
    const dest = document.getElementById("services-grid-list");
    if (dest) {
        if (list.length === 0) {
            dest.innerHTML = `<span class="col-span-full italic text-xs text-slate-500">No promo offerings listed. Add some.</span>`;
            return;
        }
        dest.innerHTML = list.map(ser => `
            <div class="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4">
                <div class="space-y-1 text-left">
                    <span class="text-[9px] font-mono uppercase bg-cyan-450/10 text-cyan-400 border border-cyan-455/20 px-2 py-0.5 rounded-md font-extrabold tracking-wider inline-block">${ser.category}</span>
                    <h4 class="text-sm font-bold text-white mt-1.5">${ser.title}</h4>
                    <p class="text-xs text-slate-400 mt-2 line-clamp-3 leading-normal">${ser.description}</p>
                </div>
                <div class="flex items-center justify-between text-xs font-mono font-bold border-t border-slate-800/80 pt-3">
                    <div class="flex flex-col text-left">
                        <span class="text-[8px] text-slate-500 uppercase leading-none">Upgrade:</span>
                        <span class="text-white text-xs mt-0.5">${Number(ser.priceUpgradeUgx).toLocaleString()} UGX</span>
                    </div>
                    <div class="flex flex-col text-left">
                        <span class="text-[8px] text-slate-500 uppercase leading-none">VIP spot:</span>
                        <span class="text-cyan-400 text-xs mt-0.5">${Number(ser.priceVipUgx).toLocaleString()} UGX</span>
                    </div>
                </div>
                <div class="flex gap-2 pt-1 border-t border-slate-950">
                    <button onclick='editServiceItem("${ser.id}")' class="flex-1 py-1.5 bg-[#1e293b] text-slate-300 font-bold hover:text-white rounded-lg text-[10px] uppercase">Edit</button>
                    <button onclick='deleteServiceItem("${ser.id}")' class="px-2.5 py-1.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-[10px] uppercase">Delete</button>
                </div>
            </div>
        `).join("");
    }
}

function openServiceForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Create Promo service Offering</h4>
        <form onsubmit="handleSaveService(event)" class="space-y-3.5 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Offer Title</label>
                <input type="text" id="serv-title" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Category Section</label>
                <select id="serv-category" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                    <option value="boosting">Boosting</option>
                    <option value="creative">Creative Studio</option>
                    <option value="development">Development</option>
                    <option value="products">Products</option>
                    <option value="ideas">Ideas</option>
                    <option value="growth">Growth Hub</option>
                    <option value="community">Community Impact</option>
                </select>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Features Checklist (comma separated)</label>
                <textarea id="serv-features" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" placeholder="e.g., WhatsApp direct, analytic logs"></textarea>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Brief Pitch</label>
                <textarea id="serv-desc" rows="3" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required></textarea>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Upgrade price (UGX)</label>
                    <input type="number" id="serv-upgrade" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">VIP spot premium (UGX)</label>
                    <input type="number" id="serv-vip" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
            </div>
            <div class="flex justify-end gap-3.5 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-cyan-500 rounded-xl text-slate-950 font-bold font-sans">Save Service</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSaveService(event) {
    event.preventDefault();
    const id = event.target.dataset.id || "srv-" + Date.now();
    const list = getLocal("promopulse_growth_packs", []);
    const isEdit = list.findIndex(item => item.id === id);

    const newItem = {
        id,
        title: document.getElementById("serv-title").value,
        category: document.getElementById("serv-category").value,
        description: document.getElementById("serv-desc").value,
        features: document.getElementById("serv-features").value.split(",").map(t => t.trim()).filter(Boolean),
        priceUpgradeUgx: Number(document.getElementById("serv-upgrade").value),
        priceVipUgx: Number(document.getElementById("serv-vip").value),
        createdAt: isEdit > -1 ? list[isEdit].createdAt : new Date().toISOString()
    };

    if (isEdit > -1) {
        list[isEdit] = newItem;
        addSecurityLog("Modify catalog offering", "success", `Updated information block for: ${newItem.title}`);
    } else {
        list.unshift(newItem);
        addSecurityLog("Publish catalog offering", "success", `Published promotion service asset: ${newItem.title}`);
    }

    setLocal("promopulse_growth_packs", list);
    closeDialog();
    renderServicesList();
}

function editServiceItem(id) {
    openServiceForm();
    const list = getLocal("promopulse_growth_packs", []);
    const data = list.find(s => s.id === id);
    if (data) {
        document.getElementById("serv-title").value = data.title;
        document.getElementById("serv-category").value = data.category;
        document.getElementById("serv-desc").value = data.description;
        document.getElementById("serv-features").value = data.features.join(", ");
        document.getElementById("serv-upgrade").value = data.priceUpgradeUgx;
        document.getElementById("serv-vip").value = data.priceVipUgx;
        const form = document.querySelector("dialog form");
        if (form) form.dataset.id = id;
    }
}

function deleteServiceItem(id) {
    if (!confirm("Are you sure you want to delete this promotional service catalog?")) return;
    const list = getLocal("promopulse_growth_packs", []);
    const updated = list.filter(item => item.id !== id);
    setLocal("promopulse_growth_packs", updated);
    addSecurityLog("Delete catalog item", "warning", `Deleted catalog code index: ${id}`);
    renderServicesList();
}

// SECTION 4: DEVELOPMENT PLANS MANAGER
function renderDevPlans() {
    const list = getLocal("promopulse_development_plans", [
        { id: "dev-plan-1", title: "Landing Page Package", type: "website", priceRange: "150,000 – 300,000", timeline: "3-5 Days" },
        { id: "dev-plan-2", title: "E-Commerce custom shop", type: "website", priceRange: "400,000 – 900,000", timeline: "7-14 Days" },
        { id: "dev-plan-3", title: "Corporate agency portal", type: "app", priceRange: "600,000 – 1,500,000", timeline: "10-20 Days" }
    ]);
    const dest = document.getElementById("dev-plans-grid-list");
    if (dest) {
        dest.innerHTML = list.map(item => `
            <div class="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4">
                <div class="space-y-1 text-left">
                    <span class="text-[9px] font-mono bg-indigo-505 bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-520/20 inline-block uppercase font-bold">${item.type}</span>
                    <h4 class="text-sm font-bold text-white mt-1.5">${item.title}</h4>
                    <p class="text-xs text-slate-400 mt-2">Price Estimate: <span class="text-indigo-400">${item.priceRange} UGX</span></p>
                    <p class="text-xs text-slate-400">Timeline: <span class="text-slate-205 text-white font-mono font-semibold">${item.timeline}</span></p>
                </div>
                <button onclick='deleteDevPlan("${item.id}")' class="w-full py-2 bg-red-520/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-[10px] font-bold uppercase transition">Remove plan</button>
            </div>
        `).join("");
    }
}

function openDevPlanForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Create Web/App Development Package</h4>
        <form onsubmit="handleSaveDevPlan(event)" class="space-y-4 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Package Title</label>
                <input type="text" id="dev-title" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Package Category</label>
                <select id="dev-type" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                    <option value="website">Website plan</option>
                    <option value="app">Mobile App project</option>
                    <option value="saas">SaaS modular kit</option>
                </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Price Estimate Range (UGX)</label>
                    <input type="text" id="dev-price" placeholder="e.g., 200,000 - 500,000" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Delivery Timeline</label>
                    <input type="text" id="dev-timeline" placeholder="e.g., 5-7 Days" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold font-sans">Save plan</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSaveDevPlan(event) {
    event.preventDefault();
    const list = getLocal("promopulse_development_plans", [
        { id: "dev-plan-1", title: "Landing Page Package", type: "website", priceRange: "150,000 – 300,000", timeline: "3-5 Days" },
        { id: "dev-plan-2", title: "E-Commerce custom shop", type: "website", priceRange: "400,000 – 900,000", timeline: "7-14 Days" },
        { id: "dev-plan-3", title: "Corporate agency portal", type: "app", priceRange: "600,000 – 1,500,000", timeline: "10-20 Days" }
    ]);
    const newItem = {
        id: "dev-plan-" + Date.now(),
        title: document.getElementById("dev-title").value,
        type: document.getElementById("dev-type").value,
        priceRange: document.getElementById("dev-price").value,
        timeline: document.getElementById("dev-timeline").value
    };
    list.unshift(newItem);
    setLocal("promopulse_development_plans", list);
    addSecurityLog("Create development plan", "success", `Added new software creation package: ${newItem.title}`);
    closeDialog();
    renderDevPlans();
}

function deleteDevPlan(id) {
    if (!confirm("Remove this plan?")) return;
    const list = getLocal("promopulse_development_plans", []);
    const updated = list.filter(item => item.id !== id);
    setLocal("promopulse_development_plans", updated);
    addSecurityLog("Delete development plan", "warning", `Removed package item code: ${id}`);
    renderDevPlans();
}

// SECTION 5: READY-MADE PRODUCT MANAGER
function renderProducts() {
    const list = getLocal("promopulse_products", []);
    const dest = document.getElementById("products-grid-list");
    if (dest) {
        if (list.length === 0) {
            dest.innerHTML = `<span class="col-span-full italic text-xs text-slate-500">No ready products listed.</span>`;
            return;
        }
        dest.innerHTML = list.map(p => {
            let statusBadge = "bg-green-500/10 text-green-450 border border-green-500/20";
            if (p.availability === 'sold') statusBadge = "bg-red-500/10 text-red-500 border-red-500/20";
            if (p.availability === 'limited') statusBadge = "bg-amber-500/10 text-amber-500 border-amber-500/20";
            return `
                <div class="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4">
                    <div class="space-y-1.5 text-left">
                        <div class="flex items-center justify-between">
                            <span class="text-[9px] font-mono px-2 py-0.5 rounded uppercase font-bold text-white bg-slate-800">${p.type}</span>
                            <span class="text-[8px] font-mono px-2 py-0.5 rounded uppercase font-bold tracking-wider ${statusBadge}">${p.availability || 'available'}</span>
                        </div>
                        <h4 class="text-sm font-bold text-white mt-2">${p.title}</h4>
                        <p class="text-[11px] text-slate-450 text-slate-400 mt-1 line-clamp-3 leading-normal">${p.description}</p>
                        <p class="text-xs text-white font-mono font-bold mt-2 pt-1 border-t border-slate-950">Price: <span class="text-cyan-400">${p.priceRange} UGX</span></p>
                    </div>
                    <div class="flex gap-2">
                        <button onclick='editProductNode("${p.id}")' class="flex-1 py-1.5 bg-[#1e293b] text-slate-350 hover:text-white rounded-lg text-[10px] uppercase font-bold">Edit</button>
                        <button onclick='deleteProductNode("${p.id}")' class="px-2 py-1.5 bg-red-500/10 text-red-505 hover:bg-red-500 hover:text-white rounded-lg text-[10px] uppercase font-bold">Delete</button>
                    </div>
                </div>
            `;
        }).join("");
    }
}

function openProductForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">List Pre-Built Digital Product</h4>
        <form onsubmit="handleSaveProduct(event)" class="space-y-4 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Product Name</label>
                <input type="text" id="prod-title" class="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Product Class Type</label>
                    <select id="prod-type" class="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                        <option value="website">Standalone Website</option>
                        <option value="app">Mobile App</option>
                        <option value="template">Tailwind template</option>
                        <option value="saas-kit">SaaS starter pack</option>
                    </select>
                </div>
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Availability status</label>
                    <select id="prod-availability" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                        <option value="available">Available Mode</option>
                        <option value="limited">Limited Quantity</option>
                        <option value="sold">Sold Out</option>
                    </select>
                </div>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Pricing Range (UGX)</label>
                <input type="text" id="prod-price" placeholder="e.g., 100,000 - 200,000" class="w-full bg-slate-955 bg-slate-950 border border-slate-805 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Description Pitch</label>
                <textarea id="prod-desc" rows="3" class="w-full bg-slate-955 bg-slate-950 border border-slate-805 rounded-xl px-4 py-2 text-xs text-white" required></textarea>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">External Demo link</label>
                <input type="url" id="prod-demo" placeholder="https://..." class="w-full bg-slate-955 bg-slate-950 border border-slate-805 rounded-xl px-4 py-2 text-xs text-white">
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-white font-bold font-sans">Save Product</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSaveProduct(event) {
    event.preventDefault();
    const id = event.target.dataset.id || "prod-" + Date.now();
    const list = getLocal("promopulse_products", []);
    const isEdit = list.findIndex(p => p.id === id);

    const newItem = {
        id,
        title: document.getElementById("prod-title").value,
        type: document.getElementById("prod-type").value,
        availability: document.getElementById("prod-availability").value,
        priceRange: document.getElementById("prod-price").value,
        description: document.getElementById("prod-desc").value,
        demoUrl: document.getElementById("prod-demo").value || undefined,
        createdAt: isEdit > -1 ? list[isEdit].createdAt : new Date().toISOString()
    };

    if (isEdit > -1) {
        list[isEdit] = newItem;
        addSecurityLog("Modify product listing", "success", `Updated product files for: ${newItem.title}`);
    } else {
        list.unshift(newItem);
        addSecurityLog("Publish pre-built product", "success", `Released dynamic platform product resource: ${newItem.title}`);
    }

    setLocal("promopulse_products", list);
    closeDialog();
    renderProducts();
}

function editProductNode(id) {
    openProductForm();
    const list = getLocal("promopulse_products", []);
    const data = list.find(p => p.id === id);
    if (data) {
        document.getElementById("prod-title").value = data.title;
        document.getElementById("prod-type").value = data.type;
        document.getElementById("prod-availability").value = data.availability || "available";
        document.getElementById("prod-price").value = data.priceRange;
        document.getElementById("prod-desc").value = data.description;
        document.getElementById("prod-demo").value = data.demoUrl || "";
        const form = document.querySelector("dialog form");
        if (form) form.dataset.id = id;
    }
}

function deleteProductNode(id) {
    if (!confirm("Are you sure you want to delete this product listing?")) return;
    const list = getLocal("promopulse_products", []);
    const updated = list.filter(p => p.id !== id);
    setLocal("promopulse_products", updated);
    addSecurityLog("Delete product listing", "warning", `Permanently removed product reference resource: ${id}`);
    renderProducts();
}

// SECTION 5.5: PREMIUM POSTERS MANAGER
const DEFAULT_POSTER_PRODUCTS = [
  {
    id: "poster-hunter",
    image: "/prod_hunter.jpg",
    title: "Unfriendly Hunter Gym Poster",
    description: "High-octane motivational gym poster featuring muscular high-definition layout guidelines.",
    priceUgx: 15000,
    status: "Trending",
    badge: "Trending",
    createdAt: "2026-06-22T08:00:00Z"
  },
  {
    id: "poster-roses",
    image: "/prod_roses.jpg",
    title: "Luxurious Ciara Blue Roses Template",
    description: "Elegant deep royal blue rose floral bouquet concept layout with customizable thank-you print cards.",
    priceUgx: 10000,
    status: "Premium",
    badge: "Premium",
    createdAt: "2026-06-22T07:45:00Z"
  },
  {
    id: "poster-dvs",
    image: "/prod_dvs.jpg",
    title: "Digital Vision Studio Tech Header",
    description: "Futuristic high-end metallic shield logo presenting camera lens and vector curves overlay layers.",
    priceUgx: 25000,
    status: "Customizable",
    badge: "New",
    createdAt: "2026-06-22T07:30:00Z"
  },
  {
    id: "poster-jeyro",
    image: "/prod_jeyro.jpg",
    title: "Jeyro - Dynamic Storytelling Flyer",
    description: "Aesthetic lofi text-focused storytelling mobile template design with realistic background photo.",
    priceUgx: 8000,
    status: "Available",
    badge: "New",
    createdAt: "2026-06-22T07:15:00Z"
  },
  {
    id: "poster-promopulse",
    image: "/prod_promopulse.jpg",
    title: "PromoPulse Pro Cinematic Blueprint",
    description: "Sleek modern 3D circular orb template with cosmic blue highlights for agencies and tech platforms.",
    priceUgx: 18000,
    status: "Trending",
    badge: "Trending",
    createdAt: "2026-06-22T07:00:00Z"
  },
  {
    id: "poster-teenfilms",
    image: "/prod_teenfilms.jpg",
    title: "Teenfilms Gold Metallic Banner",
    description: "Clean rustic bronze plate branding plaque with cinema typography highlights.",
    priceUgx: 12000,
    status: "Customizable",
    badge: "Premium",
    createdAt: "2026-06-22T06:45:00Z"
  },
  {
    id: "poster-thunder",
    image: "/prod_thunder.jpg",
    title: "Red Thunder Neon Emblem",
    description: "Aggressive steel camera eye outline combined with dynamic red neon bolt for gaming creators.",
    priceUgx: 7000,
    status: "Available",
    badge: "New",
    createdAt: "2026-06-22T06:30:00Z"
  }
];

function renderPosters() {
    const list = getLocal("promopulse_posters", DEFAULT_POSTER_PRODUCTS);
    const dest = document.getElementById("posters-grid-list");
    if (dest) {
        if (list.length === 0) {
            dest.innerHTML = `<span class="col-span-full italic text-xs text-slate-500">No poster products registered. Add one below.</span>`;
            return;
        }
        dest.innerHTML = list.map(item => `
            <div class="p-4 bg-[#0b1324] border border-slate-850 rounded-2xl flex flex-col justify-between space-y-4">
                <div class="space-y-3">
                    <div class="relative aspect-[3/4] rounded-lg overflow-hidden bg-slate-950">
                        <img src="${item.image}" class="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ${item.badge ? `<span class="absolute top-2 left-2 text-[8px] font-mono font-black bg-pink-500 text-slate-950 px-1.5 py-0.5 rounded uppercase">★ ${item.badge}</span>` : ''}
                        <span class="absolute bottom-2 left-2 text-[8px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded font-bold">${item.status}</span>
                    </div>
                    <div class="space-y-1 text-left">
                        <div class="flex justify-between items-start gap-1">
                            <h4 class="text-xs font-bold text-slate-100">${item.title}</h4>
                            <span class="text-[10px] font-mono text-pink-400 font-extrabold whitespace-nowrap shrink-0">${item.priceUgx.toLocaleString()} UGX</span>
                        </div>
                        <p class="text-[10px] text-slate-400 font-sans line-clamp-2">${item.description}</p>
                    </div>
                </div>
                <div class="flex gap-2 pt-2 border-t border-slate-800/40">
                    <button onclick="editPosterNode('${item.id}')" class="flex-1 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-lg text-[10px] uppercase font-bold">Edit</button>
                    <button onclick="deletePosterNode('${item.id}')" class="px-3 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg text-[10px] uppercase font-bold">Delete</button>
                </div>
            </div>
        `).join("");
    }
}

function openPosterForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Modify Poster Design Product</h4>
        <form onsubmit="handleSavePoster(event)" class="space-y-4 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Poster Name / Title</label>
                <input type="text" id="post-title" class="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Poster Image preview path (e.g. /prod_hunter.jpg)</label>
                <input type="text" id="post-image" placeholder="/prod_hunter.jpg" class="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Class Status / Action</label>
                    <select id="post-status" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                        <option value="Available">Available</option>
                        <option value="Trending">Trending</option>
                        <option value="Premium">Premium</option>
                        <option value="Customizable">Customizable</option>
                    </select>
                </div>
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Overlay Badge Tag</label>
                    <select id="post-badge" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                        <option value="">No Special Badge</option>
                        <option value="Trending">Trending Tag</option>
                        <option value="Premium">Premium Tag</option>
                        <option value="New">New Tag</option>
                    </select>
                </div>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Cost Price (UGX)</label>
                <input type="number" id="post-price" placeholder="15000" class="w-full bg-slate-950 border border-slate-805 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Short Description (Max 1 Line)</label>
                <input type="text" id="post-desc" placeholder="High-octane promotional graphics..." class="w-full bg-slate-950 border border-slate-805 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-pink-500 hover:bg-pink-400 rounded-xl text-slate-950 font-black font-sans uppercase">Save Poster</button>
            </div>
        </form>
    `;
    dialog.showModal();
    if (window.lucide) {
        lucide.createIcons();
    }
}

function handleSavePoster(event) {
    event.preventDefault();
    const id = event.target.dataset.id || "poster-" + Date.now();
    const list = getLocal("promopulse_posters", DEFAULT_POSTER_PRODUCTS);
    const isEdit = list.findIndex(p => p.id === id);

    const newItem = {
        id,
        title: document.getElementById("post-title").value,
        image: document.getElementById("post-image").value,
        status: document.getElementById("post-status").value,
        badge: document.getElementById("post-badge").value || undefined,
        priceUgx: parseInt(document.getElementById("post-price").value),
        description: document.getElementById("post-desc").value,
        createdAt: isEdit > -1 ? list[isEdit].createdAt : new Date().toISOString()
    };

    if (isEdit > -1) {
        list[isEdit] = newItem;
        addSecurityLog("Modify Poster", "success", `Updated design file attributes for: ${newItem.title}`);
    } else {
        list.unshift(newItem);
        addSecurityLog("Publish Poster", "success", `Released new poster catalog item: ${newItem.title}`);
    }

    setLocal("promopulse_posters", list);
    closeDialog();
    renderPosters();
}

function editPosterNode(id) {
    openPosterForm();
    const list = getLocal("promopulse_posters", DEFAULT_POSTER_PRODUCTS);
    const data = list.find(p => p.id === id);
    if (data) {
        document.getElementById("post-title").value = data.title;
        document.getElementById("post-image").value = data.image;
        document.getElementById("post-status").value = data.status || "Available";
        document.getElementById("post-badge").value = data.badge || "";
        document.getElementById("post-price").value = data.priceUgx;
        document.getElementById("post-desc").value = data.description;
        const form = document.querySelector("dialog form");
        if (form) form.dataset.id = id;
    }
}

function deletePosterNode(id) {
    if (!confirm("Are you sure you want to permanently delete this poster design product?")) return;
    const list = getLocal("promopulse_posters", DEFAULT_POSTER_PRODUCTS);
    const updated = list.filter(p => p.id !== id);
    setLocal("promopulse_posters", updated);
    addSecurityLog("Delete Poster Product", "warning", `Permanently removed poster product configuration resource: ${id}`);
    renderPosters();
}

// SECTION 6: IDEAS MARKETPLACE
function renderIdeas() {
    const list = getLocal("promopulse_ideas", []);
    const dest = document.getElementById("ideas-grid-list");
    if (dest) {
        if (list.length === 0) {
            dest.innerHTML = `<span class="col-span-full italic text-xs text-slate-500">No ideas listed. Add some.</span>`;
            return;
        }
        dest.innerHTML = list.map(i => `
            <div class="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4">
                <div class="space-y-1.5 text-left">
                    <span class="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 inline-block uppercase font-bold">${i.category}</span>
                    <h4 class="text-sm font-bold text-white mt-1.5">${i.title}</h4>
                    <p class="text-xs text-slate-400 mt-2 line-clamp-3 leading-normal">${i.description}</p>
                    <div class="border-t border-slate-950 mt-3 pt-2 text-[10px] font-mono text-slate-500 space-y-1">
                        <p>Idea only: <span class="text-white">${i.priceOnly} UGX</span></p>
                        <p>Idea + Design: <span class="text-white">${i.priceUi} UGX</span></p>
                    </div>
                </div>
                <button onclick='deleteIdeaNode("${i.id}")' class="w-full py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-[10px] font-bold uppercase transition">Remove Idea</button>
            </div>
        `).join("");
    }
}

function openIdeaForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Incorporate Startup Business Idea</h4>
        <form onsubmit="handleSaveIdea(event)" class="space-y-4 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Idea Concept Title</label>
                <input type="text" id="idea-title" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Class niche</label>
                <select id="idea-category" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                    <option value="startup">Tech Startup blueprint</option>
                    <option value="app-concept">Pre-designed Mobile concept</option>
                    <option value="business-system">Local Business franchise</option>
                </select>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Description narrative</label>
                <textarea id="idea-desc" rows="3" class="w-full bg-slate-955 bg-slate-950 border border-slate-805 rounded-xl px-4 py-2 text-xs text-white" required></textarea>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Idea Document price (UGX)</label>
                    <input type="text" id="idea-price-only" placeholder="e.g., 20,000" class="w-full bg-slate-950 border border-slate-800 id rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Plan + Design price (UGX)</label>
                    <input type="text" id="idea-price-ui" placeholder="e.g., 60,000" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-cyan-500 rounded-xl text-slate-955 font-bold font-sans">Commit Startup Idea</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSaveIdea(event) {
    event.preventDefault();
    const list = getLocal("promopulse_ideas", []);
    const newItem = {
        id: "idea-" + Date.now(),
        title: document.getElementById("idea-title").value,
        category: document.getElementById("idea-category").value,
        description: document.getElementById("idea-desc").value,
        priceOnly: document.getElementById("idea-price-only").value,
        priceUi: document.getElementById("idea-price-ui").value,
        priceFull: "150,000",
        isFeatured: true,
        createdAt: new Date().toISOString()
    };
    list.unshift(newItem);
    setLocal("promopulse_ideas", list);
    addSecurityLog("Listed Startup idea", "success", `Committed startup digital idea: ${newItem.title}`);
    closeDialog();
    renderIdeas();
}

function deleteIdeaNode(id) {
    if (!confirm("Are you sure you want to delete this business idea concept?")) return;
    const list = getLocal("promopulse_ideas", []);
    const updated = list.filter(i => i.id !== id);
    setLocal("promopulse_ideas", updated);
    addSecurityLog("Delete Idea concept", "warning", `Removed startup file: ${id}`);
    renderIdeas();
}

// SECTION 7: COMMUNITY IMPACT MANAGER
function renderCommunityCases() {
    const list = getLocal("promopulse_community_impact_cases", [
        { id: "case-1", title: "Katwe Disability Wheelchairs Campaign", type: "disability", status: "active", progress: "Ongoing aid distribution" },
        { id: "case-2", title: "Street kids shelter project", type: "street-kids", status: "pending", progress: "Securing basic food rations" }
    ]);
    const dest = document.getElementById("community-impact-grid");
    if (dest) {
        dest.innerHTML = list.map(c => {
            let badgeStyle = "bg-green-500/10 text-green-450 border border-green-500/20";
            if (c.status === 'pending') badgeStyle = "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20";
            return `
                <div class="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4">
                    <div class="space-y-1.5 text-left">
                        <div class="flex items-center justify-between">
                            <span class="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1e293b] text-slate-350 inline-block uppercase font-bold">${c.type}</span>
                            <span class="text-[8px] font-mono px-2 py-0.5 rounded uppercase font-bold tracking-wider ${badgeStyle}">${c.status}</span>
                        </div>
                        <h4 class="text-sm font-bold text-white mt-1.5">${c.title}</h4>
                        <p class="text-xs text-slate-400 mt-2">Latest Action: <span class="text-white">${c.progress}</span></p>
                    </div>
                    <div class="flex gap-2 font-mono">
                        <button onclick='updateCaseStatus("${c.id}", "completed")' class="flex-1 py-1.5 bg-[#172554] text-cyan-400 hover:text-white rounded-lg text-[9px] uppercase font-bold">Mark Completed</button>
                        <button onclick='deleteCaseNode("${c.id}")' class="px-2 py-1.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-[9px] uppercase font-bold">Remove</button>
                    </div>
                </div>
            `;
        }).join("");
    }
}

function openImpactForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Document Community Case file</h4>
        <form onsubmit="handleSaveCase(event)" class="space-y-4 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Case/Campaign Title</label>
                <input type="text" id="case-title" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Niche focus</label>
                <select id="case-type" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                    <option value="street-kids">Street kids support</option>
                    <option value="disability">Disability support case</option>
                    <option value="campaign">Community Campaign mobilization</option>
                </select>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Action Narrative progress</label>
                <input type="text" id="case-progress" placeholder="e.g., Food distribution ongoing..." class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-rose-600 hover:bg-rose-500 rounded-xl text-white font-sans font-bold">Save Case File</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSaveCase(event) {
    event.preventDefault();
    const list = getLocal("promopulse_community_impact_cases", [
        { id: "case-1", title: "Katwe Disability Wheelchairs Campaign", type: "disability", status: "active", progress: "Ongoing aid distribution" },
        { id: "case-2", title: "Street kids shelter project", type: "street-kids", status: "pending", progress: "Securing basic food rations" }
    ]);
    const newItem = {
        id: "case-" + Date.now(),
        title: document.getElementById("case-title").value,
        type: document.getElementById("case-type").value,
        status: "active",
        progress: document.getElementById("case-progress").value
    };
    list.unshift(newItem);
    setLocal("promopulse_community_impact_cases", list);
    addSecurityLog("Document Case Project", "success", `Added help support campaign case: ${newItem.title}`);
    closeDialog();
    renderCommunityCases();
}

function updateCaseStatus(id, stat) {
    const list = getLocal("promopulse_community_impact_cases", []);
    const updated = list.map(c => c.id === id ? { ...c, status: stat } : c);
    setLocal("promopulse_community_impact_cases", updated);
    addSecurityLog("Update Help case status", "success", `Marked support case status: ${stat}`);
    renderCommunityCases();
}

function deleteCaseNode(id) {
    if (!confirm("Remove case?")) return;
    const list = getLocal("promopulse_community_impact_cases", []);
    const updated = list.filter(c => c.id !== id);
    setLocal("promopulse_community_impact_cases", updated);
    addSecurityLog("Deleted Case incident", "warning", `Deleted case records index: ${id}`);
    renderCommunityCases();
}

// SECTION 8: COMMUNITY GROUP INVITATIONS
function loadCommunityGroupPanel() {
    const setts = getLocal("promopulse_settings", {});
    document.getElementById("group-invite-link").value = setts.whatsappGroupLink || "https://chat.whatsapp.com/mock-ug-hub";
    document.getElementById("group-welcome-text").value = setts.whatsappGroupWelcome || "Welcome to PromoPulse Pro priority promotions channels inside Kampala region.";

    const volunteers = getLocal("promopulse_volunteers", [
        { id: "vol-1", name: "Mukasa Peter", phone: "0755102948", focus: "Disability assistance" },
        { id: "vol-2", name: "Namubiru Joyce", phone: "0788210349", focus: "Street rehabilitation" }
    ]);
    const list = document.getElementById("community-volunteers-list");
    if (list) {
        list.innerHTML = volunteers.map(v => `
            <div class="p-3 bg-slate-950/40 rounded-xl text-left border border-slate-900 flex justify-between items-center text-xs">
                <div>
                    <span class="font-bold text-slate-100">${v.name}</span>
                    <p class="text-[10px] text-slate-450 text-slate-400 mt-1 font-mono">Channel: ${v.phone} • Interest: ${v.focus}</p>
                </div>
                <span class="px-2 py-0.5 rounded font-mono text-[8px] bg-cyan-400/5 text-cyan-404 text-cyan-400 border border-cyan-400/10 font-bold">VOLUNTEER REQUEST</span>
            </div>
        `).join("");
    }
}

function saveCommunityGroupControls() {
    const setts = getLocal("promopulse_settings", {});
    setts.whatsappGroupLink = document.getElementById("group-invite-link").value;
    setts.whatsappGroupWelcome = document.getElementById("group-welcome-text").value;
    setLocal("promopulse_settings", setts);
    addSecurityLog("Update Outreach settings", "success", "Updated official community groups coordinates and welcome bulletins.");
    alert("📢 Group rules updated successfully!");
}

function clearVolunteerApplicationsLog() {
    if (!confirm("Clear logs?")) return;
    setLocal("promopulse_volunteers", []);
    addSecurityLog("Outreach Logs Purged", "warning", "Cleared registered digital volunteer application coordinates.");
    loadCommunityGroupPanel();
}

// SECTION 9: ADS CAMPAIGN MANAGER
let activeAdFilter = "all";

function filterAds(f) {
    activeAdFilter = f;
    renderAds();
}

function renderAds() {
    const list = getLocal("promopulse_ads", []);
    const dest = document.getElementById("ads-grid-list");
    if (dest) {
        let filtered = list;
        if (activeAdFilter === 'active') filtered = list.filter(a => a.status === 'active');
        if (activeAdFilter === 'pending') filtered = list.filter(a => a.status === 'pending');

        if (filtered.length === 0) {
            dest.innerHTML = `<span class="col-span-full italic text-xs text-slate-500">No ads under criteria matches.</span>`;
            return;
        }

        dest.innerHTML = filtered.map(ad => {
            let planColor = "bg-slate-800 text-slate-300";
            if (ad.plan === 'vip') planColor = "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-400 border border-cyan-500/30";
            if (ad.plan === 'premium') planColor = "bg-red-500/10 text-red-400 border border-red-500/20";
            return `
                <div class="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4">
                    <div class="space-y-1.5 text-left">
                        <div class="flex items-center justify-between">
                            <span class="text-[9px] font-mono px-2 py-0.5 rounded font-extrabold uppercase tracking-wider ${planColor}">${ad.plan} spots</span>
                            <span class="text-[8px] font-mono font-bold uppercase text-white bg-slate-800 px-1.5 py-0.5 rounded">${ad.status}</span>
                        </div>
                        <h4 class="text-sm font-bold text-white mt-1.5 line-clamp-1">${ad.title}</h4>
                        <p class="text-[11px] text-slate-450 text-slate-400 line-clamp-3 leading-normal">${ad.description}</p>
                        <div class="border-t border-slate-950 pt-2 flex justify-between items-center font-mono text-[9px] text-slate-500">
                            <span>Views: <b class="text-white">${ad.views || 0}</b></span>
                            <span>Clicks: <b class="text-white">${ad.clicks || 0}</b></span>
                            <span>Phone: <b class="text-cyan-400">${ad.contactPhone || 'No PIN'}</b></span>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        ${ad.status === 'pending' ? `<button onclick='activatePendingAd("${ad.id}")' class="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[9px] font-bold uppercase transition">Approve Ad</button>` : ""}
                        <button onclick='deleteAdCampItem("${ad.id}")' class="w-20.5 px-3 py-1.5 bg-red-500/10 text-red-505 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-[10px] uppercase font-bold transition">Delete</button>
                    </div>
                </div>
            `;
        }).join("");
    }
}

function openAdForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Inject Promo Ad Spot Campaign</h4>
        <form onsubmit="handleSaveAd(event)" class="space-y-3.5 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Ad headline Pitch</label>
                <input type="text" id="ad-title" placeholder="💎 BETA ODDS UG..." class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white font-bold" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Content summary description</label>
                <textarea id="ad-desc" rows="3" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required></textarea>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Ad layout Style</label>
                    <select id="ad-type" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                        <option value="link">Direct URL banner (link)</option>
                        <option value="image">Graphic visual ad (image)</option>
                        <option value="video">Embedded cyber video (video)</option>
                        <option value="text">Static text script (text)</option>
                    </select>
                </div>
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Promotion Tier Spot</label>
                    <select id="ad-plan" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                        <option value="basic">Standard Basic (1,000 UGX)</option>
                        <option value="growth">Growth boost (2,000 UGX)</option>
                        <option value="premium">Premium premium (3,000 UGX)</option>
                        <option value="vip">💎 Global VIP (5,000 UGX)</option>
                    </select>
                </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">Destination target Link</label>
                    <input type="url" id="ad-url" placeholder="https://t.me/..." class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
                <div class="space-y-1">
                    <label class="text-[9px] uppercase font-mono text-slate-400">WhatsApp contacts number</label>
                    <input type="text" id="ad-phone" placeholder="256766051929" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
                </div>
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-cyan-450 bg-cyan-400 rounded-xl text-slate-950 font-bold font-sans">Deploy campaign</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSaveAd(event) {
    event.preventDefault();
    const list = getLocal("promopulse_ads", []);
    const newItem = {
        id: "ad-" + Date.now(),
        title: document.getElementById("ad-title").value,
        description: document.getElementById("ad-desc").value,
        type: document.getElementById("ad-type").value,
        plan: document.getElementById("ad-plan").value,
        url: document.getElementById("ad-url").value,
        contactPhone: document.getElementById("ad-phone").value,
        status: "active",
        clicks: 0,
        views: 0,
        createdAt: new Date().toISOString()
    };
    list.unshift(newItem);
    setLocal("promopulse_ads", list);
    addSecurityLog("Injected Ad spot", "success", `Deployed ad campaign: ${newItem.title}`);
    closeDialog();
    renderAds();
}

function activatePendingAd(id) {
    const list = getLocal("promopulse_ads", []);
    const updated = list.map(a => a.id === id ? { ...a, status: 'active' } : a);
    setLocal("promopulse_ads", updated);
    addSecurityLog("Ad checkout approved", "success", `Ad slot index validated and activated manually: ${id}`);
    renderAds();
}

function deleteAdCampItem(id) {
    if (!confirm("Are you sure you want to delete this ad?")) return;
    const list = getLocal("promopulse_ads", []);
    const updated = list.filter(a => a.id !== id);
    setLocal("promopulse_ads", updated);
    addSecurityLog("Delete Ad Campaign", "warning", `Permanently removed rotating promotion: ${id}`);
    renderAds();
}

// SECTION 10: ORDERS MANAGER
let currentOrdersFilter = "all";

function renderOrders(f = "all") {
    currentOrdersFilter = f;
    const list = getLocal("promopulse_orders", []);
    const rows = document.getElementById("orders-table-rows");
    
    if (rows) {
        let sorted = list;
        if (currentOrdersFilter === 'pending') {
            sorted = list.filter(o => o.status === 'pending');
        }

        if (sorted.length === 0) {
            rows.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-500 italic">No customer orders matching this layout category.</td></tr>`;
            return;
        }

        rows.innerHTML = sorted.map(o => {
            let statusBadge = "bg-green-500/10 text-green-450 text-green-400";
            if (o.status === 'pending') statusBadge = "bg-amber-500/10 text-amber-500 animate-pulse";
            if (o.status === 'rejected') statusBadge = "bg-red-500/10 text-red-500";
            return `
                <tr class="border-b border-slate-900 bg-slate-950/20 hover:bg-slate-900/30 transition-colors">
                    <td class="p-4 font-mono font-bold text-slate-350 text-slate-300 select-all">${o.id}</td>
                    <td class="p-4 text-slate-300">User ID: ${o.userId || 'admin-user'}</td>
                    <td class="p-4">
                        <span class="font-bold text-white block capitalize">${o.adTitle || 'Service plan checkout'}</span>
                        <span class="text-[9px] font-mono text-slate-450 text-indigo-400">Tier: ${o.plan || 'basic'} • ${o.adType || 'service'}</span>
                    </td>
                    <td class="p-4 font-mono text-white text-[11px] font-semibold">${(Number(o.priceUgx) || 0).toLocaleString()} UGX</td>
                    <td class="p-4"><span class="px-2 py-0.5 rounded-full font-mono text-[9px] font-bold ${statusBadge}">${o.status.toUpperCase()}</span></td>
                    <td class="p-4 flex gap-1.5 justify-center items-center h-full min-h-[50px]">
                        ${o.status === 'pending' ? `
                            <button onclick='handleOrderManualConfirmation("${o.id}", "approved")' class="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500 hover:text-slate-950 transition"><i data-lucide="check" class="w-3.5 h-3.5"></i></button>
                            <button onclick='handleOrderManualConfirmation("${o.id}", "rejected")' class="p-1.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
                        ` : `<span class="text-[9px] font-mono text-slate-500 italic uppercase">Processed</span>`}
                    </td>
                </tr>
            `;
        }).join("");
        lucide.createIcons();
    }
}

function handleOrderManualConfirmation(id, status) {
    const list = getLocal("promopulse_orders", []);
    const isEdit = list.findIndex(o => o.id === id);
    if (isEdit > -1) {
        list[isEdit].status = status;
        
        // Activate associated pending ad if approved
        if (status === 'approved') {
            const ads = getLocal("promopulse_ads", []);
            const adIndex = ads.findIndex(a => a.id === list[isEdit].adId);
            if (adIndex > -1) {
                ads[adIndex].status = "active";
                setLocal("promopulse_ads", ads);
            }
            
            // Add approved order revenue value totals
            const stats = getLocal("promopulse_analytics", { pageVisits: 14205, clicksCount: 2970, whatsappConversions: 843, revenueUgx: 18000 });
            stats.revenueUgx = (stats.revenueUgx || 18000) + (Number(list[isEdit].priceUgx) || 0);
            setLocal("promopulse_analytics", stats);
        }
        
        setLocal("promopulse_orders", list);
        addSecurityLog(status === 'approved' ? "Approve checkout payment" : "Reject checkout payment", "success", `Audited transactional records for reference: ${id} as: ${status}`);
        
        // Refresh views
        renderWorkspaceDashboard();
        renderOrders(currentOrdersFilter);
        if (activeTab === 'payments') renderPaymentsLedger();
    }
}

// SECTION 11: PAYMENTS MANUAL AUDITING LEDGER
function renderPaymentsLedger() {
    const list = getLocal("promopulse_orders", []);
    const pendings = list.filter(o => o.status === 'pending');
    const incoming = document.getElementById("momo-payments-incoming-flow");
    
    if (incoming) {
        if (pendings.length === 0) {
            incoming.innerHTML = `<span class="italic text-xs text-slate-500 block p-8 text-center border border-dashed border-slate-800 rounded-2xl">No manual checkout proofs incoming. All balances settled.</span>`;
            
            document.getElementById("stat-holds-count").innerText = "0";
            return;
        }

        incoming.innerHTML = pendings.map(o => `
            <div class="p-4 bg-slate-950/40 border border-slate-900 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
                <main class="space-y-1">
                    <span class="text-[9px] font-mono uppercase text-indigo-400 bg-indigo-505 bg-indigo-500/10 border border-indigo-520/20 px-2 py-0.5 rounded">MoMo Manual queue</span>
                    <h5 class="text-xs font-bold text-slate-100 mt-1">${o.adTitle}</h5>
                    <p class="text-[10px] text-slate-450 text-slate-400 font-mono">Channel: MTN/Airtel MoMo • Txn Ref: ${o.transactionId || 'No direct ID code'}</p>
                </main>
                <div class="flex items-center gap-3 self-stretch sm:self-auto justify-between border-t border-slate-950 sm:border-0 pt-2 sm:pt-0">
                    <span class="font-mono text-xs font-black text-white text-right">${(Number(o.priceUgx) || 0).toLocaleString()} UGX</span>
                    <button onclick='handleOrderManualConfirmation("${o.id}", "approved")' class="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 font-bold text-slate-950 hover:text-white rounded-lg text-[9px] uppercase transition cursor-pointer">Settle Confirm</button>
                </div>
            </div>
        `).join("");

        // Calculate MoMo account totals
        const approvals = list.filter(o => o.status === 'approved' || o.status === 'completed');
        const momoSum = approvals.reduce((sum, o) => sum + (Number(o.priceUgx) || 0), 18000);
        
        document.getElementById("stat-payments-approved-count").innerText = approvals.length;
        document.getElementById("stat-momo-volume-shs").innerText = momoSum.toLocaleString() + " UGX";
        document.getElementById("stat-holds-count").innerText = pendings.length;
    }
}

// SECTION 13: CUSTOMER TESTIMONIALS
function renderTestimonials() {
    const list = getLocal("promopulse_testimonials", [
        { id: "test-1", name: "Agaba Moses", review: "My telegram betting channel grew by 600 members inside 30 days. Perfect targeting tool in Uganda!", company: "Pulse Betting" },
        { id: "test-2", name: "Ahebwa Mercy", review: "The website landing page development was clean, lightning-fast, and integrated direct WhatsApp ordering seamlessly.", company: "BeautyCraft" }
    ]);
    const dest = document.getElementById("testimonials-grid-list");
    if (dest) {
        dest.innerHTML = list.map(item => `
            <div class="p-5 bg-slate-900 border border-slate-805 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                <main class="space-y-2">
                    <p class="text-xs text-slate-300 italic leading-relaxed">"${item.review}"</p>
                    <div>
                        <h4 class="text-xs font-sans font-bold text-white">${item.name}</h4>
                        <span class="text-[9px] text-slate-500 font-mono tracking-wider">${item.company}</span>
                    </div>
                </main>
                <button onclick='deleteTestimonialNode("${item.id}")' class="w-full py-1.5 border border-slate-850 hover:bg-red-500/10 text-slate-500 hover:text-red-500 rounded-lg text-[9px] font-mono leading-none transition">DELETE REVIEW</button>
            </div>
        `).join("");
    }
}

function openTestimonialForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Create Testimonial Card</h4>
        <form onsubmit="handleSaveTestimonial(event)" class="space-y-4 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Reviewer Name</label>
                <input type="text" id="test-name" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Establishment / Brand title</label>
                <input type="text" id="test-company" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Review Copy content</label>
                <textarea id="test-review" rows="3" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required></textarea>
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-sans font-bold">Save Review</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSaveTestimonial(event) {
    event.preventDefault();
    const list = getLocal("promopulse_testimonials", [
        { id: "test-1", name: "Agaba Moses", review: "My telegram betting channel grew by 600 members inside 30 days. Perfect targeting tool in Uganda!", company: "Pulse Betting" },
        { id: "test-2", name: "Ahebwa Mercy", review: "The website landing page development was clean, lightning-fast, and integrated direct WhatsApp ordering seamlessly.", company: "BeautyCraft" }
    ]);
    const newItem = {
        id: "test-" + Date.now(),
        name: document.getElementById("test-name").value,
        company: document.getElementById("test-company").value,
        review: document.getElementById("test-review").value
    };
    list.unshift(newItem);
    setLocal("promopulse_testimonials", list);
    addSecurityLog("Commit review testimonial", "success", `Published verified user testimonial for: ${newItem.name}`);
    closeDialog();
    renderTestimonials();
}

function deleteTestimonialNode(id) {
    if (!confirm("Are you sure?")) return;
    const list = getLocal("promopulse_testimonials", []);
    const updated = list.filter(t => t.id !== id);
    setLocal("promopulse_testimonials", updated);
    addSecurityLog("Deleted Customer feedback", "warning", `Removed database testimonial reference: ${id}`);
    renderTestimonials();
}

// SECTION 14: PORTFOLIO SHOWCASE
function renderPortfolio() {
    const list = getLocal("promopulse_portfolio", [
        { id: "port-1", title: "Sportspulse Uganda Platform", category: "App Demos", link: "https://sportspulse.co" },
        { id: "port-2", title: "Zola E-commerce store", category: "Websites", link: "https://zola.co" }
    ]);
    const dest = document.getElementById("portfolio-grid-list");
    if (dest) {
        dest.innerHTML = list.map(item => `
            <div class="p-5 bg-slate-900 border border-slate-805 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                <main class="space-y-1.5">
                    <span class="text-[9px] font-mono px-2 py-0.5 rounded-md bg-[#1e293b] text-slate-350 inline-block uppercase font-bold text-center">${item.category}</span>
                    <h4 class="text-sm font-bold text-white mt-1">${item.title}</h4>
                    <p class="text-[10px] text-slate-500 font-mono whitespace-nowrap overflow-hidden text-ellipsis">${item.link}</p>
                </main>
                <button onclick='deletePortfolioNode("${item.id}")' class="w-full py-1.5 border border-slate-850 hover:bg-red-500/10 text-slate-500 hover:text-red-500 rounded-lg text-[9px] font-mono uppercase leading-none transition">DELETE WORK CARD</button>
            </div>
        `).join("");
    }
}

function openPortfolioForm() {
    const dialog = document.getElementById("catalog-form-dialog");
    const panel = document.getElementById("catalog-form-panel");
    panel.innerHTML = `
        <button onclick="closeDialog()" class="absolute top-4 right-4 text-slate-500 hover:text-white"><i data-lucide="x"></i></button>
        <h4 class="text-sm font-bold text-white">Add Showcase Portfolio Work card</h4>
        <form onsubmit="handleSavePortfolio(event)" class="space-y-4 text-left font-sans text-xs">
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Project / Website Title</label>
                <input type="text" id="port-title" class="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">Work Category</label>
                <select id="port-category" class="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white">
                    <option value="Websites">Websites Creation</option>
                    <option value="App Demos">App Demos project</option>
                    <option value="Social designs">Brand Social Designs</option>
                </select>
            </div>
            <div class="space-y-1">
                <label class="text-[9px] uppercase font-mono text-slate-400">External Live Demo address (URL)</label>
                <input type="url" id="port-link" placeholder="https://..." class="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white" required>
            </div>
            <div class="flex justify-end gap-3 pt-3">
                <button type="button" onclick="closeDialog()" class="px-4 py-2 border border-slate-850 rounded-xl text-slate-400">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-white font-sans font-bold">Save card</button>
            </div>
        </form>
    `;
    dialog.showModal();
    lucide.createIcons();
}

function handleSavePortfolio(event) {
    event.preventDefault();
    const list = getLocal("promopulse_portfolio", [
        { id: "port-1", title: "Sportspulse Uganda Platform", category: "App Demos", link: "https://sportspulse.co" },
        { id: "port-2", title: "Zola E-commerce store", category: "Websites", link: "https://zola.co" }
    ]);
    const newItem = {
        id: "port-" + Date.now(),
        title: document.getElementById("port-title").value,
        category: document.getElementById("port-category").value,
        link: document.getElementById("port-link").value
    };
    list.unshift(newItem);
    setLocal("promopulse_portfolio", list);
    addSecurityLog("Commit portfolio project", "success", `Published brand client work: ${newItem.title}`);
    closeDialog();
    renderPortfolio();
}

function deletePortfolioNode(id) {
    if (!confirm("Remove project?")) return;
    const list = getLocal("promopulse_portfolio", []);
    const updated = list.filter(p => p.id !== id);
    setLocal("promopulse_portfolio", updated);
    addSecurityLog("Deleted Portfolio work item", "warning", `Permanently removed portfolio code index: ${id}`);
    renderPortfolio();
}

// SECTION 15: SETTINGS ROOM & DATABASE DUAL SYSTEM CHANGER
function loadSystemSettings() {
    const setts = getLocal("promopulse_settings", {});
    
    // Switch state indicator values
    const cloudOn = setts.firebaseCloudMode === true;
    document.getElementById("db-local-driver").checked = !cloudOn;
    document.getElementById("db-firebase-driver").checked = cloudOn;

    // Load credentials
    document.getElementById("fb-apiKey").value = setts.apiKey || "";
    document.getElementById("fb-authDomain").value = setts.authDomain || "";
    document.getElementById("fb-projectId").value = setts.projectId || "";
    document.getElementById("fb-storageBucket").value = setts.storageBucket || "";
    document.getElementById("fb-messagingSenderId").value = setts.messagingSenderId || "";
    document.getElementById("fb-appId").value = setts.appId || "";

    // Change passcodes fields
    document.getElementById("sec-password").value = getLocal("admin_password_custom", DEFAULT_PASS);
    document.getElementById("sec-pin").value = getLocal("admin_security_code_custom", DEFAULT_PIN);
    document.getElementById("sec-whatsapp").value = setts.whatsappNumber || "256766051929";

    // Load subscribers
    const searchEl = document.getElementById("subscriber-search");
    if (searchEl) searchEl.value = "";
    renderNewsletterSubscribers();
}

function toggleDatabaseDriver(mode) {
    const setts = getLocal("promopulse_settings", {});
    const isCloud = mode === 'firebase';
    setts.firebaseCloudMode = isCloud;
    setLocal("promopulse_settings", setts);
    
    // Update visual badge indicator
    const textBadge = document.getElementById("config-badge");
    const labelIndicator = document.getElementById("system-mode-indicator");
    
    if (isCloud) {
        if (textBadge) textBadge.innerText = "Firebase Cloud active";
        if (labelIndicator) labelIndicator.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span> FIREBASE_DB_ACTIVE`;
    } else {
        if (textBadge) textBadge.innerText = "LocalStorage active";
        if (labelIndicator) labelIndicator.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span> LOCAL_DB_ACTIVE`;
    }

    addSecurityLog("Database Mode Switch", "warning", `Shifted database cluster driver to: ${mode.toUpperCase()} Mode.`);
    alert(`💡 Active Database Driver shifted dynamically to: ${mode === 'firebase' ? 'FIREBASE CLOUD DRIVER' : 'LOCAL CACHE DATABASE DRIVER'}`);
}

function saveFirebaseKeys(event) {
    event.preventDefault();
    const setts = getLocal("promopulse_settings", {});
    setts.apiKey = document.getElementById("fb-apiKey").value.trim();
    setts.authDomain = document.getElementById("fb-authDomain").value.trim();
    setts.projectId = document.getElementById("fb-projectId").value.trim();
    setts.storageBucket = document.getElementById("fb-storageBucket").value.trim();
    setts.messagingSenderId = document.getElementById("fb-messagingSenderId").value.trim();
    setts.appId = document.getElementById("fb-appId").value.trim();

    setLocal("promopulse_settings", setts);
    addSecurityLog("Update Firebase Credentials", "success", "Saved administrative cluster constants and API keys inside settings library.");
    alert("🔥 Dynamic credentials cached successful. System is ready to secure firebase synchronization without rebuild compilation.");
    loadSystemSettings();
}

function updateAdminSecurities(event) {
    event.preventDefault();
    const passValue = document.getElementById("sec-password").value.trim();
    const pinValue = document.getElementById("sec-pin").value.trim();

    if (passValue.length < 5 || pinValue.length < 5) {
        alert("❌ Error: Passkeys must be at least 5 alphanumeric characters long.");
        return;
    }

    setLocal("admin_password_custom", passValue);
    setLocal("admin_security_code_custom", pinValue);
    addSecurityLog("Auth Gate Constant Overrides", "warning", "Overrode security entry gate constants and keys.");
    alert("🔒 Security bypass values saved! Write these down securely.");
}

function exportSystemVault() {
    const keys = [
        "promopulse_settings", "promopulse_ads", "promopulse_blogs", "promopulse_users", 
        "promopulse_orders", "promopulse_products", "promopulse_growth_packs", 
        "promopulse_analytics", "promopulse_security_logs", "admin_password_custom", 
        "admin_security_code_custom", "promopulse_portfolio", "promopulse_testimonials",
        "promopulse_community_impact_cases", "promopulse_development_plans"
    ];
    const data = {};
    keys.forEach(k => {
        const row = localStorage.getItem(k);
        if (row) data[k] = JSON.parse(row);
    });

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `promopulse_vault_export_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    addSecurityLog("Export backup payload", "success", "Administrative backup payload extracted.");
}

function importSystemVault(event) {
    const file = event.target.files[0];
    if (!file) return;

    const r = new FileReader();
    r.onload = e => {
        try {
            const raw = JSON.parse(e.target.result);
            if (!raw.promopulse_settings) {
                alert("❌ Fail: Decryption payload keys mismatch. Check structure.");
                return;
            }
            Object.entries(raw).forEach(([k, v]) => {
                localStorage.setItem(k, JSON.stringify(v));
            });
            alert("✨ Restore Successful! Cache variables and schemas successfully imported. Re-loading workspace details...");
            window.location.reload();
        } catch (err) {
            alert("❌ Parsing error: Backups format unreadable.");
        }
    };
    r.readAsText(file);
}

// Dialog Controller helpers
function closeDialog() {
    const d = document.getElementById("catalog-form-dialog");
    d.close();
}

// Greet Announcement form submition dispatch
const annForm = document.getElementById("announcement-broadcast-form");
if (annForm) {
    annForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const list = getLocal("promopulse_notifications", []);
        const item = {
            id: "notif-blast-" + Date.now(),
            title: document.getElementById("ann-title").value.toUpperCase(),
            message: document.getElementById("ann-message").value,
            type: document.getElementById("ann-type").value,
            read: false,
            createdAt: new Date().toISOString()
        };
        list.unshift(item);
        setLocal("promopulse_notifications", list);
        addSecurityLog("System Announcement Blast", "warning", `Broadcasted live notification banner: ${item.title}`);
        
        // Reset fields
        document.getElementById("ann-title").value = "";
        document.getElementById("ann-message").value = "";
        alert("📢 Web notification banner dispatched successfully to visiting clients!");
        renderWorkspaceDashboard();
    });
}

// NEWSLETTER ADMINISTRATION SYSTEMS
function renderNewsletterSubscribers() {
    const list = getLocal("promopulse_newsletter", []);
    const searchVal = document.getElementById("subscriber-search") ? document.getElementById("subscriber-search").value.trim().toLowerCase() : "";
    
    // update badge
    const badgeEl = document.getElementById("subscriber-count");
    if (badgeEl) badgeEl.innerText = `${list.length} SUBSCRIBERS`;
    
    const container = document.getElementById("subscribers-container");
    if (!container) return;
    
    const filtered = list.filter(email => email.toLowerCase().includes(searchVal));
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="p-4 text-center text-slate-500 text-xs">
                ${searchVal ? "No subscribers match your search filter." : "No newsletter subscriptions registered yet."}
            </div>
        `;
        return;
    }
    
    container.innerHTML = filtered.map((email, idx) => `
        <div class="flex items-center justify-between p-2.5 hover:bg-slate-900/60 border-b border-slate-900/40 last:border-0 rounded-lg transition text-xs font-mono">
            <div class="flex items-center gap-2">
                <span class="text-slate-500 text-[10px]/none">#${filtered.length - idx}</span>
                <span class="text-slate-200">${email}</span>
            </div>
            <button onclick="removeNewsletterSubscriber('${email}')" class="p-1 hover:text-red-400 text-slate-500 transition-colors" title="Delete subscriber">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
        </div>
    `).join('');
    
    if (window.lucide) {
        lucide.createIcons();
    }
}

function removeNewsletterSubscriber(email) {
    if (!confirm(`Are you sure you want to remove subscriber ${email}?`)) return;
    let list = getLocal("promopulse_newsletter", []);
    list = list.filter(item => item !== email);
    setLocal("promopulse_newsletter", list);
    addSecurityLog("Newsletter Subscriber Removed", "warning", `Manually removed subscriber: ${email}`);
    renderNewsletterSubscribers();
}

function clearNewsletterSubscribers() {
    const list = getLocal("promopulse_newsletter", []);
    if (list.length === 0) {
        alert("There are no registered newsletter subscribers to clear.");
        return;
    }
    if (!confirm("⚠️ WARNING: Are you sure you want to permanently delete ALL newsletter trend subscribers? This action is irreversible.")) return;
    setLocal("promopulse_newsletter", []);
    addSecurityLog("Newsletter Bulk Cleared", "danger", "Administrator cleared all subscription databases.");
    const searchEl = document.getElementById("subscriber-search");
    if (searchEl) searchEl.value = "";
    renderNewsletterSubscribers();
}

// Bootstrap Initialization steps
window.onload = function() {
    verifySession();
    // Start inactivity audit loops
    setupInactivityTimers();
    // Default load tab
    switchTab("dashboard");
};
