const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const studentId = document.getElementById("studentId");
const count = document.getElementById("count");
const search = document.getElementById("search");

let students = [];

// ================= LOAD STUDENTS =================

async function loadStudents() {

    const res = await fetch("/api/students");

    students = await res.json();

    displayStudents(students);

}

// ================= DISPLAY STUDENTS =================

function displayStudents(data) {

    table.innerHTML = "";

    count.innerText = data.length;

    data.forEach(student => {

        table.innerHTML += `

        <tr>

            <td>${student.name}</td>

            <td>${student.rollNo}</td>

            <td>${student.department}</td>

            <td>${student.year}</td>

            <td>${student.email}</td>

            <td>${student.phone}</td>

            <td>

                <button
                class="update-btn"
                onclick="editStudent('${student._id}')">
                Update
                </button>

                <button
                class="delete-btn"
                onclick="deleteStudent('${student._id}')">
                Delete
                </button>

            </td>

        </tr>

        `;

    });

}

// ================= SEARCH =================

function searchStudent() {

    const value = search.value.toLowerCase();

    const filtered = students.filter(student =>

        student.name.toLowerCase().includes(value) ||

        student.rollNo.toLowerCase().includes(value) ||

        student.department.toLowerCase().includes(value)

    );

    displayStudents(filtered);

}

// ================= ADD / UPDATE =================

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const student = {

        name: document.getElementById("name").value,

        rollNo: document.getElementById("rollNo").value,

        department: document.getElementById("department").value,

        year: document.getElementById("year").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value

    };

    if(studentId.value){

        await fetch("/api/students/" + studentId.value,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(student)

        });

        alert("Student Updated Successfully");

    }else{

        await fetch("/api/students",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(student)

        });

        alert("Student Added Successfully");

    }

    form.reset();

    studentId.value="";

    loadStudents();

});

// ================= DELETE =================

async function deleteStudent(id){

    if(confirm("Delete this student?")){

        await fetch("/api/students/" + id,{

            method:"DELETE"

        });

        alert("Student Deleted Successfully");

        loadStudents();

    }

}

// ================= EDIT =================

async function editStudent(id){

    const res = await fetch("/api/students/" + id);

    const student = await res.json();

    studentId.value = student._id;

    document.getElementById("name").value = student.name;

    document.getElementById("rollNo").value = student.rollNo;

    document.getElementById("department").value = student.department;

    document.getElementById("year").value = student.year;

    document.getElementById("email").value = student.email;

    document.getElementById("phone").value = student.phone;

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

loadStudents();