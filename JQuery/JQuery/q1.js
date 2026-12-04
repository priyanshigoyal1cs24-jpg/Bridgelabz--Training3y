$(function () {
    // Choose a greeting based on the visitor's local time.
    const hour = new Date().getHours();
    let message = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
    $("#greeting").text(message + "!");

    // Clicking the greeting displays an alert.
    $("#greeting").on("click", function () {
        alert("Hello! Thanks for visiting our website.");
    });

    // Replace the time-based greeting with a motivational quote.
    $("#changeGreeting").on("click", function () {
        $("#greeting").text("Believe in yourself — great things take time.");
    });

    // Toggle the welcome paragraph and update the button label.
    $("#toggleWelcome").on("click", function () {
        $("#welcomeMessage").toggle();
        $(this).text($("#welcomeMessage").is(":visible") ? "Hide Welcome Message" : "Show Welcome Message");
    });
});
