document.addEventListener("DOMContentLoaded", () => {

const pageFlip = new St.PageFlip(
    document.getElementById("flipbook"),
    {
        width: 600,
        height: 850,

        size: "fixed",

        showCover: true,

        // スマホ時1ページ表示
        usePortrait: true,

        mobileScrollSupport: true,

        drawShadow: true,

        maxShadowOpacity: 0.4,

        flippingTime: 700,

        autoSize: true
    }
);

pageFlip.loadFromHTML(
    document.querySelectorAll(".page")
);

const pageInfo =
    document.getElementById("pageInfo");

pageFlip.on("flip", (e) => {

    pageInfo.textContent =
        `${e.data + 1} / ${pageFlip.getPageCount()}`;

});

document
    .getElementById("nextBtn")
    .addEventListener("click", () => {

        pageFlip.flipNext();

    });

document
    .getElementById("prevBtn")
    .addEventListener("click", () => {

        pageFlip.flipPrev();

    });

});
