let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
    updateProductivity();
}

function addTask() {
    let text = document.getElementById("taskInput").value.trim();
    let type = document.getElementById("taskType").value;

    if (text === "") return;

    tasks.push({
        text: text,
        type: type,
        completed: false
    });

    document.getElementById("taskInput").value = "";
    saveAndRender();
}

function displayTasks() {
    let daily = document.getElementById("dailyList");
    let weekly = document.getElementById("weeklyList");
    let monthly = document.getElementById("monthlyList");

    daily.innerHTML = "";
    weekly.innerHTML = "";
    monthly.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleTask(${index})"
                  class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>
            <button onclick="deleteTask(${index})">X</button>
        `;

        if (task.type === "daily") daily.appendChild(li);
        if (task.type === "weekly") weekly.appendChild(li);
        if (task.type === "monthly") monthly.appendChild(li);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

function updateProductivity() {
    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;

    let percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    document.getElementById("productivity").innerText =
        `You completed ${percent}% of your tasks`;
}

// Initial load
displayTasks();
updateProductivity();