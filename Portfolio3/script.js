console.log("Script Loaded Successfully");
const text = [
    "Java Developer",
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "Web Developer"
];

let count = 0;
let index = 0;
let current = "";
let letter = "";

(function type() {

    if (count === text.length) {
        count = 0;
    }

    current = text[count];
    letter = current.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if (letter.length === current.length) {

        count++;
        index = 0;

        setTimeout(type, 1200);

    } else {

        setTimeout(type, 100);

    }

})();

// email
// Initialize EmailJS
// Initialize EmailJS
emailjs.init("RR5W6lnHDWSyBw5Vz");

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const notification = document.createElement("div");
    notification.className = "notification";
    document.body.appendChild(notification);

    function showNotification(message, success = true) {

        notification.textContent = message;
        notification.style.background = success ? "#16a34a" : "#dc2626";
        notification.classList.add("show");

        setTimeout(() => {
            notification.classList.remove("show");
        }, 3000);
    }

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const button = contactForm.querySelector("button");

        button.disabled = true;
        button.innerHTML = "Sending...";

        emailjs.sendForm(
            "service_bdtylda",
            "template_l3o5q64",
            this
        )
        .then(function () {

            showNotification("✅ Message Sent Successfully!");

            contactForm.reset();

            button.disabled = false;
            button.innerHTML = "Send Message";

        })
        .catch(function (error) {

            console.error(error);

            showNotification("❌ Failed to Send Message!", false);

            button.disabled = false;
            button.innerHTML = "Send Message";
        });

    });

}