// =========================================
// NEXUS GAMING - UPCOMING GAMES
// =========================================


// ELEMENTS

const upcomingGrid = document.getElementById("upcomingGrid");

const upcomingCards = Array.from(
    document.querySelectorAll(".upcoming-card")
);

const upcomingSearch = document.getElementById("upcomingSearch");

const upcomingSort = document.getElementById("upcomingSort");

const upcomingFilters = document.querySelectorAll(".upcoming-filter");

const upcomingCount = document.getElementById("upcomingCount");

const upcomingEmpty = document.getElementById("upcomingEmpty");

const resetUpcoming = document.getElementById("resetUpcoming");

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

const wishlistCount = document.getElementById("wishlistCount");

const menuButton = document.getElementById("upcomingMenuBtn");

const navigationLinks = document.querySelector(".upcoming-nav-links");


// =========================================
// VARIABLES
// =========================================

let currentCategory = "all";

let searchValue = "";

let sortValue = "default";


// =========================================
// WISHLIST STORAGE
// =========================================

const WISHLIST_KEY = "nexusUpcomingWishlist";

function getWishlist() {

    try {

        const savedWishlist = JSON.parse(
            localStorage.getItem(WISHLIST_KEY) || "[]"
        );

        return Array.isArray(savedWishlist) ? savedWishlist : [];

    } catch (error) {

        console.error("Unable to read wishlist:", error);

        return [];

    }

}


function saveWishlist(wishlist) {

    try {

        localStorage.setItem(
            WISHLIST_KEY,
            JSON.stringify(wishlist)
        );

    } catch (error) {

        console.error("Unable to save wishlist:", error);

        alert("Your wishlist could not be saved in this browser.");

    }

}


// =========================================
// UPDATE WISHLIST COUNT
// =========================================

function updateWishlistCount() {

    const wishlist = getWishlist();

    wishlistCount.textContent = wishlist.length;

}


// =========================================
// UPDATE WISHLIST BUTTONS
// =========================================

function updateWishlistButtons() {

    const wishlist = getWishlist();

    wishlistButtons.forEach(button => {

        const gameId = button.dataset.wishlist;

        const icon = button.querySelector("i");

        const isSaved = wishlist.includes(gameId);

        button.classList.toggle("active", isSaved);

        if (isSaved) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

        }

    });

}


// =========================================
// ADD / REMOVE WISHLIST
// =========================================

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const gameId = button.dataset.wishlist;

        let wishlist = getWishlist();

        if (wishlist.includes(gameId)) {

            wishlist = wishlist.filter(id => id !== gameId);

        } else {

            wishlist.push(gameId);

        }

        saveWishlist(wishlist);

        updateWishlistButtons();

        updateWishlistCount();

    });

});


// =========================================
// SEARCH, FILTER AND SORT
// =========================================

function filterUpcomingGames() {

    const search = searchValue.toLowerCase().trim();

    let visibleCount = 0;

    upcomingCards.forEach(card => {

        const gameName = card.dataset.name.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = gameName.includes(search);

        const matchesCategory =
            currentCategory === "all" ||
            category === currentCategory;

        const isVisible = matchesSearch && matchesCategory;

        card.classList.toggle("hidden", !isVisible);

        if (isVisible) {

            visibleCount++;

        }

    });


    // UPDATE GAME COUNT

    upcomingCount.textContent =
        `${visibleCount} ${visibleCount === 1 ? "Game" : "Games"}`;


    // NO RESULTS MESSAGE

    if (visibleCount === 0) {

        upcomingEmpty.classList.add("show");

    } else {

        upcomingEmpty.classList.remove("show");

    }


    // SORT VISIBLE CARDS

    sortUpcomingGames();

}


// =========================================
// CATEGORY FILTER
// =========================================

upcomingFilters.forEach(button => {

    button.addEventListener("click", () => {

        upcomingFilters.forEach(filter => {

            filter.classList.remove("active");

        });

        button.classList.add("active");

        currentCategory = button.dataset.filter;

        filterUpcomingGames();

    });

});


// =========================================
// SEARCH
// =========================================

upcomingSearch.addEventListener("input", () => {

    searchValue = upcomingSearch.value;

    filterUpcomingGames();

});


// =========================================
// SORT GAMES
// =========================================

function sortUpcomingGames() {

    const cards = [...upcomingCards];

    cards.sort((a, b) => {

        const nameA = a.dataset.name.toLowerCase();

        const nameB = b.dataset.name.toLowerCase();

        const dateA = a.dataset.date;

        const dateB = b.dataset.date;


        if (sortValue === "az") {

            return nameA.localeCompare(nameB);

        }

        if (sortValue === "za") {

            return nameB.localeCompare(nameA);

        }

        if (sortValue === "date") {

            // Games without a date are placed last.
            if (!dateA && !dateB) return 0;

            if (!dateA) return 1;

            if (!dateB) return -1;

            return new Date(dateA) - new Date(dateB);

        }

        return 0;

    });


    cards.forEach(card => {

        upcomingGrid.appendChild(card);

    });

}


upcomingSort.addEventListener("change", () => {

    sortValue = upcomingSort.value;

    sortUpcomingGames();

});


// =========================================
// RESET FILTERS
// =========================================

function resetFilters() {

    upcomingSearch.value = "";

    upcomingSort.value = "default";

    currentCategory = "all";

    searchValue = "";

    sortValue = "default";


    upcomingFilters.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.filter === "all") {

            button.classList.add("active");

        }

    });


    filterUpcomingGames();

}


resetUpcoming.addEventListener("click", resetFilters);


// =========================================
// RELEASE COUNTDOWN
// =========================================

function updateCountdowns() {

    const countdownElements = document.querySelectorAll(
        ".countdown-display"
    );

    const now = new Date();

    countdownElements.forEach(element => {

        const dateValue = element.dataset.countdown;

        if (!dateValue) {

            element.textContent = "Release date not announced";

            return;

        }

        const releaseDate = new Date(dateValue);

        if (Number.isNaN(releaseDate.getTime())) {

            element.textContent = "Release date unavailable";

            return;

        }

        const difference = releaseDate.getTime() - now.getTime();

        if (difference <= 0) {

            element.textContent = "Release date reached";

            return;

        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        element.textContent =
            `${days} Days : ${hours} Hrs : ${minutes} Mins`;

    });

}


// Update countdown every minute

updateCountdowns();

setInterval(updateCountdowns, 60000);


// =========================================
// MOBILE NAVIGATION
// =========================================

if (menuButton && navigationLinks) {

    menuButton.addEventListener("click", () => {

        navigationLinks.classList.toggle("show");

        const icon = menuButton.querySelector("i");

        if (navigationLinks.classList.contains("show")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

}


// =========================================
// CLOSE MOBILE MENU
// =========================================

document.querySelectorAll(".upcoming-nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.classList.remove("show");

        if (menuButton) {

            const icon = menuButton.querySelector("i");

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

});


// =========================================
// INITIALIZE PAGE
// =========================================

updateWishlistButtons();

updateWishlistCount();

filterUpcomingGames();