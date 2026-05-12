document.getElementById("networkForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim().toLowerCase();
    let department = document.getElementById("department").value.trim().toLowerCase();

    let issue = document.getElementById("issueType").value;
    let priority = document.getElementById("priority").value;
    let description = document.getElementById("description").value.trim();

    let validUsers = ["yash", "jeevan", "balaji", "vinod", "amaan"];

    let validDepartments = [
        "it",
        "network team",
        "administration",
        "computer science",
        "hr",
        "support team"
    ];

    if(name === "" || department === "" || issue === "" || priority === "" || description === ""){
        alert("Please fill all fields");
        return;
    }

    if(!validUsers.includes(name)){
        alert("User Not Found");
        return;
    }

    if(!validDepartments.includes(department)){
        alert("Department Not Found");
        return;
    }

    let ticketNumber = "NET" + Math.floor(Math.random() * 100000);

    let status = "Open";

    document.getElementById("output").style.display = "block";

    document.getElementById("output").innerHTML = `

        <h3>Request Submitted Successfully</h3>

        <p><b>Ticket ID:</b> ${ticketNumber}</p>

        <p><b>Employee:</b> ${name}</p>

        <p><b>Department:</b> ${department}</p>

        <p><b>Issue Type:</b> ${issue}</p>

        <p><b>Priority:</b> ${priority}</p>

        <p><b>Status:</b> ${status}</p>

        <p><b>Description:</b> ${description}</p>

    `;

    document.getElementById("networkForm").reset();

});