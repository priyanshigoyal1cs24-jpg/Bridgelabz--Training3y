$(function () {
    let notificationsEnabled = false;

    // Delegated click handlers work for existing and dynamically added topic items.
    function topicClicked() {
        $("#message").text("Selected topic: " + $(this).contents().first().text().trim()).addClass("success");
    }
    $("#topics").on("click", ".topic", topicClicked);

    $("#subscribe").on("click", function () {
        notificationsEnabled = true;
        $("#status").text("Notifications are enabled.");
        $("#message").text("Subscription successful!").addClass("success");
    });

    $("#unsubscribe").on("click", function () {
        notificationsEnabled = false;
        $("#status").text("Notifications are disabled.");
        $("#message").text("You have unsubscribed.").addClass("success");
    });

    // Add a topic dynamically and attach a direct event with on().
    $("#addTopic").on("click", function () {
        const topic = $("#newTopic").val().trim();
        if (!topic) return alert("Please enter a topic.");
        const item = $("<li>", { class: "topic" }).text(topic + " ");
        const removeButton = $("<button>", { class: "remove", text: "Remove" });
        item.append(removeButton);
        $("#topics").append(item);
        item.on("click", topicClicked);
        $("#newTopic").val("");
        $("#message").text("Topic added successfully.").addClass("success");
    });

    // Demonstrate off() by detaching the remove handler from the selected topic.
    $("#topics").on("click", ".remove", function (event) {
        event.stopPropagation();
        const item = $(this).closest(".topic");
        item.off("click", topicClicked);
        item.remove();
        $("#message").text("Topic removed.").addClass("success");
    });
});
