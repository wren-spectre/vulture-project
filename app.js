/* ============================================================
   VULTURE LINKS — app.js
   ============================================================ */

// ── Palette for auto-generated initial icons ──────────────────
const ICON_COLORS = [
    "#1565C0", "#6A1B9A", "#00695C", "#BF360C",
    "#37474F", "#4A148C", "#1B5E20", "#880E4F",
    "#0D47A1", "#E65100", "#212121", "#006064",
    "#4E342E", "#1A237E", "#33691E", "#827717",
];

// Simple hash to pick a stable color per name
function colorForName(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
    return ICON_COLORS[Math.abs(hash) % ICON_COLORS.length];
}

// ── Get display initial from a name (works with Korean) ──────
function getInitial(name) {
    if (!name) return "?";
    const ch = [...name.trim()][0]; // spread handles multi-byte chars
    return ch ? ch.toUpperCase() : "?";
}

// ── Build a single card element ──────────────────────────────
function buildCard(site) {
    const card = document.createElement("div");
    card.className = "app-card";
    card.title = `${site.name}${site.tags?.length ? " · " + site.tags.join(", ") : ""}`;

    // Icon
    const iconWrap = document.createElement("div");
    iconWrap.className = "icon-wrap";

    if (site.logo) {
        const img = document.createElement("img");
        img.src = site.logo;
        img.alt = site.name;
        img.loading = "lazy";
        img.onerror = () => {
            // Fallback to initial if image fails
            iconWrap.innerHTML = "";
            iconWrap.appendChild(makeInitialIcon(site));
        };
        iconWrap.appendChild(img);
    } else {
        iconWrap.appendChild(makeInitialIcon(site));
    }

    // Name
    const nameWrap = document.createElement("div");
    nameWrap.className = "name-wrap";

    const nameText = document.createElement("span");
    nameText.className = "name-text";
    nameText.textContent = site.name;
    nameWrap.appendChild(nameText);

    card.appendChild(iconWrap);
    card.appendChild(nameWrap);

    // Click handler
    card.addEventListener("click", () => handleOpenSite(site));

    // After render: check if text overflows for marquee
    requestAnimationFrame(() => {
        if (nameText.scrollWidth > nameWrap.clientWidth) {
            nameWrap.classList.add("overflow");
        }
    });

    return card;
}

function makeInitialIcon(site) {
    const div = document.createElement("div");
    div.className = "icon-initial";
    div.style.background = site.color || colorForName(site.name);
    div.textContent = getInitial(site.name);
    return div;
}

// ── Open site/app ─────────────────────────────────────────────
function handleOpenSite(site) {
    if (!site.url) {
        showToast("URL isn't set.", "warning");
        return;
    }
    try {
        if (site.type === "app") {
            // Custom URI Scheme: vulture://launch?<실행파일 경로>
            location.href = site.url;
        } else {
            window.open(site.url, "_blank", "noopener,noreferrer");
        }
    } catch (err) {
        showToast("Failed to open.", "error");
    }
}

// ── Filter + Sort ─────────────────────────────────────────────
function filterAndSort(term) {
    const lower = term.trim().toLowerCase();

    let sites = [...SITES_DATA];

    // Filter by search term
    if (lower) {
        sites = sites.filter(s =>
            s.name.toLowerCase().includes(lower) ||
            (s.tags || []).some(t => t.toLowerCase().includes(lower))
        );
    }

    // Sort: Korean first → alphabetical
    sites.sort((a, b) => {
        const koRe = /[ㄱ-ㅎㅏ-ㅣ가-힣]/;
        const aKo = koRe.test(a.name);
        const bKo = koRe.test(b.name);
        if (aKo && !bKo) return -1;
        if (!aKo && bKo) return 1;
        return a.name.localeCompare(b.name, "ko");
    });

    return sites;
}

// ── Render ────────────────────────────────────────────────────
function renderSites(sites) {
    const grid = document.getElementById("links-grid");
    const empty = document.getElementById("empty-state");
    const count = document.getElementById("result-count");

    // Clear existing cards (leave empty-state element)
    Array.from(grid.querySelectorAll(".app-card")).forEach(el => el.remove());

    if (sites.length === 0) {
        empty.style.display = "block";
        count.textContent = "0EA";
    } else {
        empty.style.display = "none";
        count.textContent = `${sites.length}EA`;

        // Stagger animation
        sites.forEach((site, i) => {
            const card = buildCard(site);
            card.style.animationDelay = `${Math.min(i * 22, 220)}ms`;
            grid.appendChild(card);
        });
    }
}

// ── Toast ─────────────────────────────────────────────────────
let toastTimer = null;

function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    container.innerHTML = "";

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    if (type === "error") toast.innerHTML = `<span>⚠️</span>`;
    const span = document.createElement("span");
    span.textContent = message;
    toast.appendChild(span);
    container.appendChild(toast);

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.style.animation = "fadeOut 0.3s ease forwards";
        setTimeout(() => container.innerHTML = "", 300);
    }, 3000);
}

// ── Search Logic ──────────────────────────────────────────────
function applySearch() {
    const term = document.getElementById("search-input").value;
    const btnClear = document.getElementById("btn-clear");
    const slashBadge = document.getElementById("slash-badge");

    btnClear.style.display = term ? "block" : "none";
    slashBadge.style.display = term ? "none" : "block";

    renderSites(filterAndSort(term));
}

function clearSearch() {
    const input = document.getElementById("search-input");
    input.value = "";
    input.focus();
    applySearch();
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    // Validate data
    if (typeof SITES_DATA === "undefined") {
        showToast("Unable to load site data. Please check data/sites.js.", "error");
        return;
    }

    // Initial render
    applySearch();

    // Search input
    const input = document.getElementById("search-input");
    input.addEventListener("input", applySearch);

    // Clear button
    document.getElementById("btn-clear").addEventListener("click", clearSearch);

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
        // ESC → clear search (only if not typing in an input other than search)
        if (e.key === "Escape") {
            if (document.activeElement === input) {
                clearSearch();
            }
            // Always clear if there's text
            if (input.value) {
                clearSearch();
            }
        }

        // "/" → focus search bar (unless already typing somewhere)
        if (e.key === "/" && document.activeElement !== input) {
            e.preventDefault();
            input.focus();
            input.select();
        }
    });

    // Keep search focused on click outside cards (UX convenience)
    // — We don't auto-focus on load to avoid hiding the hint
});
