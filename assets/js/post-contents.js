const contents = document.querySelector("[data-post-contents]");

if (contents) {
    const toggle = contents.querySelector(".post-contents__toggle");
    const toggleLabel = contents.querySelector(".post-contents__toggle-label");

    if (toggle && toggleLabel) {
        toggle.addEventListener("click", () => {
            const isOpen = contents.classList.toggle("is-open");

            toggle.setAttribute("aria-expanded", String(isOpen));
            toggleLabel.textContent = isOpen ? "[ Свернуть ]" : "[ Раскрыть ]";
        });
    }
}