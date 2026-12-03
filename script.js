
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

// Load saved theme
let currentTheme = localStorage.getItem("theme") || "day";

// Apply Theme 
function applyTheme() {
    document.body.dataset.theme = theme;

    if (theme === "night") {
        themeIcon.textContent = "🌙";
        themeText.textContent = "Night Mode";
    } else {
        themeIcon.textContent = "☀️";
        themeText.textContent = "Day Mode";
    }

    localStorage.setItem("theme", theme);
}

// Switch Theme
themeToggle.addEventListener("click", function() {
    currentTheme =
        currentTheme === "day" ? "night" : "day";

    applyTheme(currentTheme);
});

// Initial theme
applyTheme(currentTheme);
