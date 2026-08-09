function showComponent(component) {

    let name = document.getElementById("component-name");
    let description = document.getElementById("component-description");

    if (component === "resistor") {
        name.innerText = "Resistor";
        description.innerText = "A resistor limits or controls the flow of electric current in a circuit.";
    }

    else if (component === "capacitor") {
        name.innerText = "Capacitor";
        description.innerText = "A capacitor stores electrical energy and releases it when needed.";
    }

    else if (component === "led") {
        name.innerText = "LED";
        description.innerText = "An LED produces light when electric current passes through it.";
    }

    else if (component === "diode") {
        name.innerText = "Diode";
        description.innerText = "A diode allows current to flow mainly in one direction.";
    }
}
function calculateResistance() {

    let band1 = document.getElementById("band1").value;
    let band2 = document.getElementById("band2").value;
    let multiplier = document.getElementById("multiplier").value;
    let tolerance = document.getElementById("tolerance").value;

    if (band1 === "" || band2 === "" || multiplier === "" || tolerance === "") {
        document.getElementById("result").innerText =
            "Please select all four color bands.";
        return;
    }

    let resistance = (Number(band1) * 10 + Number(band2)) * Number(multiplier);

    let value;

    if (resistance >= 1000000) {
        value = resistance / 1000000 + " MΩ";
    }
    else if (resistance >= 1000) {
        value = resistance / 1000 + " kΩ";
    }
    else {
        value = resistance + " Ω";
    }

    document.getElementById("result").innerText =
        "Resistance: " + value + " ±" + tolerance + "%";
}
function updateResistor() {

    let band1 = document.getElementById("band1");
    let band2 = document.getElementById("band2");
    let multiplier = document.getElementById("multiplier");
    let tolerance = document.getElementById("tolerance");

    document.getElementById("visual-band1").style.backgroundColor =
        band1.options[band1.selectedIndex].text;

    document.getElementById("visual-band2").style.backgroundColor =
        band2.options[band2.selectedIndex].text;

    document.getElementById("visual-band3").style.backgroundColor =
        multiplier.options[multiplier.selectedIndex].text;

    let toleranceText = tolerance.options[tolerance.selectedIndex].text;

    if (toleranceText.includes("Gold")) {
        document.getElementById("visual-band4").style.backgroundColor = "gold";
    }
    else if (toleranceText.includes("Silver")) {
        document.getElementById("visual-band4").style.backgroundColor = "silver";
    }
    else if (toleranceText.includes("Brown")) {
        document.getElementById("visual-band4").style.backgroundColor = "brown";
    }
    else if (toleranceText.includes("Red")) {
        document.getElementById("visual-band4").style.backgroundColor = "red";
    }
}
function searchComponents() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.getElementsByClassName("component-card");

    for (let i = 0; i < cards.length; i++) {

        let componentName = cards[i]
            .getElementsByTagName("h3")[0]
            .innerText
            .toLowerCase();

        if (componentName.includes(input)) {
            cards[i].style.display = "block";
        }
        else {
            cards[i].style.display = "none";
        }
    }
}
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    let button = document.getElementById("darkModeBtn");

    if (document.body.classList.contains("dark-mode")) {
        button.innerText = "☀️ Light Mode";
    }
    else {
        button.innerText = "🌙 Dark Mode";
    }
}
let currentQuestion = 0;
let quizScore = 0;

let questions = [
    {
        question: "Which component stores electrical energy?",
        options: ["Resistor", "Capacitor", "LED", "Diode"],
        answer: 1
    },

    {
        question: "Which component emits light?",
        options: ["Capacitor", "Resistor", "LED", "Diode"],
        answer: 2
    },

    {
        question: "Which component mainly allows current in one direction?",
        options: ["LED", "Diode", "Resistor", "Capacitor"],
        answer: 1
    },

    {
        question: "Which component limits current?",
        options: ["Resistor", "LED", "Diode", "Capacitor"],
        answer: 0
    },

    {
        question: "What does a capacitor store?",
        options: ["Light", "Sound", "Electrical energy", "Heat"],
        answer: 2
    }
];


function loadQuestion() {

    let question = questions[currentQuestion];

    document.getElementById("question").innerText =
        question.question;

    document.getElementById("option0").innerText =
        question.options[0];

    document.getElementById("option1").innerText =
        question.options[1];

    document.getElementById("option2").innerText =
        question.options[2];

    document.getElementById("option3").innerText =
        question.options[3];

    document.getElementById("quiz-result").innerText = "";

    document.getElementById("score").innerText =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;
}


function answerQuestion(selectedAnswer) {

    let question = questions[currentQuestion];

    if (selectedAnswer === question.answer) {

        quizScore++;

        document.getElementById("quiz-result").innerText =
            "✅ Correct!";
    }
    else {

        document.getElementById("quiz-result").innerText =
            "❌ Incorrect!";
    }

    setTimeout(function () {

        currentQuestion++;

        if (currentQuestion < questions.length) {

            loadQuestion();

        }
        else {

            document.getElementById("question").innerText =
                "🎉 Quiz Completed!";

            document.querySelector(".quiz-options").style.display =
                "none";

            document.getElementById("quiz-result").innerText =
                "Your score: " + quizScore + " / " + questions.length;

            document.getElementById("score").innerText =
                "Great job! Keep learning electronics.";

        }

    }, 1000);
}


loadQuestion();