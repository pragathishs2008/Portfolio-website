// This code is used for the mobile navigation menu.

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

// Open and close the menu when the button is clicked.
menuButton.addEventListener("click", function () {
  navigation.classList.toggle("open");
});

// Close the menu after clicking a navigation link.
const menuLinks = navigation.querySelectorAll("a");

menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("open");
  });
});

// Show the current year in the footer.
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();
