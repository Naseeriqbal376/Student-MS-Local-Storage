
// Step 1: Load saved data from Local Storage

let students = JSON.parse(
    localStorage.getItem("students")
) || [];


// Step 2: Save data in Local Storage

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// Step 3: Add Student

function addStudent() {

    const input = document.getElementById("name");

    const name = input.value.trim();

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    students.push(name);

    saveStudents();

    input.value = "";

    displayStudents();

}


// Step 4: Display Students

function displayStudents() {

    const list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {

        const li = document.createElement("li");

        li.textContent = student + " ";

        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.className = "edit";

        editBtn.onclick = function() {

            const newName = prompt(
                "Enter new name",
                students[index]
            );

            if (newName !== null && newName.trim() !== "") {

                students[index] = newName.trim();

                saveStudents();

                displayStudents();

            }

        };


        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete";

        deleteBtn.onclick = function() {

            students.splice(index, 1);

            saveStudents();

            displayStudents();

        };


        li.appendChild(editBtn);

        li.appendChild(deleteBtn);

        list.appendChild(li);

    });

}


// Step 5: Display saved data when page loads

displayStudents();
