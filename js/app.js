document.addEventListener("DOMContentLoaded", () => {

const pageFlip = new St.PageFlip(
    document.getElementById("flipbook"),
    {
        width: 600,
        height: 850,

        // ←重要
        size: "fixed",

        // 表紙あり
        showCover: true,

        // PCでは見開き固定
        usePortrait: false,

        mobileScrollSupport: true,

        drawShadow: true,

        maxShadowOpacity: 0.5,

        flippingTime: 800
    }
);

pageFlip.loadFromHTML(
    document.querySelectorAll(".page")
);

const pageInfo =
    document.getElementById("pageInfo");

// ページ番号更新
pageFlip.on("flip", (e) => {

    pageInfo.textContent =
        `${e.data + 1} / ${pageFlip.getPageCount()}`;

});

// 次へ
document
    .getElementById("nextBtn")
    .addEventListener("click", () => {

        pageFlip.flipNext();

    });

// 前へ
document
    .getElementById("prevBtn")
    .addEventListener("click", () => {

        pageFlip.flipPrev();

    });

});