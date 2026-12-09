/* ---------- Section 5: progress bar for the sign-up form ---------- */
const form = document.getElementById("signup-form");
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMsg = document.getElementById("status");

// All required fields: name, e-mail, phone and the select (4 fields = 25% each)
const fields = document.querySelectorAll("#signup-form [required]");

// Counts the filled fields and updates the bar, the text and the message
function updateProgress() {
    let filled = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filled++;
        }
    });
    const percent = (filled / fields.length) * 100;
    bar.style.width = percent + "%";
    progressText.textContent = percent + "%";
    // At 100% show the ready message, otherwise clear it
    statusMsg.textContent = percent === 100 ? "Ready to submit!" : "";
}

// 'input' fires on typing (and clearing) and on select changes,
// so the bar goes up when a field is filled and down when it is cleared
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Submit: stop the page reloading and thank the visitor
form.addEventListener("submit", function (event) {
    event.preventDefault();
    statusMsg.textContent = "Thank you for joining KampusFit!";
    form.reset();
    bar.style.width = "0%";
    progressText.textContent = "0%";
});

updateProgress(); // set the correct starting state