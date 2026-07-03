let projects = JSON.parse(localStorage.getItem("projects")) || [];
let current = -1;

showProjects();

function save() {
    localStorage.setItem("projects", JSON.stringify(projects));
}

function showProjects() {
    let data = "";

    projects.forEach((p, i) => {
        data += `
        <div class="project">
            <span>${p.name}</span>
            <div>
                <button class="open" onclick="openProject(${i})">Open</button>
            </div>
        </div>`;
    });

    document.getElementById("projects").innerHTML = data;
}

function addProject() {
    let name = document.getElementById("projectName").value;

    if (name == "") return;

    projects.push({
        name: name,
        logs: []
    });

    document.getElementById("projectName").value = "";

    save();
    showProjects();
}

function openProject(i) {
    current = i;

    document.getElementById("currentProject").innerHTML =
        projects[i].name;

    showLogs();
}

function showLogs() {

    let data = "";

    projects[current].logs.forEach((log, i) => {

        data += `
        <div class="log">
            <b>${log.task}</b><br>
            ${log.date} ${log.time}<br><br>

            <button class="delete" onclick="deleteLog(${i})">
            Delete
            </button>
        </div>`;

    });

    document.getElementById("logs").innerHTML = data;
}

function addLog() {

    if (current == -1) {
        alert("Select Project First");
        return;
    }

    let task = document.getElementById("logText").value;
    let date = document.getElementById("logDate").value;
    let time = document.getElementById("logTime").value;

    if (task == "" || date == "" || time == "") return;

    projects[current].logs.push({
        task,
        date,
        time
    });

    document.getElementById("logText").value = "";
    document.getElementById("logDate").value = "";
    document.getElementById("logTime").value = "";

    save();
    showLogs();
}

function deleteLog(i) {

    projects[current].logs.splice(i, 1);

    save();
    showLogs();
}