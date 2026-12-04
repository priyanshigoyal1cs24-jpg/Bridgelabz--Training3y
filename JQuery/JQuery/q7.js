$(function () {
    // Filter the course list on every keyup event and count the visible matches.
    $("#search").on("keyup", function () {
        const term = $(this).val().trim().toLowerCase();
        let matches = 0;
        $(".course").each(function () {
            const original = $(this).data("original") || $(this).text();
            $(this).data("original", original);
            const found = original.toLowerCase().includes(term);
            $(this).toggle(found);
            $(this).css("backgroundColor", found && term ? "#fff0a8" : "");
            if (found) {
                matches++;
                if (term) {
                    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                    $(this).html(original.replace(new RegExp("(" + escaped + ")", "ig"), "<mark>$1</mark>"));
                } else {
                    $(this).text(original);
                }
            }
        });
        $("#count").text("Showing " + matches + " matching course(s)");
    });

    // Clearing restores all original course names and visibility.
    $("#clear").on("click", function () {
        $("#search").val("").trigger("keyup");
    });
});
