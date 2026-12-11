const process = document.querySelector("[data-process]");

if (process) {
    const track = process.querySelector("[data-process-track]");
    const pin = process.querySelector(".process__pin");
    const steps = process.querySelectorAll(".process__step");
    const texts = process.querySelectorAll(".process__text");
    const fill = process.querySelector(".process__fill");
    const hits = process.querySelectorAll(".process__hit");

    const stepCount = steps.length;
    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const setFill = (index) => {
        if (!fill || !stepCount) {
            return;
        }

        fill.style.width = `${((index + 1) / stepCount) * 100}%`;
    };

    const activate = (index, { revealAll = false } = {}) => {
        const safeIndex = clamp(index, 0, stepCount - 1);

        steps.forEach((step, stepIndex) => {
            const isVisible = revealAll || stepIndex <= safeIndex;

            step.classList.toggle("is-active", isVisible);
        });

        texts.forEach((text, textIndex) => {
            const isVisible = revealAll || textIndex <= safeIndex;

            text.classList.toggle("is-active", isVisible);
        });

        setFill(revealAll ? stepCount - 1 : safeIndex);
        process.classList.toggle("is-complete", revealAll);
    };

    hits.forEach((hit, index) => {
        hit.addEventListener("click", () => activate(index));
    });

    const getScrollY = (event) => {
        if (event?.detail?.scroll != null) {
            return event.detail.scroll;
        }

        return window.scrollY || document.documentElement.scrollTop || 0;
    };

    const getStepScrollDistance = () => window.innerHeight * 0.65;

    const layout = () => {
        if (!track || !pin) {
            return;
        }

        if (!desktopQuery.matches || prefersReducedMotion) {
            track.style.minHeight = "";
            activate(stepCount - 1, { revealAll: true });
            return;
        }

        const scrollSpan = getStepScrollDistance() * (stepCount - 1);

        track.style.minHeight = `${pin.offsetHeight + scrollSpan}px`;
        update();
    };

    const update = (event) => {
        if (!track || !desktopQuery.matches || prefersReducedMotion) {
            return;
        }

        const scrollY = getScrollY(event);
        const trackTop = track.offsetTop;
        const scrollRange = track.offsetHeight - window.innerHeight;

        if (scrollRange <= 0) {
            activate(0);
            return;
        }

        const progress = clamp((scrollY - trackTop) / scrollRange, 0, 1);

        if (progress >= 1) {
            activate(stepCount - 1, { revealAll: true });
            return;
        }

        process.classList.remove("is-complete");

        const index = Math.min(stepCount - 1, Math.floor(progress * stepCount));

        activate(index);
    };

    window.addEventListener("nm-scroll", update, { passive: true });
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout);

    desktopQuery.addEventListener("change", layout);

    layout();
}