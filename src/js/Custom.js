document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".menu-close").forEach(function (el) {
        el.addEventListener("click", function () {
            document.body.classList.remove("menu-open");
        });
    });

    document.querySelectorAll(".ham-icn").forEach(function (el) {
        el.addEventListener("click", function (e) {
            e.preventDefault();
            document.body.classList.toggle("menu-open");
        });
    });
});
