document.addEventListener("DOMContentLoaded", () => {
    const subtitle = document.getElementById("subtitle");
    if (!subtitle) return;

    const fullText = subtitle.textContent.trim();
    subtitle.textContent = "";

    let idx = 0;

    function typeNext() {
        if (idx <= fullText.length) {
            subtitle.textContent = fullText.slice(0, idx);
            idx++;
            setTimeout(typeNext, 40); // typing speed
        }
    }

    typeNext();
});
