function markAttendance(){

    let name = document.getElementById("studentName").value;

    if(name === ""){
        alert("Enter student name");
        return;
    }

    let li = document.createElement("li");

    li.textContent = name + " - Present";

    document.getElementById("attendanceList").appendChild(li);

    document.getElementById("studentName").value = "";
}