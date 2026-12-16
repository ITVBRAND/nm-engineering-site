const process = document.querySelector("[data-process]");

if (process) {
    const track = process.querySelector("[data-process-track]");
    const pin = process.querySelector(".process__pin");
    const scroll = process.querySelector("[data-process-scroll]");
    const panels = process.querySelectorAll(".process__panel");
    const steps = process.querySelectorAll(".process__step");
    const texts = process.querySelectorAll(".process__text");
    const fill = process.querySelector(".process__fill");
    const hits = process.querySelectorAll(".process__hit");

    const stepCount = steps.length;
    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const isMobile = () => !desktopQuery.matches;

    const setFill = (index) => {
        if (!fill || !stepCount) {
            return;
        }

        fill.style.width = `${((index + 1) / stepCount) * 100}%`;
    };

    const activateDesktop = (index, { revealAll = false } = {}) => {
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

    const activateMobile = (index, { revealAll = false } = {}) => {
        const safeIndex = revealAll ? stepCount - 1 : clamp(index, 0, stepCount - 1);

        panels.forEach((panel, panelIndex) => {
            panel.classList.toggle("is-active", panelIndex === safeIndex);
        });

        steps.forEach((step) => step.classList.add("is-active"));
        texts.forEach((text) => text.classList.add("is-active"));

        setFill(safeIndex);
        process.classList.toggle("is-complete", revealAll);
    };

    const activate = (index, options = {}) => {
        if (isMobile()) {
            activateMobile(index, options);
            return;
        }

        activateDesktop(index, options);
    };

    const getCarouselMaxScroll = () => {
        if (!scroll) {
            return 0;
        }

        return Math.max(0, scroll.scrollWidth - scroll.clientWidth);
    };

    const syncCarousel = (progress) => {
        if (!scroll || !isMobile()) {
            return;
        }

        const safeProgress = clamp(progress, 0, 1);
        const maxLeft = getCarouselMaxScroll();
        const targetLeft = safeProgress * maxLeft;

        if (Math.abs(scroll.scrollLeft - targetLeft) > 0.5) {
            scroll.scrollLeft = targetLeft;
        }

        const index = Math.round(safeProgress * (stepCount - 1));

        activateMobile(index, { revealAll: safeProgress >= 1 });
    };

    const getScrollY = (event) => {
        if (event?.detail?.scroll != null) {
            return event.detail.scroll;
        }

        return window.scrollY || document.documentElement.scrollTop || 0;
    };

    const getStepScrollDistance = () => {
        const ratio = isMobile() ? 0.85 : 0.65;

        return window.innerHeight * ratio;
    };

    const getScrollSpan = () => getStepScrollDistance() * (stepCount - 1);

    const getReleasePadding = () => (isMobile() ? window.innerHeight * 0.4 : 0);

    const getDesktopProgress = (scrollY) => {
        const trackTop = track.offsetTop;
        const scrollRange = track.offsetHeight - window.innerHeight;

        if (scrollRange <= 0) {
            return 0;
        }

        return clamp((scrollY - trackTop) / scrollRange, 0, 1);
    };

    const getMobileCarouselProgress = (scrollY) => {
        const trackTop = track.offsetTop;
        const scrollSpan = getScrollSpan();

        if (scrollSpan <= 0) {
            return 0;
        }

        return clamp((scrollY - trackTop) / scrollSpan, 0, 1);
    };

    const layout = () => {
        if (!track || !pin) {
            return;
        }

        track.style.minHeight = "";

        if (prefersReducedMotion) {
            activate(stepCount - 1, { revealAll: true });
            return;
        }

        const scrollSpan = getScrollSpan();
        const releasePadding = getReleasePadding();
        const basePinHeight = pin.offsetHeight;

        track.style.minHeight = `${basePinHeight + scrollSpan + releasePadding}px`;

        if (window.__nmLenis) {
            window.__nmLenis.resize();
        }

        update();
    };

    const update = (event) => {
        if (!track || prefersReducedMotion) {
            return;
        }

        const scrollY = getScrollY(event);

        if (isMobile()) {
            syncCarousel(getMobileCarouselProgress(scrollY));
            return;
        }

        const progress = getDesktopProgress(scrollY);

        if (progress >= 1) {
            activate(stepCount - 1, { revealAll: true });
            return;
        }

        process.classList.remove("is-complete");

        const index = Math.min(stepCount - 1, Math.floor(progress * stepCount));

        activate(index);
    };

    hits.forEach((hit, index) => {
        hit.addEventListener("click", () => {
            if (isMobile()) {
                return;
            }

            activateDesktop(index);
        });
    });

    window.addEventListener("nm-scroll", update, { passive: true });
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", () => {
        layout();
        requestAnimationFrame(update);
    });

    desktopQuery.addEventListener("change", layout);

    layout();
}