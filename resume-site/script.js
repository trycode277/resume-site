
$(document).ready(function () {

    // Hide additional content
    $("#more").hide();

    // Show/hide additional content
    $("#moreBtn").click(function () {
        $("#more").slideToggle();
    });

    // Dark mode
    $("#themeBtn").click(function () {
        $("body").toggleClass("dark");
    });

    // Contact form submission
    $("#contactForm").submit(async function (e) {

        e.preventDefault();

        const form = this;
        const resultBox = $("#result");
        const submitBtn = $(form).find("button[type='submit']");

        // Validate name
        if ($("#name").val().trim().length < 3) {
            resultBox.text("Name needs at least 3 letters.");
            return;
        }

        // Browser validation
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        submitBtn.prop("disabled", true);
        submitBtn.text("Sending...");
        resultBox.text("Sending your message...");

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/dayanandks990@gmail.com",
                {
                    method: "POST",
                    body: new FormData(form),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            const responseText = await response.text();

            console.log("HTTP Status:", response.status);
            console.log("FormSubmit Response:", responseText);

            const data = JSON.parse(responseText);

            if (
                !response.ok ||
                (data.success !== true && data.success !== "true")
            ) {
                throw new Error(
                    data.message || "Message submission failed."
                );
            }

            resultBox.text(
                "Thank you! Your message has been sent successfully."
            );

            resultBox.css("color", "green");

            form.reset();

        } catch (error) {

            console.error("Contact Form Error:", error);

            resultBox.text(
                error.message || "Unable to send your message. Please try again."
            );

            resultBox.css("color", "red");

        } finally {

            submitBtn.prop("disabled", false);
            submitBtn.text("Send Message");

        }

    });

});
