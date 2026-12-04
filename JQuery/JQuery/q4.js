$(function () {
    // Basic controls target the first banner or all banners as specified.
    $("#hide").on("click", function () { $(".banner").first().hide(); });
    $("#show").on("click", function () { $(".banner").show(); });
    $("#slideUp").on("click", function () { $(".banner").slideUp(); });
    $("#slideDown").on("click", function () { $(".banner").slideDown(); });
    $("#fadeOut").on("click", function () { $(".banner").fadeOut(500); });
    $("#fadeIn").on("click", function () { $(".banner").fadeIn(500); });

    // Rotate through banners every five seconds with fade effects.
    let current = 0;
    $(".banner").hide().eq(current).show();
    setInterval(function () {
        const banners = $(".banner");
        banners.eq(current).fadeOut(400, function () {
            current = (current + 1) % banners.length;
            banners.eq(current).fadeIn(400);
        });
    }, 5000);
});
