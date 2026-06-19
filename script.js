let totalStudents = 0;

function addStudent(){

    let name =
        document.getElementById("studentName").value;

    let email =
        document.getElementById("studentEmail").value;

    let age =
        document.getElementById("studentAge").value;

    if(name === "" || email === "" || age === ""){
        alert("Please fill all fields");
        return;
    }

    let table =
        document.getElementById("tableBody");

    let row =
        table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = email;
    row.insertCell(2).innerHTML = age;

    let deleteCell =
        row.insertCell(3);

    deleteCell.innerHTML =
        "<button onclick='deleteStudent(this)'>Delete</button>";

    totalStudents++;

    document.getElementById("totalStudents")
        .innerText = totalStudents;

    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentAge").value = "";
}

function deleteStudent(button){

    let row =
        button.parentNode.parentNode;

    row.remove();

    totalStudents--;

    document.getElementById("totalStudents")
        .innerText = totalStudents;
}