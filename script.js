
// Study Sprint Planner

let subjects = [];

// for Elements
const subjectName = document.getElementById("subjectName");
const examDate = document.getElementById("examDate");
const chapters = document.getElementById("chapters");
const difficulty = document.getElementById("difficulty");

const addBtn = document.getElementById("addBtn");
const generateBtn = document.getElementById("generateBtn");

const subjectTable = document.getElementById("subjectTable");
const planContainer = document.getElementById("planContainer");
const dailyHours = document.getElementById("dailyHours");


// Add Subject
addBtn.addEventListener("click", function () {

    let name = subjectName.value.trim();
    let exam = examDate.value;
    let chapterCount = parseInt(chapters.value);
    let level = difficulty.value;

    if (name === "" || exam === "" || isNaN(chapterCount)) {
        alert("Please fill in all fields.");
        return;
    }

    // Create Object
    let subject = {
        name: name,
        exam: exam,
        chapters: chapterCount,
        difficulty: level
    };

    // Save
    subjects.push(subject);

    // Table
    displaySubjects();

    // Inputs
    subjectName.value = "";
    examDate.value = "";
    chapters.value = "";
    difficulty.value = "Medium";

});

// Display Subjects

function displaySubjects() {

    subjectTable.innerHTML = "";

    subjects.forEach(function (subject, index) {

        let row = `
        <tr>

            <td>${subject.name}</td>

            <td>${subject.exam}</td>

            <td>${subject.chapters}</td>

            <td>${subject.difficulty}</td>

            <td>

                <button
                class="delete-btn"
                onclick="deleteSubject(${index})">

                Delete

                </button>

            </td>

        </tr>
        `;

        subjectTable.innerHTML += row;

    });

}

// here for Delete Subject

function deleteSubject(index) {

    subjects.splice(index, 1);

    displaySubjects();

}
// here Generate Study Plan

generateBtn.addEventListener("click", function () {

    if (subjects.length === 0) {

        alert("Please add at least one subject.");

        return;

    }

    planContainer.innerHTML = "";

    let today = new Date();

    subjects.forEach(function (subject) {

        let exam = new Date(subject.exam);

        let difference = exam - today;

        let daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

        if (daysLeft <= 0) {

            daysLeft = 1;

        }

        // Chapter Per Day
        let chaptersPerDay = Math.ceil(subject.chapters / daysLeft);

        // For Difficulty Multiplier
        let multiplier = 1;

        if (subject.difficulty === "Medium") {

            multiplier = 1.2;

        }

        if (subject.difficulty === "Hard") {

            multiplier = 1.5;

        }

        let hours = Number(dailyHours.value);

        let suggestedHours =
            Math.min(
                hours,
                Math.ceil(chaptersPerDay * multiplier)
            );

        // For Plan Card

        let card = document.createElement("div");

        card.className = "plan-card";

        card.innerHTML = `

        <h3>${subject.name}</h3>

        <p><strong>Exam Date:</strong> ${subject.exam}</p>

        <p><strong>Days Left:</strong> ${daysLeft}</p>

        <p><strong>Total Chapters:</strong> ${subject.chapters}</p>

        <p><strong>Difficulty:</strong> ${subject.difficulty}</p>

        <p><strong>Study:</strong> ${chaptersPerDay} chapter(s) per day.</p>

        <p><strong>Suggested Study Time:</strong> ${suggestedHours} hour(s) per day.</p>

        `;

        planContainer.appendChild(card);

    });

});