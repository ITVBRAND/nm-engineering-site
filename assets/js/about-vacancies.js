const vacanciesRoot = document.querySelector("[data-about-vacancies]");

if (vacanciesRoot) {
    vacanciesRoot.querySelectorAll(".about-vacancy__toggle").forEach((toggle) => {
        toggle.addEventListener("click", () => {
            const vacancy = toggle.closest(".about-vacancy");
            const willOpen = !vacancy.classList.contains("is-open");

            vacanciesRoot.querySelectorAll(".about-vacancy").forEach((item) => {
                item.classList.remove("is-open");
                const btn = item.querySelector(".about-vacancy__toggle");

                if (btn) {
                    btn.setAttribute("aria-expanded", "false");
                }
            });

            if (willOpen) {
                vacancy.classList.add("is-open");
                toggle.setAttribute("aria-expanded", "true");
            }
        });
    });
}