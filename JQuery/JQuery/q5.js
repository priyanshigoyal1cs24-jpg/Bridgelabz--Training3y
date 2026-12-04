$(function () {
    // A manager click highlights the direct employee reports in the same department.
    $(".manager").on("click", function () {
        $(this).siblings(".employee").toggleClass("highlight");
    });

    // The contact block is the next sibling of each employee name.
    $(".employee").not(".manager").hover(
        function () { $(this).children(".contact").stop(true, true).slideDown(120); },
        function () { $(this).children(".contact").stop(true, true).slideUp(120); }
    );

    // Use children() to style all members belonging to the selected department.
    $(".dept-title").on("click", function () {
        $(this).siblings(".members").children(".employee").toggleClass("selected");
    });

    // Select one random employee and highlight that employee's siblings.
    $(".random").on("click", function (event) {
        event.stopPropagation();
        const employees = $(this).closest(".members").children(".employee").not(".manager");
        const chosen = Math.floor(Math.random() * employees.length);
        employees.removeClass("highlight");
        employees.eq(chosen).addClass("highlight").siblings(".employee").addClass("highlight");
    });

    // Traverse to the team parent and find all employee descendants to collapse/expand.
    $("#collapseTeam").on("click", function () {
        const team = $(this).parent().find("#team");
        team.find(".department").toggle();
    });
});
