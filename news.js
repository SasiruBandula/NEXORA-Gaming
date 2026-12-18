// =========================================
// NEXUS GAMING - NEWS PAGE
// =========================================


// ELEMENTS

const categoryButtons = document.querySelectorAll(".news-category-card");

const newsCards = document.querySelectorAll(".news-card");

const featuredNews = document.querySelector(".featured-news-card");

const newsEmpty = document.getElementById("newsEmpty");

const newsGrid = document.getElementById("newsGrid");

const menuButton = document.getElementById("newsMenuBtn");

const navigationLinks = document.querySelector(".news-nav-links");


// =========================================
// NEWS CATEGORY FILTER
// =========================================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get selected category
        const selectedCategory = button.dataset.filter;

        // Remove active class from all buttons
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        let visibleCount = 0;

        // Filter featured news
        if (featuredNews) {

            const featuredCategory = featuredNews.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === featuredCategory
            ) {

                featuredNews.classList.remove("hidden");

            } else {

                featuredNews.classList.add("hidden");

            }

        }

        // Filter normal news cards
        newsCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.classList.remove("hidden");

                visibleCount++;

            } else {

                card.classList.add("hidden");

            }

        });


        // Check whether any news is visible
        const featuredVisible =
            featuredNews &&
            !featuredNews.classList.contains("hidden");

        if (visibleCount === 0 && !featuredVisible) {

            newsEmpty.classList.add("show");

        } else {

            newsEmpty.classList.remove("show");

        }

    });

});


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
// CLOSE MOBILE MENU AFTER CLICK
// =========================================

document.querySelectorAll(".news-nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.classList.remove("show");

        if (menuButton) {

            const icon = menuButton.querySelector("i");

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

});