const productsSection = document.querySelector("[data-products-scroll]");

if (productsSection) {
    const track = productsSection.querySelector("[data-products-track]");
    const stack = productsSection.querySelector("[data-products-stack]");
    const cards = stack ? stack.querySelectorAll("[data-products-card]") : [];

    const cardCount = cards.length;
    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    /** Viewport heights of scroll before the next card stacks on top. */
    const SCROLL_VH_PER_CARD = 1.2;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const shouldEnhance = () => desktopQuery.matches && !reducedMotionQuery.matches;

    const getStickyTop = () => {
        if (!cards.length) {
            return 0;
        }

        const topValue = getComputedStyle(cards[0]).top;

        return Number.parseFloat(topValue) || 0;
    };

    const resetEnhancement = () => {
        productsSection.classList.remove("is-enhanced");

        cards.forEach((card) => {
            card.style.removeProperty("margin-bottom");
            card.classList.remove("is-stack-active");
            card.removeAttribute("aria-hidden");
        });

        if (track) {
            track.style.minHeight = "";
        }
    };

    const layout = () => {
        resetEnhancement();

        if (!shouldEnhance() || !stack || cardCount < 2) {
            return;
        }

        productsSection.classList.add("is-enhanced");

        const slotScrollHeight = window.innerHeight * SCROLL_VH_PER_CARD;

        cards.forEach((card, index) => {
            if (index < cardCount - 1) {
                card.style.marginBottom = `${slotScrollHeight}px`;
            }
        });
    };

    const getCoverProgress = () => {
        const stickyTop = getStickyTop();
        const progress = [];

        for (let index = 0; index < cardCount - 1; index += 1) {
            const card = cards[index];
            const nextCard = cards[index + 1];
            const nextTop = nextCard.getBoundingClientRect().top;
            const cardHeight = card.offsetHeight;
            const rangeStart = stickyTop + Math.min(cardHeight * 0.92, window.innerHeight * 0.55);
            const rangeEnd = stickyTop;

            if (rangeStart <= rangeEnd) {
                progress.push(nextTop <= rangeEnd ? 1 : 0);
                continue;
            }

            progress.push(clamp((rangeStart - nextTop) / (rangeStart - rangeEnd), 0, 1));
        }

        return progress;
    };

    const update = () => {
        if (!shouldEnhance() || cardCount < 2) {
            return;
        }

        const coverProgress = getCoverProgress();
        let frontIndex = 0;

        coverProgress.forEach((value, index) => {
            if (value >= 0.35) {
                frontIndex = index + 1;
            }
        });

        cards.forEach((card, index) => {
            const isActive = index === frontIndex;

            card.classList.toggle("is-stack-active", isActive);
            card.setAttribute("aria-hidden", index > frontIndex ? "true" : "false");
        });
    };

    window.addEventListener("nm-scroll", update, { passive: true });
    window.addEventListener("resize", () => {
        layout();
        update();
    }, { passive: true });
    window.addEventListener("load", () => {
        layout();
        update();
    });

    desktopQuery.addEventListener("change", () => {
        layout();
        update();
    });
    reducedMotionQuery.addEventListener("change", () => {
        layout();
        update();
    });

    layout();
    update();
}