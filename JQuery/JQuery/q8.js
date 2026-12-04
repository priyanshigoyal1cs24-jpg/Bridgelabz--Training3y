$(function () {
    let postNumber = 3;

    // Append a new article at the end of the post list.
    $("#addPost").on("click", function () {
        postNumber++;
        $("#posts").append("<article class='post'><h2>New Blog Post " + postNumber + "</h2><p>A newly added post about web development.</p></article>");
    });

    // Prepend a featured article so it appears before all existing posts.
    $("#featured").on("click", function () {
        $("#posts").prepend("<article class='post featured'><h2>Featured Post</h2><p>Our featured story about learning and technology.</p></article>");
    });

    // Remove the last article from the list.
    $("#removePost").on("click", function () {
        $("#posts").children(".post").last().remove();
    });

    // Insert a tag before and after the first post using the requested methods.
    $("#addTag").on("click", function () {
        const first = $("#posts").children(".post").first();
        first.before("<p class='tag'>Editor's pick</p>");
        first.after("<p class='tag'>#Learning</p>");
    });

    // Highlight posts containing selected keywords.
    $("#highlight").on("click", function () {
        $(".post").each(function () {
            const content = $(this).text().toLowerCase();
            if (content.includes("jquery") || content.includes("javascript")) $(this).addClass("highlight");
        });
    });
});
