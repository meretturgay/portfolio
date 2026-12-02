const detailPage = document.querySelector(".detail-page");
const detailPlaceholder = document.querySelector(".detail-placeholder");

const placeholderSizes = [
    { width: 523, height: 773 },
    { width: 523, height: 350 },
    { width: 420, height: 630 },
    { width: 500, height: 500 },
    { width: 360, height: 523 },
];

let currentImage = 0;

function showPlaceholder(index) {
    currentImage = (index + placeholderSizes.length) % placeholderSizes.length;
    const size = placeholderSizes[currentImage];
    const scale = Math.min(
        1,
        (window.innerWidth * 0.9) / size.width,
        (window.innerHeight * 0.75) / size.height,
    );

    detailPlaceholder.style.setProperty("--image-width", `${size.width * scale}px`);
    detailPlaceholder.style.setProperty("--image-height", `${size.height * scale}px`);
    detailPlaceholder.setAttribute("aria-label", `Platzhalterbild ${currentImage + 1} von ${placeholderSizes.length}`);
}

detailPage.addEventListener("pointermove", (event) => {
    detailPage.classList.toggle("is-left", event.clientX < window.innerWidth / 2);
    detailPage.classList.toggle("is-right", event.clientX >= window.innerWidth / 2);
});

detailPage.addEventListener("click", (event) => {
    if (event.target.closest(".navigation")) return;
    showPlaceholder(currentImage + (event.clientX < window.innerWidth / 2 ? -1 : 1));
});

window.addEventListener("resize", () => showPlaceholder(currentImage));

showPlaceholder(currentImage);
