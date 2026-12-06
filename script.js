
// 1. FAQ accordion

const faqBoxes = document.querySelectorAll(".faqbox");

const faqAnswers = [
    "Netflix is a streaming service that offers a wide variety of TV shows, movies, anime and documentaries.",
    "Netflix offers different subscription plans. The price depends on the plan you choose.",
    "You can watch movies, TV shows, documentaries, anime and much more.",
    "You can watch Netflix on your smart TV, phone, tablet, laptop and other supported devices."
];

faqBoxes.forEach((box, index) => {
    box.style.cursor = "pointer";

    box.addEventListener("click", () => {
        let answer = box.querySelector(".faq-answer");

        // Close an already-open answer
        if (answer) {
            answer.remove();
            return;
        }

        // Close other open answers
        document.querySelectorAll(".faq-answer").forEach(item => {
            item.remove();
        });

        // Create and display the selected answer
        answer = document.createElement("p");
        answer.className = "faq-answer";
        answer.textContent = faqAnswers[index];

        answer.style.padding = "15px";
        answer.style.color = "white";
        answer.style.backgroundColor = "#2d2d2d";
        answer.style.margin = "0";

        box.after(answer);
    });
});


// 2. Email validation for Get Started

const emailInput = document.querySelector(".hero-buttons input");
const getStartedButton = document.querySelector(".btn-red");

getStartedButton.addEventListener("click", () => {
    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        alert("Please enter your email address.");
    } 
    else if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
    } 
    else {
        alert("Email accepted! This is a frontend demo.");
    }
});


// 3. Sign In button

const signInButton = document.querySelector(".btn-red-sm");

signInButton.addEventListener("click", () => {
    alert("Sign In functionality is a demo and does not connect to an account.");
});


// 4. Update page title in browser console

console.log("Netflix UI Clone loaded successfully!");
