// Simple script to handle light/dark mode toggling
document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("theme-toggle");
  const body = document.body;

  // Check for saved user preference, if any, on load of the website
  let savedMode = localStorage.getItem("theme");
  if (savedMode === "dark") {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    toggleButton.innerText = "Switch to Light Mode";
  }

  toggleButton.addEventListener("click", function () {
    if (body.classList.contains("dark-mode")) {
      body.classList.remove("dark-mode");
      body.classList.add("light-mode");
      toggleButton.innerText = "Switch to Dark Mode";
      localStorage.setItem("theme", "light");
    } else {
      body.classList.remove("light-mode");
      body.classList.add("dark-mode");
      toggleButton.innerText = "Switch to Light Mode";
      localStorage.setItem("theme", "dark");
    }
  });
});
