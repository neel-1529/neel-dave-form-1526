// DECLARING VARIABLES

let submitBtn = document.getElementById("submit-button");
let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let message = document.getElementById("message");

// EMAIL REGEX
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// FUNCTION

function validateForm() {

    let data = {};
    let errors = [];


    // FULL NAME

    if (fullname.value.trim() !== "") {
        data.fullname = fullname.value;
    }
    else {
        errors.push("Full name is missing");
    }


    // EMAIL

    if (email.value.trim() !== "") {

        if (emailRegex.test(email.value)) {
            data.email = email.value;
        }
        else {
            errors.push("Email is invalid");
        }

    }
    else {
        errors.push("Email is missing");
    }


    // MESSAGE

    if (message.value.trim() !== "") {
        data.message = message.value;
    }
    else {
        errors.push("Message name is missing");
    }


    // FEEDBACK

    if (errors.length > 0) {

        console.log("ERRORS", errors);

    }
    else {

        console.log("COLLECTED DATA", data);

        fullname.value = "";
        email.value = "";
        message.value = "";

    }

}


// EVENT LISTENER

submitBtn.addEventListener("click", validateForm);