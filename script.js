document.addEventListener("DOMContentLoaded", () => {

    /* Consistent custom controls for all three reels */
    document.querySelectorAll(".reel-frame").forEach((frame) => {
        const video = frame.querySelector("video");
        const button = frame.querySelector(".reel-toggle");
        const playIcon = button?.querySelector(".reel-toggle-play");
        const pauseIcon = button?.querySelector(".reel-toggle-pause");
        if (!video || !button) return;

        const syncState = () => {
            const playing = !video.paused && !video.ended;
            frame.classList.toggle("is-playing", playing);
            button.setAttribute("aria-label", `${playing ? "Pause" : "Play"} ${frame.querySelector(".media-number span")?.textContent || "video"}`);
            if (playIcon) playIcon.hidden = playing;
            if (pauseIcon) pauseIcon.hidden = !playing;
        };

        button.addEventListener("click", () => {
            if (video.paused || video.ended) {
                video.play().catch(() => syncState());
            } else {
                video.pause();
            }
        });
        video.addEventListener("play", syncState);
        video.addEventListener("pause", syncState);
        video.addEventListener("ended", syncState);
        syncState();
    });
    /*
    ================================================
    SMOOTH SCROLL
    ================================================
    */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach((link) => {

            link.addEventListener("click", (event) => {

                const targetId =
                    link.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(targetId);

                if (!target) {
                    return;
                }

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });


    /*
    ================================================
    SERVICE CARD BUTTONS
    ================================================
    */

    document
        .querySelectorAll(".service-card")
        .forEach((card) => {

            const button =
                card.querySelector(".service-plus");

            if (!button) {
                return;
            }

            button.addEventListener("click", (event) => {

                event.preventDefault();
                event.stopPropagation();

                card.classList.toggle("active");

            });

        });

});