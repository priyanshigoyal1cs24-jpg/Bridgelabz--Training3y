$(function () {
    // Highlight the product card when it is clicked.
    $(".product").on("click", function (event) {
        if (!$(event.target).hasClass("favorite")) $(this).toggleClass("highlight");
        if ($(this).data("stock") === "no") alert("Sorry, this product is out of stock.");
    });

    // Reveal extra product information while the pointer is over a card.
    $(".product").hover(
        function () { $(this).find(".details").stop(true, true).slideDown(150); },
        function () { $(this).find(".details").stop(true, true).slideUp(150); }
    );

    // Toggle the selected class on the favorite control.
    $(".favorite").on("click", function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
        $(this).text($(this).hasClass("selected") ? "♥ Favorited" : "♡ Favorite");
    });

    // Attribute selector styles products that have a discount data attribute.
    $('[data-discount]').css({ backgroundColor: "#fff7e8", borderColor: "#e58b32" });
});
