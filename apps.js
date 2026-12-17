// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// CLOSE MOBILE MENU AFTER CLICKING

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuBtn.querySelector("i").classList.replace(
            "fa-xmark",
            "fa-bars"
        );

    });

});


// SEARCH BOX

const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const gameSearch = document.getElementById("gameSearch");
const searchSubmit = document.getElementById("searchSubmit");

searchToggle.addEventListener("click", () => {

    searchBox.classList.toggle("active");

    if (searchBox.classList.contains("active")) {
        gameSearch.focus();
    }

});


// SEARCH FEATURED GAMES

function searchGames() {

    const searchValue = gameSearch.value.toLowerCase().trim();

    if (searchValue === "") {
        alert("Please enter a game name!");
        return;
    }

    const gameCards = document.querySelectorAll(".game-card");

    let found = false;

    gameCards.forEach(card => {

        const gameName = card.dataset.game.toLowerCase();

        if (gameName.includes(searchValue)) {

            card.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            found = true;

        }

    });

    if (!found) {
        alert("Game not found in featured games. Explore all games!");
    }

}

searchSubmit.addEventListener("click", searchGames);

gameSearch.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        searchGames();
    }

});


// NAVBAR ACTIVE LINK

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});