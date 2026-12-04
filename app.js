
// ======================================
// CAMPUSMATE - JAVASCRIPT
// ======================================


// 1. DISPLAY TODAY'S DATE

const dateElement = document.getElementById("currentDate");

if (dateElement) {
    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// 2. MOBILE SIDEBAR MENU

const menuButton = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

if (menuButton && sidebar) {
    menuButton.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });
}


// 3. SIDEBAR NAVIGATION

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        if (sidebar) {
            sidebar.classList.remove("open");
        }
    });

});


// 4. WELCOME MESSAGE

console.log("CampusMate dashboard loaded successfully!");

console.log("Welcome to CampusMate!");

