let applications = JSON.parse(localStorage.getItem("applications")) || [];

displayApplications();

function addApplication() {

    const company = document.getElementById("company").value;
    const role = document.getElementById("role").value;
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    if(company === "" || role === "" || date === ""){
        alert("Please fill all fields");
        return;
    }

    applications.push({
        company,
        role,
        date,
        status
    });

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    displayApplications();

    document.getElementById("company").value = "";
    document.getElementById("role").value = "";
    document.getElementById("date").value = "";
}

function displayApplications(){

    const tableBody =
        document.getElementById("tableBody");

    if(!tableBody) return;

    tableBody.innerHTML = "";

    applications.forEach((app,index)=>{

        tableBody.innerHTML += `
        <tr>
            <td>${app.company}</td>
            <td>${app.role}</td>
            <td>${app.date}</td>
            <td>${app.status}</td>
            <td>
                <button
                class="delete-btn"
                onclick="deleteApplication(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function deleteApplication(index){

    applications.splice(index,1);

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    displayApplications();
}