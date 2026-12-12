const startButton = document.getElementById("start-button");
const cleanupDog = document.getElementById("cleanup-dog");
const cleanupScreenElements = document.querySelectorAll(".cleanup-screen")
const hose = document.getElementById("firetruck-hose");
const treeBrush = document.getElementById("tree-brush");

startButton.addEventListener("click", () => {
    startButton.style.display = "none";
    cleanupScreenElements.forEach(e => {
        e.style.display = "block";
    });
});


let draggingHose = false;
let hoseX = 0;
let hoseY = 0;

hose.addEventListener("pointerdown", (e) => {
    draggingHose = true;
    hose.style.transition = "none";
    hose.style.cursor = "grabbing";
    hose.style.transformOrigin = "bottom center";

    const hoseRect = hose.getBoundingClientRect();
    hoseX = hoseRect.left + hoseRect.width / 2;
    hoseY = hoseRect.bottom;
})


let draggingTree = false;
let treeX = 0;
let treeY = 0;

treeBrush.addEventListener("pointerdown", (e) => {
    draggingTree = true;
    treeBrush.style.transition = "none";
    treeBrush.style.cursor = "grabbing";

    const treeRect = treeBrush.getBoundingClientRect();
    treeX = treeRect.left + treeRect.width / 2;
    treeY = treeRect.right + treeRect.height / 2;
})


window.addEventListener("pointermove", (e) => {
    if (draggingHose) {
        const diffX = e.clientX - hoseX;
        const diffY = e.clientY - hoseY;

        const stretch = Math.hypot(diffX, diffY);
        const angle = Math.atan2(diffY, diffX) * (180 / Math.PI) + 90;
        hose.style.height = Math.max(50, stretch) + "px";
        hose.style.rotate = angle + "deg";
    }
})


window.addEventListener("pointerup", (e) => {
    if (draggingHose) {
        draggingHose = false;
        hose.style.transition = "";
        hose.style.height = "100px";
        hose.style.rotate = "0deg";
        hose.style.cursor = "grab";
        hose.style.transition = "height 0.5s cubic-bezier(0, 0, 1, 1), rotate 0.5s cubic-bezier(0, 0, 1, 1)"
    }

})