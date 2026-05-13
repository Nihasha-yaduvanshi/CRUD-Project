const API = "http://localhost:5000/students";

async function addStudent() {

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, age, course })
    });

    loadStudents();
}


async function deleteStudent(id) {
    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    loadStudents();
}


function editStudent(id) {
    let name = prompt("Enter new name:");
    let age = prompt("Enter new age:");
    let course = prompt("Enter new course:");

    fetch(API + "/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, age, course })
    }).then(() => {
        loadStudents();
    });
}


async function loadStudents() {

    const res = await fetch(API);
    const students = await res.json();

    let output = "";

    students.forEach((student) => {

        output += `
            <div class="student-card">
                <h3>${student.name}</h3>
                <p>Age: ${student.age}</p>
                <p>Course: ${student.course}</p>

                <button class="delete-btn" onclick="deleteStudent('${student._id}')">Delete</button>
                <button class="edit-btn" onclick="editStudent('${student._id}')">Edit</button>
            </div>
        `;
    });

    document.getElementById("data").innerHTML = output;
}

loadStudents();