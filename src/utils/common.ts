// SCROLL
export function handleScroll(e: React.MouseEvent<HTMLElement, MouseEvent>, id: string, offset = 0) {
    e.preventDefault();
    scrollTo(id, offset);
}

export function scrollTo(id: string, offset = 0) {
    const el = document.getElementById(id);
    if (!el) return;

    let buffer = offset;
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const height = navbar.offsetHeight;          // includes padding + border
        buffer += height
    }

    const top = el.getBoundingClientRect().top + window.scrollY - buffer;

    scrollToWithEasing(top);
    // window.scrollTo({
    //     top,
    //     behavior: 'smooth',
    // });,\n
}

function scrollToWithEasing(targetY: number, duration = 1000) {
    const startY = window.scrollY;
    const diff = targetY - startY;
    const startTime = performance.now();

    // Cubic Bézier
    const ease = (t: number) => {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    function step(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const eased = ease(progress);
        window.scrollTo(0, startY + diff * eased);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}
