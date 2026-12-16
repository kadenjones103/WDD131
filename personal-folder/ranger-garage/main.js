const projects = [

    {
        title: "Alternator Replacement",
        description: "Replaced the alternator to restore the charging system.",
        details: "The old alternator was replaced as part of the truck's electrical system repairs.",
        category: "Electrical",
        status: "Completed",
        date: "Date not recorded",
        image: "images/alternator.jpeg"
    },

    {
        title: "Starter Replacement",
        description: "Installed a replacement starter.",
        details: "The starter was replaced to help restore reliable engine starting.",
        category: "Electrical",
        status: "Completed",
        date: "Date not recorded",
        image: "images/Starter.avif"
    },

    {
        title: "Cooling System",
        description: "Inspecting and repairing the cooling system.",
        details: "The cooling system needs attention during the engine restoration process.",
        category: "Engine",
        status: "In Progress",
        date: "Date not recorded",
        image: "images/cooling.png"
    },

    {
        title: "Engine Repair",
        description: "Planning repairs to address engine and cooling issues.",
        details: "This project focuses on bringing the original 2.9L V6 engine back into good working condition.",
        category: "Engine",
        status: "In Progress",
        date: "Date not recorded",
        image: "images/General restoration.jpeg"
    }

];

const projectList = document.getElementById("project-list");
const recentProjectList = document.getElementById("recent-project-list");

const projectForm = document.getElementById("project-form");
const projectSearch = document.getElementById("project-search");
const categoryFilter = document.getElementById("category-filter");

const noResults = document.getElementById("no-results");
const projectMessage = document.getElementById("project-message");

let activeStatus = "All";

function createProjectImagePlaceholder(category) {

    const placeholder = document.createElement("div");

    placeholder.classList.add("project-image-placeholder");

    const title = document.createElement("strong");
    title.textContent = category.toUpperCase();

    const message = document.createElement("span");
    message.textContent = "PROJECT PHOTO";

    placeholder.appendChild(title);
    placeholder.appendChild(message);

    return placeholder;

}

const truckPhoto = document.getElementById("truck-photo");

truckPhoto.addEventListener("error", function() {

    const placeholder = document.createElement("div");

    placeholder.classList.add("truck-photo-placeholder");

    const title = document.createElement("strong");
    title.textContent = "YOUR RANGER PHOTO";

    const message = document.createElement("span");
    message.textContent = "Add a photograph named ranger.jpg inside the images folder.";

    placeholder.appendChild(title);
    placeholder.appendChild(message);

    truckPhoto.replaceWith(placeholder);

});

function createProjectCard(project, showDetails) {

    const card = document.createElement("article");

    card.classList.add("project-card");

    if (project.image !== "") {

        const image = document.createElement("img");

        image.src = project.image;
        image.alt = project.title;

        image.classList.add("project-image");

        image.addEventListener("error", function() {

            image.replaceWith(
                createProjectImagePlaceholder(project.category)
            );

        });

        card.appendChild(image);

    } else {

        card.appendChild(
            createProjectImagePlaceholder(project.category)
        );

    }

    const title = document.createElement("h3");

    title.textContent = project.title;

    const category = document.createElement("p");

    category.textContent = "Category: " + project.category;

    category.classList.add("project-meta", "project-category");

    const date = document.createElement("p");

    date.textContent = "Date: " + project.date;

    date.classList.add("project-meta");

    const description = document.createElement("p");

    description.textContent = project.description;

    const status = document.createElement("span");

    status.textContent = project.status;

    status.classList.add("status");


    if (project.status === "Completed") {

        status.classList.add("complete");

    } else if (project.status === "In Progress") {

        status.classList.add("in-progress");

    } else {

        status.classList.add("planned");

    }

    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(date);
    card.appendChild(description);
    card.appendChild(status);


    if (showDetails) {

        const details = document.createElement("div");

        details.classList.add("project-details");

        details.hidden = true;

        const detailsText = document.createElement("p");

        detailsText.textContent = project.details;

        const detailsButton = document.createElement("button");

        detailsButton.type = "button";

        detailsButton.textContent = "View Details";

        detailsButton.classList.add("details-button");

        detailsButton.setAttribute("aria-expanded", "false");

        detailsButton.addEventListener("click", function() {

            details.hidden = !details.hidden;

            if (details.hidden) {

                detailsButton.textContent = "View Details";

            } else {

                detailsButton.textContent = "Hide Details";

            }

            detailsButton.setAttribute(
                "aria-expanded",
                String(!details.hidden)
            );

        });


        details.appendChild(detailsText);

        card.appendChild(details);

        card.appendChild(detailsButton);

    }


    return card;

}

function displayProjectCards(projectArray, container, showDetails) {

    container.innerHTML = "";

    projectArray.forEach(function(project) {

        const card = createProjectCard(project, showDetails);

        container.appendChild(card);

    });

}

function displayProjects(projectArray) {

    displayProjectCards(projectArray, projectList, true);

}

function displayRecentProjects() {

    const recentProjects = projects.slice(0, 3);

    displayProjectCards(
        recentProjects,
        recentProjectList,
        false
    );

}

function filterProjects() {

    const searchTerm = projectSearch.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const matchingProjects = projects.filter(function(project) {

        const searchableText =
            project.title + " " +
            project.description + " " +
            project.category + " " +
            project.status;

        const matchesSearch =
            searchableText.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            project.category === selectedCategory;

        const matchesStatus =
            activeStatus === "All" ||
            project.status === activeStatus;

        return matchesSearch && matchesCategory && matchesStatus;

    });

    displayProjects(matchingProjects);

    if (matchingProjects.length === 0) {

        noResults.hidden = false;

    } else {

        noResults.hidden = true;

    }

}

projectSearch.addEventListener("input", filterProjects);

categoryFilter.addEventListener("change", filterProjects);

const statusButtons = document.querySelectorAll(".filter-button");

statusButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        activeStatus = button.dataset.status;

        statusButtons.forEach(function(otherButton) {

            otherButton.classList.remove("active");

            otherButton.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        filterProjects();

    });

});

projectForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const title = document.getElementById("project-title").value.trim();
    const description = document.getElementById("project-description").value.trim();
    const category = document.getElementById("project-category").value;
    const status = document.getElementById("project-status").value;
    const dateValue = document.getElementById("project-date").value;
    const image = document.getElementById("project-image").value.trim();

    if (
        title === "" ||
        description === "" ||
        category === "" ||
        status === ""
    ) {

        projectMessage.textContent = "Please complete all required fields.";

        return;

    }

    const newProject = {

        title: title,
        description: description,
        details: description,
        category: category,
        status: status,
        date: dateValue || "Date not recorded",
        image: image

    };

    projects.unshift(newProject);
    displayProjects(projects);
    displayRecentProjects();

    projectSearch.value = "";
    categoryFilter.value = "All";
    activeStatus = "All";

    statusButtons.forEach(function(button) {
        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");

    });

    statusButtons[0].classList.add("active");
    statusButtons[0].setAttribute("aria-pressed", "true");

    projectForm.reset();

    projectMessage.textContent = "Project added successfully!";
    noResults.hidden = true;

});

const maintenanceTasks = [

    {
        name: "Oil and filter change",
        completed: false
    },

    {
        name: "Coolant check",
        completed: false
    },

    {
        name: "Tire inspection",
        completed: false
    },

    {
        name: "Battery inspection",
        completed: false
    },

    {
        name: "Brake inspection",
        completed: false
    },

    {
        name: "Air filter replacement",
        completed: false
    }

];

const maintenanceList = document.getElementById("maintenance-list");
const maintenanceForm = document.getElementById("maintenance-form");
const maintenanceName = document.getElementById("maintenance-name");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const maintenanceMessage = document.getElementById("maintenance-message");

function displayMaintenanceTasks() {
    maintenanceList.innerHTML = "";

    maintenanceTasks.forEach(function(task) {
        const label = document.createElement("label");
        label.classList.add("maintenance-item");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const taskName = document.createElement("span");
        taskName.textContent = task.name;
        taskName.classList.add("task-name");

        const taskStatus = document.createElement("span");
        taskStatus.textContent = task.completed ? "Completed" : "Needed";
        taskStatus.classList.add("task-status");


        if (task.completed) {
            taskStatus.classList.add("completed");

        }

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;

            taskStatus.textContent = task.completed ? "Completed" : "Needed";

            if (task.completed) {
                taskStatus.classList.add("completed");

            } else {
                taskStatus.classList.remove("completed");

            }
            updateMaintenanceProgress();

        });

        label.appendChild(checkbox);
        label.appendChild(taskName);
        label.appendChild(taskStatus);

        maintenanceList.appendChild(label);

    });

}

maintenanceForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = maintenanceName.value.trim();

    if (name === "") {
        maintenanceMessage.textContent = "Please enter a task name.";
        return;

    }

    const newTask = {
        name: name,
        completed: false

    };

    maintenanceTasks.push(newTask);

    displayMaintenanceTasks();
    updateMaintenanceProgress();

    maintenanceForm.reset();

    maintenanceMessage.textContent = "Maintenance task added!";

});

function updateMaintenanceProgress() {
    const completedTasks = maintenanceTasks.filter(function(task) {
        return task.completed;

    });

    const completedCount = completedTasks.length;
    const totalTasks = maintenanceTasks.length;

    progressBar.max = totalTasks || 1;
    progressBar.value = completedCount;

    progressText.textContent =
        completedCount + "/" + totalTasks + " Complete";

    if (completedCount === totalTasks && totalTasks > 0) {
        maintenanceMessage.textContent = "All maintenance tasks are complete!";

    } else if (completedCount > 0) {
        maintenanceMessage.textContent = "Good progress! Keep going.";

    } else {
        maintenanceMessage.textContent = "Start checking off your maintenance tasks.";

    }

}

const serviceHistory = [];


const serviceHistoryList = document.getElementById("service-history-list");
const serviceForm = document.getElementById("service-form");
const serviceDate = document.getElementById("service-date");
const serviceItem = document.getElementById("service-item");
const serviceParts = document.getElementById("service-parts");
const serviceCost = document.getElementById("service-cost");
const serviceMessage = document.getElementById("service-message");

function displayServiceHistory() {

    serviceHistoryList.innerHTML = "";

    if (serviceHistory.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 4;
        cell.textContent = "No service records added yet.";
        row.appendChild(cell);
        serviceHistoryList.appendChild(row);
        return;

    }

    serviceHistory.forEach(function(record) {
        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        dateCell.textContent = record.date;

        const itemCell = document.createElement("td");
        itemCell.textContent = record.item;

        const partsCell = document.createElement("td");
        partsCell.textContent = record.parts;

        const costCell = document.createElement("td");
        costCell.textContent = formatCurrency(record.cost);


        row.appendChild(dateCell);
        row.appendChild(itemCell);
        row.appendChild(partsCell);
        row.appendChild(costCell);

        serviceHistoryList.appendChild(row);

    });

}


serviceForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const date = serviceDate.value;
    const item = serviceItem.value.trim();
    const parts = serviceParts.value.trim();
    const cost = Number(serviceCost.value);

    if (date === "" || item === "" || isNaN(cost) || cost < 0) {
        serviceMessage.textContent = "Please enter valid service information.";
        return;

    }

    const newRecord = {
        date: date,
        item: item,
        parts: parts || "None",
        cost: cost

    };

    serviceHistory.unshift(newRecord);

    displayServiceHistory();

    serviceForm.reset();

    serviceMessage.textContent = "Service record added successfully!";

});


const parts = [

    {
        name: "Alternator",
        price: 85.00
    },

    {
        name: "Starter",
        price: 65.00
    },

    {
        name: "Oil Filter",
        price: 12.00
    },

    {
        name: "Spark Plugs",
        price: 24.00
    }

];

const partsList = document.getElementById("parts-list");
const partsForm = document.getElementById("parts-form");
const partName = document.getElementById("part-name");
const partPrice = document.getElementById("part-price");
const totalCost = document.getElementById("total-cost");
const partsMessage = document.getElementById("parts-message");

function displayParts() {
    partsList.innerHTML = "";

    parts.forEach(function(part) {
        const partItem = document.createElement("div");

        partItem.classList.add("part-item");

        const name = document.createElement("span");
        name.textContent = part.name;

        const price = document.createElement("span");
        price.textContent = formatCurrency(part.price);

        partItem.appendChild(name);
        partItem.appendChild(price);

        partsList.appendChild(partItem);

    });

    calculatePartsTotal();

}


partsForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = partName.value.trim();
    const price = Number(partPrice.value);

    if (name === "" || isNaN(price) || price <= 0) {
        partsMessage.textContent = "Enter a part name and valid price.";
        return;

    }

    const newPart = {
        name: name,
        price: price

    };

    parts.push(newPart);

    displayParts();

    partsForm.reset();

    partsMessage.textContent = "Part added successfully!";

});

function calculatePartsTotal() {

    const total = parts.reduce(function(sum, part) {
        return sum + part.price;
    }, 0);

    totalCost.textContent = formatCurrency(total);

}

function formatCurrency(amount) {
    return "$" + amount.toFixed(2);

}

displayProjects(projects);

displayRecentProjects();

displayMaintenanceTasks();

updateMaintenanceProgress();

displayServiceHistory();

displayParts();