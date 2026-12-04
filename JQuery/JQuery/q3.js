$(function () {
    // Click a question to show or hide its answer.
    $(".question").on("click", function () {
        $(this).next(".answer").slideToggle();
    });

    // Change question color on hover.
    $(".question").hover(
        function () { $(this).css("color", "#3159a6"); },
        function () { $(this).css("color", ""); }
    );

    // Double-click any question to collapse every answer.
    $(".question").on("dblclick", function () {
        $(".answer").slideUp();
    });

    // Focus and blur on an answer input update its parent question.
    $(".answer input").on("focus", function () {
        $(this).closest(".faq-item").find(".question").css("backgroundColor", "#fff0a8");
    }).on("blur", function () {
        $(this).closest(".faq-item").find(".question").css("backgroundColor", "");
    });
});
