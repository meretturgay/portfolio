const hoverCard = document.querySelector(".project-placeholder--interactive");
const hoverBackground = document.querySelector(".hover-background");
const backgroundRectangle = document.querySelector(".hover-background__rectangle");

const smoothingTime = 0.38;
let cardBounds;
let backgroundWidth;
let backgroundHeight;
let pointerX = 0.5;
let pointerY = 0.5;
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;
let animationFrame = null;
let previousFrameTime = 0;
let hasPosition = false;

function measureElements() {
    cardBounds = hoverCard.getBoundingClientRect();
    const backgroundBounds = backgroundRectangle.getBoundingClientRect();
    backgroundWidth = backgroundBounds.width;
    backgroundHeight = backgroundBounds.height;
}

function updateTarget() {
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const movementStrength = 0.68;
    const desiredX = viewportWidth / 2 + (0.5 - pointerX) * backgroundWidth * movementStrength;
    const desiredY = viewportHeight / 2 + (0.5 - pointerY) * backgroundHeight * movementStrength;
    const centerX = Math.min(backgroundWidth / 2, Math.max(viewportWidth - backgroundWidth / 2, desiredX));
    const centerY = Math.min(backgroundHeight / 2, Math.max(viewportHeight - backgroundHeight / 2, desiredY));

    targetX = centerX - viewportWidth / 2;
    targetY = centerY - viewportHeight / 2;
}

function setPosition(x, y) {
    backgroundRectangle.style.setProperty("--background-x", `${x}px`);
    backgroundRectangle.style.setProperty("--background-y", `${y}px`);
}

function animatePosition(time) {
    if (!previousFrameTime) previousFrameTime = time;
    const elapsed = Math.min((time - previousFrameTime) / 1000, 0.05);
    previousFrameTime = time;

    const progress = 1 - Math.exp(-elapsed / smoothingTime);
    currentX += (targetX - currentX) * progress;
    currentY += (targetY - currentY) * progress;

    if (Math.abs(targetX - currentX) < 0.15 && Math.abs(targetY - currentY) < 0.15) {
        currentX = targetX;
        currentY = targetY;
        setPosition(currentX, currentY);
        animationFrame = null;
        previousFrameTime = 0;
        return;
    }

    setPosition(currentX, currentY);
    animationFrame = requestAnimationFrame(animatePosition);
}

function startAnimation() {
    if (animationFrame === null) {
        previousFrameTime = 0;
        animationFrame = requestAnimationFrame(animatePosition);
    }
}

function setPointerPosition(event) {
    pointerX = Math.min(1, Math.max(0, (event.clientX - cardBounds.left) / cardBounds.width));
    pointerY = Math.min(1, Math.max(0, (event.clientY - cardBounds.top) / cardBounds.height));
    updateTarget();
}

hoverCard.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;

    measureElements();
    setPointerPosition(event);
    hoverBackground.classList.add("is-visible");

    if (!hasPosition) {
        currentX = targetX;
        currentY = targetY;
        setPosition(currentX, currentY);
        hasPosition = true;
    } else {
        startAnimation();
    }
});

hoverCard.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    setPointerPosition(event);
    startAnimation();
});

hoverCard.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    hoverBackground.classList.remove("is-visible");
    if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    animationFrame = null;
    previousFrameTime = 0;
});

window.addEventListener("resize", () => {
    if (!hoverBackground.classList.contains("is-visible")) return;

    measureElements();
    updateTarget();
    startAnimation();
});
