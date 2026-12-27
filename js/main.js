document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");
    if (toggle && nav) {
        toggle.addEventListener("click", () => nav.classList.toggle("open"));
    }

    const btn = document.getElementById("backToTop");
    if (btn) {
        window.addEventListener("scroll", () => {
            btn.style.display = window.scrollY > 300 ? "block" : "none";
        });
        btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
});// JavaScript Document

// 範例：類似這種會自動開彈窗的程式碼
const hash = window.location.hash;
if (hash) {
    // 裡面可能會呼叫 openLandmarkModal(...)、btn.click() 或 .classList.add('show')
}
