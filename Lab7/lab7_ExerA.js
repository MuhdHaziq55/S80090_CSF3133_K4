/* ---------- Slideshow (Part 1 fixes applied) ---------- */
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}
showSlides();

/* ---------- Part 2: progress bar, percentage text, Reset, "full" message ---------- */
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const progressText = document.getElementById("progress-text");
const message = document.getElementById("message");

// Updates the bar width, the percentage text and the full/not-full state
function updateProgress() {
    bar.style.width = progress + "%";
    progressText.textContent = progress + "%";
    if (progress >= 100) {
        message.textContent = "Registration full!";
        joinBtn.disabled = true;      // disable Join at 100%
    } else {
        message.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }
});

// Reset button: back to 0%, clears the message, re-enables Join
resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

/* ---------- Part 2: FAQ, each answer opens and closes independently ---------- */
const buttons = document.querySelectorAll(".collapsible");
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        // The answer panel is the element right after the clicked question button
        const panel = button.nextElementSibling;
        panel.classList.toggle("show");
    });
});
