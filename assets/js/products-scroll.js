const productsSection = document.querySelector("[data-products-scroll]");

if (productsSection) {
    const track = productsSection.querySelector("[data-products-track]");
    const head = productsSection.querySelector(".products__head");
    const pin = productsSection.querySelector(".products__pin");
    const stage = productsSection.querySelector("[data-products-stage]");
    const cards = productsSection.querySelectorAll(".products__stage .products-card");

    const cardCount = cards.length;
    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    /** Viewport heights of scroll per slider step (between card indices). */
    const SCROLL_VH_PER_TRANSITION = 4.5;
    const DECRYPT_MS = 1700;
    const SCRAMBLE_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$#@%&";

    let scrollPosition = 0;
    let activeTextIndex = -1;
    let decryptProgress = 0;
    let decryptToken = 0;
    let decryptStart = 0;
    let decryptFrameId = 0;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const easeOutCubic = (value) => 1 - (1 - value) ** 3;

    const getScrollY = (event) => {
        if (event?.detail?.scroll != null) {
            return event.detail.scroll;
        }

        return window.scrollY || document.documentElement.scrollTop || 0;
    };

    const getScrollUnit = () => window.innerHeight;

    const getScrollSpan = () => (
        getScrollUnit() * SCROLL_VH_PER_TRANSITION * Math.max(cardCount - 1, 1)
    );

    const shouldEnhance = () => desktopQuery.matches && !reducedMotionQuery.matches;

    const getActiveCardIndex = (position) => clamp(Math.round(position), 0, cardCount - 1);

    const scrambleChar = (seed) => {
        const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
        const unit = value - Math.floor(value);

        return SCRAMBLE_CHARSET[Math.floor(unit * SCRAMBLE_CHARSET.length)];
    };

    const captureCopyField = (element) => {
        const featurePrefix = element.querySelector(":scope > span");

        if (featurePrefix) {
            const suffix = element.textContent.replace(featurePrefix.textContent, "").trim();

            return {
                element,
                kind: "feature",
                prefixHtml: featurePrefix.outerHTML,
                full: suffix,
            };
        }

        return {
            element,
            kind: "text",
            full: element.textContent.trim(),
        };
    };

    const cardCopies = Array.from(cards, (card) => ({
        fields: [...card.querySelectorAll(
            ".products-card__copy .products-card__kicker,"
            + ".products-card__copy .products-card__title,"
            + ".products-card__copy .products-card__text,"
            + ".products-card__copy .products-card__feature",
        )].map(captureCopyField),
        button: card.querySelector(".products-card__copy .btn"),
    }));

    cardCopies.forEach(({ button }) => {
        if (button && !button.dataset.productsLabel) {
            button.dataset.productsLabel = button.textContent.trim();
        }
    });

    const restoreField = (field) => {
        if (field.kind === "feature") {
            field.element.innerHTML = `${field.prefixHtml} ${field.full}`;
            return;
        }

        field.element.textContent = field.full;
    };

    const clearCardText = (index) => {
        cardCopies[index].fields.forEach((field) => {
            if (field.kind === "feature") {
                field.element.innerHTML = field.prefixHtml;
                return;
            }

            field.element.textContent = "";
        });
    };

    const restoreAllCopy = () => {
        cardCopies.forEach(({ fields, button }) => {
            fields.forEach(restoreField);

            if (button) {
                button.textContent = button.dataset.productsLabel || button.textContent;
                button.style.removeProperty("opacity");
                button.style.removeProperty("pointer-events");
            }
        });
    };

    const isPreservedScrambleChar = (char) => /\s/.test(char) || char === "-" || char === "—";

    const buildScrambledText = (full, lockedCount, seed) => {
        if (!full) {
            return "";
        }

        let output = "";

        for (let index = 0; index < full.length; index += 1) {
            const char = full[index];

            if (isPreservedScrambleChar(char)) {
                output += char;
                continue;
            }

            if (index < lockedCount) {
                output += char;
                continue;
            }

            output += scrambleChar(seed + index * 17.41);
        }

        return output;
    };

    const setFieldScrambled = (field, lockedCount, seed) => {
        if (lockedCount >= field.full.length) {
            restoreField(field);
            return;
        }

        const scrambled = buildScrambledText(field.full, lockedCount, seed);

        if (field.kind === "feature") {
            field.element.innerHTML = scrambled ? `${field.prefixHtml} ${scrambled}` : field.prefixHtml;
            return;
        }

        field.element.textContent = scrambled;
    };

    const applyDecryptProgress = (index, progress, timeSeed) => {
        const fields = cardCopies[index].fields;
        const safeProgress = clamp(progress, 0, 1);

        if (safeProgress >= 1) {
            fields.forEach(restoreField);
            return;
        }

        const totalChars = fields.reduce((sum, field) => sum + field.full.length, 0);
        const lockedTotal = Math.floor(totalChars * safeProgress);
        const seedBase = index * 10000 + decryptToken * 7919 + timeSeed * 0.05;

        if (lockedTotal <= 0) {
            fields.forEach((field, fieldIndex) => {
                setFieldScrambled(field, 0, seedBase + fieldIndex * 241);
            });
            return;
        }

        let lockedLeft = lockedTotal;

        fields.forEach((field, fieldIndex) => {
            const length = field.full.length;

            if (lockedLeft <= 0) {
                setFieldScrambled(field, 0, seedBase + fieldIndex * 241);
                return;
            }

            if (lockedLeft >= length) {
                restoreField(field);
                lockedLeft -= length;
                return;
            }

            setFieldScrambled(field, lockedLeft, seedBase + fieldIndex * 241);
            lockedLeft = 0;
        });
    };

    const stopDecrypt = () => {
        if (decryptFrameId) {
            cancelAnimationFrame(decryptFrameId);
            decryptFrameId = 0;
        }
    };

    const applySlideVisuals = () => {
        cards.forEach((card, index) => {
            const isTextActive = index === activeTextIndex;
            const revealOpacity = isTextActive ? decryptProgress : 0;
            const isActive = isTextActive || revealOpacity > 0.04;
            const isClickable = isTextActive && decryptProgress >= 0.85;

            card.style.setProperty("--media-opacity", String(revealOpacity));
            card.style.setProperty("--btn-opacity", isTextActive ? "1" : "0");
            card.style.zIndex = String(100 + Math.round(revealOpacity * 20) + (isTextActive ? 30 : 0) + index);
            card.classList.toggle("is-text-idle", !isTextActive);
            card.classList.toggle("is-interactive", isClickable);
            card.setAttribute("aria-hidden", isActive ? "false" : "true");
        });
    };

    const showInstantText = (index) => {
        cards.forEach((_, cardIndex) => {
            if (cardIndex === index) {
                cardCopies[cardIndex].fields.forEach(restoreField);
                return;
            }

            clearCardText(cardIndex);
        });
    };

    const renderDecryptFrame = (timestamp) => {
        const elapsed = timestamp - decryptStart;
        const rawProgress = clamp(elapsed / DECRYPT_MS, 0, 1);
        const progress = easeOutCubic(rawProgress);

        decryptProgress = progress;

        cards.forEach((_, index) => {
            if (index === activeTextIndex) {
                applyDecryptProgress(index, progress, timestamp);
                return;
            }

            clearCardText(index);
        });

        applySlideVisuals();

        if (rawProgress < 1) {
            decryptFrameId = requestAnimationFrame(renderDecryptFrame);
            return;
        }

        decryptFrameId = 0;
        decryptProgress = 1;
        applyDecryptProgress(activeTextIndex, 1, timestamp);
        applySlideVisuals();
    };

    const startDecrypt = (index) => {
        activeTextIndex = index;
        decryptToken += 1;
        decryptStart = performance.now();
        stopDecrypt();
        decryptProgress = 0;

        cards.forEach((_, cardIndex) => {
            if (cardIndex !== index) {
                clearCardText(cardIndex);
            }
        });

        applySlideVisuals();

        if (reducedMotionQuery.matches) {
            decryptProgress = 1;
            showInstantText(index);
            applySlideVisuals();
            return;
        }

        decryptFrameId = requestAnimationFrame(renderDecryptFrame);
    };

    const syncActiveCard = (position) => {
        const nextIndex = getActiveCardIndex(position);

        if (nextIndex === activeTextIndex) {
            if (!decryptFrameId && activeTextIndex >= 0) {
                decryptProgress = 1;
                applyDecryptProgress(activeTextIndex, 1, performance.now());
            }

            applySlideVisuals();
            return;
        }

        startDecrypt(nextIndex);
    };

    const resetCards = () => {
        stopDecrypt();
        activeTextIndex = -1;
        decryptProgress = 0;
        decryptToken = 0;

        cards.forEach((card) => {
            card.style.removeProperty("--media-opacity");
            card.classList.remove("is-interactive", "is-text-idle");
            card.style.removeProperty("--btn-opacity");
            card.removeAttribute("aria-hidden");
            card.style.zIndex = "";
        });

        restoreAllCopy();

        if (stage) {
            stage.style.minHeight = "";
        }
    };

    const measureStageHeight = () => {
        if (!cards.length) {
            return 0;
        }

        return Math.max(...Array.from(cards, (card) => card.offsetHeight));
    };

    const layout = () => {
        if (!track || !pin || !stage) {
            return;
        }

        track.style.minHeight = "";
        productsSection.classList.remove("is-enhanced");
        stage.style.minHeight = "";
        resetCards();

        if (!shouldEnhance()) {
            return;
        }

        const stageHeight = measureStageHeight();

        productsSection.classList.add("is-enhanced");
        stage.style.minHeight = `${stageHeight}px`;

        const scrollSpan = getScrollSpan();
        const headHeight = head ? head.offsetHeight : 0;

        track.style.minHeight = `${headHeight + pin.offsetHeight + scrollSpan}px`;

        update();
    };

    const update = (event) => {
        if (!track || !shouldEnhance() || cardCount < 2) {
            return;
        }

        const scrollY = getScrollY(event);
        const trackTop = track.getBoundingClientRect().top + scrollY;
        const headHeight = head ? head.offsetHeight : 0;
        const scrollSpan = getScrollSpan();
        const pinStart = trackTop + headHeight;

        if (scrollSpan <= 0) {
            scrollPosition = 0;
            syncActiveCard(0);
            return;
        }

        const progress = clamp((scrollY - pinStart) / scrollSpan, 0, 1);

        scrollPosition = progress * (cardCount - 1);
        syncActiveCard(scrollPosition);
    };

    window.addEventListener("nm-scroll", update, { passive: true });
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout);

    desktopQuery.addEventListener("change", layout);
    reducedMotionQuery.addEventListener("change", layout);

    layout();
}