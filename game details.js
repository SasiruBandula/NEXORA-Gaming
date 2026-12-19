// =====================================
// NEXUS GAMING - GAME DETAILS
// =====================================

// Game artwork helper
function steamArtwork(appID) {
    const base = `https://cdn.akamai.steamstatic.com/steam/apps/${appID}`;

    return {
        cover: `${base}/header.jpg`,
        background: `${base}/library_hero.jpg`,
        screenshots: [
            `${base}/library_hero.jpg`,
            `${base}/header.jpg`,
            `${base}/capsule_616x353.jpg`
        ]
    };
}


// =====================================
// GAME DATABASE
// =====================================

const games = {

    "gta-v": {
        title: "Grand Theft Auto V",
        category: "ACTION / OPEN WORLD",
        rating: "9.5",
        release: "2013",
        genre: "Action / Open World",
        developer: "Rockstar Games",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Experience an enormous open world filled with action, missions and adventure.",

        description:
            "Grand Theft Auto V is an open-world action adventure game set in Los Santos. Experience an exciting story, explore a massive city, complete missions and enjoy different activities throughout the game.",

        features: [
            "Massive Open World",
            "Multiple Playable Characters",
            "Exciting Story Missions",
            "Online Multiplayer"
        ],

        artwork: steamArtwork(271590)
    },


    "rdr2": {
        title: "Red Dead Redemption 2",
        category: "ADVENTURE / OPEN WORLD",
        rating: "9.8",
        release: "2018",
        genre: "Action Adventure",
        developer: "Rockstar Games",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Explore a vast western world and experience an unforgettable adventure.",

        description:
            "Red Dead Redemption 2 takes players into a detailed western world. Follow Arthur Morgan and the Van der Linde gang through an emotional story filled with exploration, action and adventure.",

        features: [
            "Huge Open World",
            "Detailed Storytelling",
            "Wildlife Exploration",
            "Realistic Environment"
        ],

        artwork: steamArtwork(1174180)
    },


    "forza-horizon-5": {
        title: "Forza Horizon 5",
        category: "RACING",
        rating: "9.4",
        release: "2021",
        genre: "Racing / Simulation",
        developer: "Playground Games",
        platforms: "PC, Xbox",

        shortDescription:
            "Drive incredible cars across beautiful landscapes and exciting racing events.",

        description:
            "Forza Horizon 5 is an open-world racing game set in a beautiful environment inspired by Mexico. Drive a wide variety of vehicles, explore different landscapes and participate in exciting racing events.",

        features: [
            "Open World Racing",
            "Hundreds of Vehicles",
            "Vehicle Customization",
            "Exciting Racing Events"
        ],

        artwork: steamArtwork(1551360)
    },


    "call-of-duty": {
        title: "Call of Duty",
        category: "ACTION / SHOOTER",
        rating: "9.1",
        release: "2003",
        genre: "First-Person Shooter",
        developer: "Activision",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Enter intense competitive battles and experience thrilling multiplayer action.",

        description:
            "Call of Duty is a popular first-person shooter franchise featuring action-packed campaigns and competitive multiplayer experiences. Test your skills in challenging missions and team-based battles.",

        features: [
            "First-Person Combat",
            "Competitive Multiplayer",
            "Action-Packed Missions",
            "Team-Based Gameplay"
        ],

        artwork: steamArtwork(1938090)
    },


    "god-of-war": {
        title: "God of War",
        category: "ACTION / ADVENTURE",
        rating: "9.7",
        release: "2018",
        genre: "Action Adventure",
        developer: "Santa Monica Studio",
        platforms: "PC, PlayStation",

        shortDescription:
            "Experience an epic journey through a mysterious world of gods and legends.",

        description:
            "God of War follows Kratos and his son Atreus on an unforgettable journey through a world inspired by Norse mythology. Experience powerful combat, cinematic storytelling and challenging adventures.",

        features: [
            "Epic Storytelling",
            "Powerful Combat",
            "Norse Mythology",
            "Challenging Boss Battles"
        ],

        artwork: steamArtwork(1593500)
    },


    "minecraft": {
        title: "Minecraft",
        category: "SANDBOX / SURVIVAL",
        rating: "9.0",
        release: "2011",
        genre: "Sandbox / Survival",
        developer: "Mojang Studios",
        platforms: "PC, Xbox, PlayStation",

        shortDescription:
            "Build amazing worlds, explore environments and create your own adventures.",

        description:
            "Minecraft is a sandbox game where players can build structures, explore different environments, collect resources and create their own adventures. Play creatively or challenge yourself in survival mode.",

        features: [
            "Creative Building",
            "Survival Gameplay",
            "Explore Different Worlds",
            "Multiplayer Experience"
        ],

        artwork: {
            cover: "https:https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch/70010000000964/fe30a072a38e1c83abca8ad0987d40cb054da8bdb684d8b59562e07aaceb1e84",
            background: "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch/70010000000964/fe30a072a38e1c83abca8ad0987d40cb054da8bdb684d8b59562e07aaceb1e84",
           
        }
    },


    "cyberpunk-2077": {
        title: "Cyberpunk 2077",
        category: "RPG / SCI-FI",
        rating: "9.2",
        release: "2020",
        genre: "Action RPG",
        developer: "CD Projekt Red",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Explore a futuristic city filled with technology, stories and adventure.",

        description:
            "Cyberpunk 2077 is an open-world action RPG set in Night City, a futuristic city filled with advanced technology, unique characters and exciting missions. Discover a world where every decision can shape your experience.",

        features: [
            "Futuristic Open World",
            "Story-Driven Gameplay",
            "Character Customization",
            "Advanced Technology"
        ],

        artwork: steamArtwork(1091500)
    },


    "fc25": {
        title: "EA Sports FC 25",
        category: "SPORTS / FOOTBALL",
        rating: "8.8",
        release: "2024",
        genre: "Sports / Football",
        developer: "EA Sports",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Experience exciting football matches and competitive sports gameplay.",

        description:
            "EA Sports FC 25 is a football simulation game where players can enjoy competitive matches, build teams and experience different football game modes.",

        features: [
            "Football Simulation",
            "Team Management",
            "Competitive Matches",
            "Multiple Game Modes"
        ],

        artwork: steamArtwork(2669320)
    },


    "valorant": {
        title: "Valorant",
        category: "TACTICAL / SHOOTER",
        rating: "9.0",
        release: "2020",
        genre: "Tactical Shooter",
        developer: "Riot Games",
        platforms: "PC",

        shortDescription:
            "Test your skills in competitive tactical battles and team-based gameplay.",

        description:
            "Valorant is a competitive tactical shooter where players work together in teams. Choose different agents, develop strategies and compete in exciting matches that test your aim and teamwork.",

        features: [
            "Competitive 5v5 Matches",
            "Unique Agent Abilities",
            "Strategic Gameplay",
            "Team-Based Combat"
        ],

        artwork: {
            cover: "https://media.valorant-api.com/agents/characters/agent/agent.png",
            background: "https://playvalorant.com/",
            screenshots: [
                "https://playvalorant.com/",
                "https://playvalorant.com/",
                "https://playvalorant.com/"
            ]
        }
    },


    "nfs-heat": {
        title: "Need for Speed Heat",
        category: "RACING / STREET",
        rating: "8.7",
        release: "2019",
        genre: "Street Racing",
        developer: "Ghost Games",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Race through exciting streets and experience high-speed driving.",

        description:
            "Need for Speed Heat is a street racing game featuring exciting nighttime races, vehicle customization and a large open-world environment. Build your reputation and become a legendary street racer.",

        features: [
            "Street Racing",
            "Vehicle Customization",
            "Night Racing Events",
            "Open World Driving"
        ],

        artwork: steamArtwork(1222680)
    },


    "hogwarts-legacy": {
        title: "Hogwarts Legacy",
        category: "RPG / ADVENTURE",
        rating: "9.1",
        release: "2023",
        genre: "Action RPG",
        developer: "Avalanche Software",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Discover a magical world filled with mysteries, spells and adventures.",

        description:
            "Hogwarts Legacy is an open-world action RPG set in a magical world inspired by the Wizarding World. Explore Hogwarts, learn spells, discover secrets and experience your own magical adventure.",

        features: [
            "Magical Open World",
            "Learn Powerful Spells",
            "Explore Hogwarts",
            "Character Customization"
        ],

        artwork: steamArtwork(990080)
    },


    "elden-ring": {
        title: "Elden Ring",
        category: "ACTION / RPG",
        rating: "9.8",
        release: "2022",
        genre: "Action RPG",
        developer: "FromSoftware",
        platforms: "PC, PlayStation, Xbox",

        shortDescription:
            "Enter a challenging fantasy world filled with powerful enemies and exploration.",

        description:
            "Elden Ring is a fantasy action RPG featuring a massive world full of mysterious locations, powerful enemies and challenging adventures. Explore the Lands Between and discover its secrets.",

        features: [
            "Massive Fantasy World",
            "Challenging Boss Battles",
            "Character Customization",
            "Exploration and Discovery"
        ],

        artwork: steamArtwork(1245620)
    }

};


// =====================================
// GET GAME ID FROM URL
// =====================================

const params = new URLSearchParams(window.location.search);

const gameID = params.get("game");

const game = gameID ? games[gameID] : null;


// =====================================
// DISPLAY GAME INFORMATION
// =====================================

if (game) {

    document.title = `${game.title} | NEXUS GAMING`;

    document.getElementById("gameTitle").textContent = game.title;

    document.getElementById("infoGameTitle").textContent = game.title;

    document.getElementById("gameCategory").textContent = game.category;

    document.getElementById("gameRating").textContent = game.rating;

    document.getElementById("gameRelease").textContent = game.release;

    document.getElementById("gameGenre").textContent = game.genre;

    document.getElementById("gameShortDescription").textContent =
        game.shortDescription;

    document.getElementById("overviewTitle").textContent =
        `Discover ${game.title}`;

    document.getElementById("gameDescription").textContent =
        game.description;


    // =====================================
    // UPDATE GAME COVER
    // =====================================

    const gameCover = document.getElementById("gameCover");

    gameCover.src = game.artwork.cover;

    gameCover.alt = game.title;


    // =====================================
    // UPDATE GAME INFORMATION
    // =====================================

    document.getElementById("gameDeveloper").textContent =
        game.developer;

    document.getElementById("gameFullRelease").textContent =
        game.release;

    document.getElementById("gameFullGenre").textContent =
        game.genre;

    document.getElementById("gameFullRating").textContent =
        `${game.rating} / 10`;

    document.getElementById("gamePlatforms").textContent =
        game.platforms;


    // =====================================
    // UPDATE HERO BACKGROUND
    // =====================================

    document.getElementById("gameHero").style.backgroundImage = `
        linear-gradient(
            90deg,
            rgba(8, 8, 20, 0.98),
            rgba(8, 8, 20, 0.65),
            rgba(8, 8, 20, 0.3)
        ),
        url("${game.artwork.background}")
    `;


    // =====================================
    // UPDATE FEATURES
    // =====================================

    const featuresList = document.getElementById("gameFeatures");

    featuresList.innerHTML = "";

    game.features.forEach(feature => {

        const li = document.createElement("li");

        li.innerHTML = `<i class="fa-solid fa-check"></i> ${feature}`;

        featuresList.appendChild(li);

    });


    // =====================================
    // UPDATE SCREENSHOTS
    // =====================================

    const screenshotsGrid = document.getElementById("screenshotsGrid");

    screenshotsGrid.innerHTML = "";

    game.artwork.screenshots.forEach((screenshot, index) => {

        const img = document.createElement("img");

        img.src = screenshot;

        img.alt = `${game.title} screenshot ${index + 1}`;

        img.loading = "lazy";

        screenshotsGrid.appendChild(img);

    });


    // =====================================
    // IMAGE ERROR HANDLING
    // =====================================

    document.querySelectorAll("#screenshotsGrid img, #gameCover")
        .forEach(img => {

            img.onerror = function () {

                this.style.display = "none";

            };

        });


} else {

    // =====================================
    // GAME NOT FOUND
    // =====================================

    document.title = "Game Not Found | NEXUS GAMING";

    document.querySelector(".details-container").innerHTML = `

        <div style="
            text-align:center;
            padding:100px 20px;
            color:white;
        ">

            <i class="fa-solid fa-gamepad"
               style="font-size:65px; color:#a855f7;">
            </i>

            <h2 style="margin:25px 0 15px;">
                GAME NOT FOUND
            </h2>

            <p style="color:#aaa; margin-bottom:25px;">
                Sorry, we couldn't find the game you're looking for.
            </p>

            <a href="games.html" class="primary-btn">
                <i class="fa-solid fa-arrow-left"></i>
                BACK TO GAMES
            </a>

        </div>

    `;

}