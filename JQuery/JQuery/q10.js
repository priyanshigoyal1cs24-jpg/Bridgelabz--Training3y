$(function () {
    // Demonstration list used to check uniqueness on the client side.
    const registeredEmails = ["demo@example.com", "user@example.com"];

    $("#registrationForm").on("submit", function (event) {
        event.preventDefault();
        const name = $("#name").val().trim();
        const email = $("#email").val().trim().toLowerCase();
        const password = $("#password").val();
        let valid = true;

        // Validate each field and highlight invalid values immediately.
        function setFieldState(field, isValid) {
            field.toggleClass("invalid", !isValid).toggleClass("valid", isValid);
            if (!isValid) valid = false;
        }

        setFieldState($("#name"), name.length > 0);
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setFieldState($("#email"), emailPattern.test(email) && !registeredEmails.includes(email));
        setFieldState($("#password"), password.length >= 8);

        if (valid) {
            registeredEmails.push(email);
            $("#result").removeClass("invalid").addClass("success").text("Registration successful!");
            this.reset();
            $("#registrationForm input").removeClass("valid");
        } else {
            $("#result").removeClass("success").addClass("out").text("Please correct the highlighted fields. Email must be valid and unique.");
        }
    });

    // Remove the invalid style while the user edits a field; validation runs on submit.
    $("#registrationForm input").on("input", function () {
        $(this).removeClass("invalid valid");
        $("#result").text("").removeClass("success out");
    });
});
