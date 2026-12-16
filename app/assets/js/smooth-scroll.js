(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis = null;

    if (!prefersReducedMotion && typeof Lenis !== "undefined") {
        lenis = new Lenis({
            lerp: 0.1,
            smoothWheel: true,
            wheelMultiplier: 1,
        });

        window.__nmLenis = lenis;

        document.documentElement.classList.add("has-lenis");

        const tick = (time) => {
            lenis.raf(time);
            requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);

        lenis.on("scroll", ({ scroll }) => {
            window.dispatchEvent(new CustomEvent("nm-scroll", { detail: { scroll } }));
        });
    }

    if (!lenis) {
        window.addEventListener("scroll", () => {
            window.dispatchEvent(new CustomEvent("nm-scroll", {
                detail: { scroll: window.scrollY },
            }));
        }, { passive: true });
    }

    const scrollToTarget = (target) => {
        if (!target) {
            return;
        }

        const offset = -parseFloat(getComputedStyle(document.body).paddingTop) || 0;

        if (lenis) {
            lenis.scrollTo(target, { offset });
            return;
        }

        target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    document.addEventListener("click", (event) => {
        const link = event.target.closest('a[href^="#"]');

        if (!link) {
            return;
        }

        const hash = link.getAttribute("href");

        if (!hash || hash === "#") {
            return;
        }

        const target = document.querySelector(hash);

        if (!target) {
            return;
        }

        event.preventDefault();
        scrollToTarget(target);
    });

    window.addEventListener("load", () => {
        if (lenis) {
            lenis.resize();
        }
    });

    window.addEventListener("resize", () => {
        if (lenis) {
            lenis.resize();
        }
    });
})();