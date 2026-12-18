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

/* Decorative Y2K cursor follows the reader's scroll through a curved path. */
document.addEventListener("DOMContentLoaded", () => {
    const cursor = document.querySelector(".scroll-cursor");
    const sprite = cursor?.querySelector("img");
    if (!cursor || !sprite) return;
    const route = [
        { x: .035, y: .64 }, { x: .82, y: .2 }, { x: .7, y: .76 },
        { x: .14, y: .24 }, { x: .88, y: .56 }, { x: .38, y: .83 }
    ];
    const whiteCursor = "Assets/Icons/y2k-cursor-white.png";
    const blackCursor = "Assets/Icons/y2k-cursor-black.png";
    let frame = 0;
    const moveCursor = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        const position = progress * (route.length - 1);
        const from = Math.floor(position), to = Math.min(from + 1, route.length - 1), blend = position - from;
        const x = route[from].x + (route[to].x - route[from].x) * blend;
        const y = route[from].y + (route[to].y - route[from].y) * blend;
        const left = Math.max(8, Math.min(window.innerWidth - 36, x * window.innerWidth));
        const top = Math.max(12, Math.min(window.innerHeight - 48, y * window.innerHeight));
        cursor.style.transform = `translate3d(${left}px,${top}px,0) rotate(${(blend - .5) * 18}deg)`;
        const dark = Math.floor(progress * 5) % 2 === 1;
        sprite.src = dark ? blackCursor : whiteCursor;
        cursor.classList.toggle("is-dark", dark);
        frame = 0;
    };
    const requestMove = () => { if (!frame) frame = window.requestAnimationFrame(moveCursor); };
    window.addEventListener("scroll", requestMove, { passive: true });
    window.addEventListener("resize", requestMove);
    requestMove();
});
