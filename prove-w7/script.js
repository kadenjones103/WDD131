const form = document.querySelector("#ticketForm");

const type = document.querySelector("#type");
const additionalField = document.querySelector("#additionalField");
const additionalLabel = document.querySelector("#additionalLabel");
const studentId = document.querySelector("#studentId");

const date = document.querySelector("#date");
const errors = document.querySelector("#errors");
const ticket = document.querySelector("#ticket");

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const todayString = `${year}-${month}-${day}`;

date.min = todayString;

type.addEventListener("change", () => {

    if (type.value === "student") {
        additionalField.classList.remove("hidden");

        additionalLabel.textContent = "Student I#";

        studentId.placeholder = "Enter your 9 digit I-number";

        studentId.maxLength = 9;

        studentId.required = true;

    } else if (type.value === "guest") {
        additionalField.classList.remove("hidden");

        additionalLabel.textContent = "Access Code";

        studentId.placeholder = "Enter EVENT131";

        studentId.maxLength = 8;

        studentId.required = true;

    } else {
        additionalField.classList.add("hidden");

        studentId.required = false;
    }

    studentId.value = "";

    errors.innerHTML = "";

    ticket.classList.add("hidden");
});

form.addEventListener("submit", (event) => {

    event.preventDefault();

    errors.innerHTML = "";

    ticket.classList.add("hidden");

    const errorMessages = [];

    if (date.value <= todayString) {
        errorMessages.push("Event date must be later than today.");
    }

    if (type.value === "student") {

        if (!/^\d{9}$/.test(studentId.value)) {
            errorMessages.push("Student I# must be 9 digits");
        }

    } else if (type.value === "guest") {

        if (studentId.value !== "EVENT131") {
            errorMessages.push("Access Code must be EVENT131");
        }

    }

    if (errorMessages.length > 0) {

        errorMessages.forEach((message) => {

            const paragraph = document.createElement("p");

            paragraph.textContent = message;

            errors.appendChild(paragraph);

        });

        return;
    }

    const firstName = document.querySelector("#firstName").value;

    const lastName = document.querySelector("#lastName").value;

    document.querySelector("#ticketName").textContent =
        `${firstName} ${lastName}`;

    document.querySelector("#ticketType").textContent =
        type.value;

    document.querySelector("#ticketDate").textContent =
        date.value;

    ticket.classList.remove("hidden");

});
