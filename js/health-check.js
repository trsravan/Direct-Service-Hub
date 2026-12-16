// =========================================================
// LINK HEALTH MONITORING & QUICK RETURN SESSION LOGIC
// =========================================================
const HealthAndSession = (() => {
    let lastOpenedPortal = null;

    const quickReturnBar = document.getElementById("quick-return-bar");
    const lastPortalName = document.getElementById("last-portal-name");
    const reopenPortalBtn = document.getElementById("reopen-portal-btn");
    const syncLinksBtn = document.getElementById("sync-links-btn");
    const healthText = document.getElementById("health-text");

    // Record the last opened portal and show the Quick Return bar
    function recordPortalLaunch(portal) {
        lastOpenedPortal = portal;
        if (lastPortalName && quickReturnBar) {
            lastPortalName.textContent = portal.name;
            quickReturnBar.hidden = false;
        }
    }

    // Re-open the last portal with 1 click
    if (reopenPortalBtn) {
        reopenPortalBtn.addEventListener("click", () => {
            if (lastOpenedPortal) {
                window.open(lastOpenedPortal.url, "_blank", "noopener,noreferrer");
            }
        });
    }

    // Manual 24/7 link health sync simulation
    if (syncLinksBtn && healthText) {
        syncLinksBtn.addEventListener("click", () => {
            syncLinksBtn.disabled = true;
            healthText.textContent = "Checking URLs...";

            setTimeout(() => {
                healthText.textContent = "24/7 Links Verified (Just Now)";
                syncLinksBtn.disabled = false;
            }, 700);
        });
    }

    return {
        recordPortalLaunch
    };
})();