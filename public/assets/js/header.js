const header = document.querySelector(".header");
const burger = document.querySelector(".header-burger__btn");
const menu = document.querySelector(".header-menu");

if (burger && menu && header) {
    burger.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");

        header.classList.toggle("is-open", isOpen);
        burger.setAttribute("aria-expanded", String(isOpen));
        document.body.style.overflow = isOpen ? "hidden" : "";
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("is-open");
            header.classList.remove("is-open");
            burger.setAttribute("aria-expanded", "false");
            document.body.style.overflow = "";
        });
    });
}

