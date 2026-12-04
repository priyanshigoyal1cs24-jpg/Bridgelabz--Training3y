// jqV1 and jqV2 are independent jQuery references created with noConflict(true).
jqV1(function () {
    // Version 1 controls carousel rotation.
    let activeSlide = 0;
    const slides = jqV1(".slide");
    slides.hide().eq(activeSlide).show();
    jqV1("#nextSlide").on("click", function () {
        slides.eq(activeSlide).fadeOut(200);
        activeSlide = (activeSlide + 1) % slides.length;
        slides.eq(activeSlide).fadeIn(200);
    });

    // Version 1 highlights the widget selected by the user.
    jqV1(".widget").on("click", function () {
        jqV1(".widget").removeClass("active");
        jqV1(this).addClass("active");
    });
});

jqV2(function () {
    // Version 2 manages the notification modal.
    jqV2("#notify").on("click", function () { jqV2("#modal").fadeIn(200); });
    jqV2("#closeModal").on("click", function () { jqV2("#modal").fadeOut(200); });

    // Version 2 attaches tooltips on hover using the title attribute.
    jqV2(".widget").hover(
        function () { jqV2(this).attr("data-tooltip", jqV2(this).attr("title")); },
        function () { jqV2(this).removeAttr("data-tooltip"); }
    );
});
