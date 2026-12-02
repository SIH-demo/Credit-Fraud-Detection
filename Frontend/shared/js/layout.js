
/* =========================================================
   CREDITGUARD - SHARED PAGE LAYOUT
   File: Frontend/shared/js/layout.js
========================================================= */

(function () {
    "use strict";

    function renderSidebar() {
        const container = document.getElementById("appSidebar");
        if (!container) return;

        container.innerHTML = `
            <aside class="sidebar" id="creditGuardSidebar">
                <div class="logo">
                    CreditGuard
                </div>

                <nav class="sidebar-nav" aria-label="Main navigation">
                    <a href="/dashboard/dashboard.html">
                        <span aria-hidden="true">▦</span>
                        Overview
                    </a>

                    <a href="/transactions/transactions.html">
                        <span aria-hidden="true">▤</span>
                        Transactions
                    </a>

                    <a href="/predictions/prediction.html">
                        <span aria-hidden="true">⌕</span>
                        Fraud Prediction
                    </a>

                    <a href="/batch-analysis/batch-analysis.html">
                        <span aria-hidden="true">▧</span>
                        Batch Analysis
                    </a>

                    <a href="/investigations/investigations.html">
                        <span aria-hidden="true">⚑</span>
                        Investigations
                    </a>

                    <a href="/model-analytics/model-analytics.html">
                        <span aria-hidden="true">▥</span>
                        Model Analytics
                    </a>

                    <a href="/reports/reports.html">
                        <span aria-hidden="true">▤</span>
                        Reports
                    </a>

                    <a href="/settings/settings.html" data-role="ADMIN">
                        <span aria-hidden="true">⚙</span>
                        Settings
                    </a>
                </nav>

                <div class="sidebar-bottom">
                    <a href="/auth/login.html"
                       id="logoutButton"
                       class="logout-btn"
                       data-logout>
                        <span aria-hidden="true">⇥</span>
                        Logout
                    </a>
                </div>
            </aside>
        `;
    }

    function renderNavbar() {
        const container = document.getElementById("appNavbar");
        if (!container) return;

        const title = document.body.dataset.pageTitle || "CreditGuard";
        const subtitle = document.body.dataset.pageSubtitle || "";

        container.innerHTML = `
            <header class="topbar">
                <div class="topbar-left">
                    <button
                        type="button"
                        class="sidebar-toggle"
                        id="sidebarToggle"
                        aria-label="Toggle navigation"
                        aria-controls="creditGuardSidebar"
                        aria-expanded="false">
                        ☰
                    </button>

                    <div class="page-heading">
                        <h1>${escapeHTML(title)}</h1>
                        <p>${escapeHTML(subtitle)}</p>
                    </div>
                </div>

                <div class="topbar-right">
                    <div class="date-display" id="currentDate">--</div>

                    <div class="user-profile">
                        <div class="user-avatar" id="userAvatar">U</div>

                        <div class="user-details">
                            <strong id="userName" data-user-name>User</strong>
                            <small id="userRole" data-user-role>Analyst</small>
                        </div>
                    </div>
                </div>
            </header>
        `;

        updateDate();
        updateAvatar();
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function updateDate() {
        const dateElement = document.getElementById("currentDate");
        if (!dateElement) return;

        dateElement.textContent = new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

    function updateAvatar() {
        const avatar = document.getElementById("userAvatar");
        if (!avatar || !window.CreditGuardSession) return;

        const user = window.CreditGuardSession.getUser();
        const name = user?.name || "User";

        avatar.textContent = name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part.charAt(0))
            .join("")
            .toUpperCase() || "U";
    }

    function init() {
        renderSidebar();
        renderNavbar();

        window.addEventListener("creditguard:session-updated", updateAvatar);
    }

    // Render immediately because this script is loaded after the page markup.
    init();

})();
