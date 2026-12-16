// =========================================================
// MAIN APPLICATION LOGIC (Splash, Search, Filters & Launcher)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. State Variables
    let activeCategory = "All";
    let searchQuery = "";

    // 2. DOM Elements
    const splashScreen = document.getElementById("splash-screen");
    const splashProgress = document.getElementById("splash-progress");
    const portalGrid = document.getElementById("portal-grid");
    const searchInput = document.getElementById("search-input");
    const clearSearchBtn = document.getElementById("clear-search-btn");
    const categoryTabs = document.getElementById("category-tabs");
    const emptyMessage = document.getElementById("empty-message");
    const resetFilterBtn = document.getElementById("reset-filter-btn");

    // 3. Zero-Login Splash Screen Transition
    if (splashProgress && splashScreen) {
        requestAnimationFrame(() => {
            splashProgress.style.width = "100%";
        });

        setTimeout(() => {
            splashScreen.classList.add("fade-out");
        }, 1300);
    }

    // 4. Open Official Portal Directly
    function launchPortal(portal) {
        if (typeof HealthAndSession !== "undefined") {
            HealthAndSession.recordPortalLaunch(portal);
        }
        window.open(portal.url, "_blank", "noopener,noreferrer");
    }

    // 5. Render Portal Cards Grid
    function renderPortals() {
        if (!portalGrid || typeof PORTALS === "undefined") return;

        const filtered = PORTALS.filter((portal) => {
            const matchesCategory = activeCategory === "All" || portal.category === activeCategory;
            const q = searchQuery.toLowerCase().trim();
            const matchesSearch =
                !q ||
                portal.name.toLowerCase().includes(q) ||
                portal.description.toLowerCase().includes(q) ||
                portal.category.toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
        });

        portalGrid.innerHTML = "";

        if (filtered.length === 0) {
            if (emptyMessage) emptyMessage.hidden = false;
            return;
        }

        if (emptyMessage) emptyMessage.hidden = true;

        filtered.forEach((portal) => {
            const card = document.createElement("article");
            card.className = "portal-card";
            card.innerHTML = `
                <div>
                    <div class="card-top">
                        <div class="portal-icon">${portal.icon}</div>
                        <span class="verified-pill">✓ Online</span>
                    </div>
                    <h4 class="portal-title">${portal.name}</h4>
                    <p class="portal-desc">${portal.description}</p>
                    <div class="portal-url" title="${portal.url}">${portal.url}</div>
                </div>
                <button type="button" class="launch-btn" data-id="${portal.id}">
                    Open Official Portal ↗
                </button>
            `;

            card.querySelector(".launch-btn").addEventListener("click", () => launchPortal(portal));
            portalGrid.appendChild(card);
        });
    }

    // 6. Search Input & Clear Button Listeners
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            if (clearSearchBtn) {
                clearSearchBtn.hidden = searchQuery.length === 0;
            }
            renderPortals();
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener("click", () => {
            searchQuery = "";
            searchInput.value = "";
            clearSearchBtn.hidden = true;
            searchInput.focus();
            renderPortals();
        });
    }

    // 7. Department Category Filter Tabs
    if (categoryTabs) {
        categoryTabs.addEventListener("click", (e) => {
            const btn = e.target.closest(".tab-btn");
            if (!btn) return;

            document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.dataset.category;
            renderPortals();
        });
    }

    // 8. Reset Filter Button (Empty State)
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener("click", () => {
            activeCategory = "All";
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            if (clearSearchBtn) clearSearchBtn.hidden = true;

            document.querySelectorAll(".tab-btn").forEach((b) => {
                b.classList.toggle("active", b.dataset.category === "All");
            });
            renderPortals();
        });
    }

    // Initial Render
    renderPortals();
});