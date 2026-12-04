
// Select theme button
const themeButton = document.getElementById("themeToggle");

// Change between Light and Dark Mode
themeButton.addEventListener("click", function() {

    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        document.documentElement.setAttribute("data-theme", "light");
        themeButton.innerHTML = "🌙 Dark Mode";

    } else {

        document.documentElement.setAttribute("data-theme", "dark");
        themeButton.innerHTML = "☀️ Light Mode";

    }

});
