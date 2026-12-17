// =====================================
// NEXUS GAMING - GAMES PAGE
// =====================================


const gamesGrid = document.getElementById("gamesGrid");

const gameCards = Array.from(
    document.querySelectorAll(".library-card")
);

const filterButtons = document.querySelectorAll(".filter-btn");

const librarySearch = document.getElementById("librarySearch");

const sortGames = document.getElementById("sortGames");

const gameCount = document.getElementById("gameCount");

const noResults = document.getElementById("noResults");

const resetFilters = document.getElementById("resetFilters");

const loadMoreBtn = document.getElementById("loadMore");


let currentCategory = "all";

let searchValue = "";

let visibleGames = 6;


// INITIAL DISPLAY

function displayGames() {

    let filteredGames = gameCards.filter(card => {

        const category = card.dataset.category;

        const name = card.dataset.name.toLowerCase();

        const matchesCategory =
            currentCategory === "all" ||
            category === currentCategory;

        const matchesSearch =
            name.includes(searchValue);

        return matchesCategory && matchesSearch;

    });


    // SORT GAMES

    const sortValue = sortGames.value;

    if (sortValue === "rating") {

        filteredGames.sort((a, b) => {

            return Number(b.dataset.rating) -
                   Number(a.dataset.rating);

        });

    }

    else if (sortValue === "name") {

        filteredGames.sort((a, b) => {

            return a.dataset.name.localeCompare(
                b.dataset.name
            );

        });

    }


    // UPDATE GAME COUNT

    gameCount.textContent = filteredGames.length;


    // HIDE ALL CARDS

    gameCards.forEach(card => {

        card.style.display = "none";

    });


    // SHOW FILTERED CARDS

    filteredGames.forEach((card, index) => {

        if (index < visibleGames) {

            card.style.display = "block";

            gamesGrid.appendChild(card);

        }

    });


    // NO RESULTS

    if (filteredGames.length === 0) {

        noResults.classList.add("show");

    } else {

        noResults.classList.remove("show");

    }


    // LOAD MORE BUTTON

    if (filteredGames.length > visibleGames) {

        loadMoreBtn.style.display = "inline-block";

    } else {

        loadMoreBtn.style.display = "none";

    }

}


// CATEGORY FILTER

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        visibleGames = 6;

        displayGames();

    });

});


// SEARCH GAMES

librarySearch.addEventListener("input", () => {

    searchValue = librarySearch.value.toLowerCase().trim();

    visibleGames = 6;

    displayGames();

});


// SORT GAMES

sortGames.addEventListener("change", () => {

    visibleGames = 6;

    displayGames();

});


// LOAD MORE

loadMoreBtn.addEventListener("click", () => {

    visibleGames += 3;

    displayGames();

});


// RESET FILTERS

resetFilters.addEventListener("click", () => {

    currentCategory = "all";

    searchValue = "";

    visibleGames = 6;

    librarySearch.value = "";

    sortGames.value = "default";

    filterButtons.forEach(button => {

        button.classList.remove("active");

    });

    document.querySelector(
        '[data-category="all"]'
    ).classList.add("active");

    displayGames();

});


// KEYBOARD SEARCH SHORTCUT

document.addEventListener("keydown", (event) => {

    if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
    ) {

        event.preventDefault();

        librarySearch.focus();

        document.getElementById("gameLibrary")
            .scrollIntoView({ behavior: "smooth" });

    }

});


// HOMEPAGE SEARCH SUPPORT

const urlParams = new URLSearchParams(window.location.search);

const categoryFromURL = urlParams.get("category");

if (categoryFromURL) {

    const matchingButton = document.querySelector(
        `.filter-btn[data-category="${categoryFromURL}"]`
    );

    if (matchingButton) {

        filterButtons.forEach(button => {
            button.classList.remove("active");
        });

        matchingButton.classList.add("active");

        currentCategory = categoryFromURL;

    }

}


// INITIALIZE

displayGames();