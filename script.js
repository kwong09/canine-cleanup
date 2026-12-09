let startButton = document.getElementById("start-button");
let cleanupDog = document.getElementById("cleanup-dog");
let cleanupScreenElements = document.querySelectorAll(".cleanup-screen")

startButton.addEventListener("click", () => {
    startButton.style.display = "none";
    cleanupScreenElements.forEach(e => {
        e.style.display = "block";
    });
});