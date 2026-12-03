
// SAFARSALAM - HOMEPAGE INTERACTIONS

// 1. Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after selecting a link
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// 2. Homepage destination search
const searchForm = document.getElementById("destinationSearch");
const searchInput = document.getElementById("searchInput");
const destinationCards = document.querySelectorAll(".destination-card");
const noResults = document.getElementById("noResults");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        searchInput.focus();
        return;
    }

    let matchingCards = 0;

    destinationCards.forEach((card) => {
        const searchableText = (
            card.dataset.search + " " + card.innerText
        ).toLowerCase();

        const matches = searchableText.includes(query);

        card.hidden = !matches;

        if (matches) {
            matchingCards++;
        }
    });

    noResults.hidden = matchingCards > 0;

    document.getElementById("popularDestinations").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// 3. Search icon focuses the search field
document.getElementById("searchToggle").addEventListener("click", () => {
    document.getElementById("destinationSearch").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    setTimeout(() => searchInput.focus(), 400);
});

// 4. Dark mode toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    const darkModeEnabled = document.body.classList.toggle("dark-mode");

    themeToggle.textContent = darkModeEnabled ? "☀" : "☾";
    themeToggle.setAttribute("aria-pressed", String(darkModeEnabled));
});

// 5. Footer year
document.getElementById("currentYear").textContent =
    new Date().getFullYear();
