
function watchNow() {
    alert("Welcome to NAILE MOVIES! Video playback is not connected yet.");
}

function moreInfo() {
    alert("The Last Frontier: A fictional featured series.");
}

function signIn() {
    alert("Sign-in functionality will be added later.");
}

function subscribe() {
    alert("Subscription system coming soon!");
}

function explore() {
    const originals = document.getElementById("originals");

    if (originals) {
        originals.scrollIntoView({ behavior: "smooth" });
    }
}

// SEARCH FUNCTION

function searchMovies() {
    const input = document.getElementById("search");
    if (!input) return;

    const searchValue = input.value.toLowerCase().trim();
    const movies = document.querySelectorAll(".movie-card");
    let matches = 0;

    movies.forEach(movie => {
        const title = (movie.dataset.title || "").toLowerCase();

        if (!searchValue || title.includes(searchValue)) {
            movie.style.display = "";
            matches += 1;
        } else {
            movie.style.display = "none";
        }
    });

    if (!searchValue) return;

    const popular = document.getElementById("popular");
    if (matches > 0) {
        const firstMatch = Array.from(movies).find(movie => movie.style.display !== "none");
        const matchedSection = firstMatch ? firstMatch.closest(".movie-section") : popular;
        if (matchedSection) matchedSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (matches === 0) {
        alert("No NAILE MOVIES cards match \"" + input.value.trim() + "\".");
    }
}

// Add NAILE branding and concise descriptions to each linked catalog card.
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("search");

    if (searchInput) {
        searchInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") searchMovies();
        });
    }

    const descriptions = {
        "Drishyam: The Conclusion": "Crime thriller • A retired police officer revisits a dangerous past • Watch on OSHAkur Films",
        "Drishyam 2": "Mystery drama • A family protects a secret while facing a new investigation • Watch on OSHAkur Films",
        "Drishyam": "Crime drama • A father's careful plan challenges an experienced investigation • Watch on OSHAkur Films",
        "Way of the Warrior Kid": "Action family story • A young fighter learns discipline, courage and perseverance • Watch on OSHAkur Films",
        "Ready or Not 2: Here I Come": "Horror sequel • A wedding night turns into a deadly survival game • Watch on OSHAkur Films",
        "The Murder Game": "Action thriller • Danger and deception become part of a deadly contest • Watch on OSHAkur Films",
        "The Big Boss": "Martial arts action • A fighter rises against a powerful criminal organization • Watch on OSHAkur Films",
        "Stranger Things": "Sci-fi mystery • Supernatural danger threatens a small town • Watch on Netflix",
        "Wednesday": "Fantasy mystery • Wednesday Addams investigates secrets at Nevermore • Watch on Netflix",
        "Bridgerton": "Period romance • Ambition and desire shape London's high society • Watch on Netflix",
        "Squid Game": "Survival thriller • Contestants risk everything in a deadly competition • Watch on Netflix",
        "Money Heist": "Crime thriller • A brilliant strategy drives a daring heist • Watch on Netflix",
        "The Wheel of Time": "Fantasy adventure • Heroes cross an epic world to face a rising darkness • Watch on Prime Video",
        "The Boys": "Superhero action • Vigilantes challenge corrupt and powerful heroes • Watch on Prime Video",
        "Reacher": "Crime action • A former investigator confronts a dangerous conspiracy • Watch on Prime Video",
        "Fallout": "Post-apocalyptic sci-fi • Survivors uncover secrets above and below ground • Watch on Prime Video",
        "The Marvelous Mrs. Maisel": "Comedy drama • An extraordinary woman builds a stand-up comedy career • Watch on Prime Video"
    };

    const providerLinks = document.querySelectorAll('nav a[href^="#"]');

    providerLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            providerLinks.forEach(function (item) { item.classList.remove("active"); });
            link.classList.add("active");
        });
    });

    document.querySelectorAll(".movie-card").forEach(function (card) {
        const title = card.dataset.title || "";
        const heading = card.querySelector("h3");
        const detail = card.querySelector("p");

        if (heading && !heading.textContent.startsWith("NAILE ")) {
            heading.textContent = "NAILE • " + heading.textContent;
        }

        if (detail && descriptions[title]) {
            detail.textContent = "NAILE • " + descriptions[title];
        }
    });
});
