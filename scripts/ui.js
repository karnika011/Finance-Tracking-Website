let records = [];
let editingId = null;
// Load records from local storage
let savedRecords = localStorage.getItem("financeRecords");
if (savedRecords != null) {
    records = JSON.parse(savedRecords);
}
// Save records
function saveRecords() {
    localStorage.setItem("financeRecords", JSON.stringify(records));
}
// Display records
function showRecords() {
    let table = document.querySelector("#records-table tbody");
    table.innerHTML = "";
    for (let i = 0; i < records.length; i++) {
        let record = records[i];
        let row = table.insertRow();
        row.insertCell(0).innerHTML = record.description;
        row.insertCell(1).innerHTML = "₹" + record.amount;
        row.insertCell(2).innerHTML = record.category;
        row.insertCell(3).innerHTML = record.date;
        let actionCell = row.insertCell(4);
        let editButton = document.createElement("button");
        editButton.innerHTML = "Edit";
        editButton.onclick = function() {
            editRecord(record.id);
        };
        actionCell.appendChild(editButton);
        let deleteButton = document.createElement("button");
        deleteButton.innerHTML = "Delete";
        deleteButton.onclick = function() {
            deleteRecord(record.id);
        };
        actionCell.appendChild(deleteButton);
    }
    updateDashboard();
}
// Update dashboard
function updateDashboard() {
    document.getElementById("total-records").innerHTML = records.length;
    let total = 0;
    for (let i = 0; i < records.length; i++) {
        total = total + Number(records[i].amount);
    }
    document.getElementById("total-spent").innerHTML = total.toFixed(2);
    // Find most used category
    let categories = {};
    for (let i = 0; i < records.length; i++) {
        let category = records[i].category;
        if (categories[category]) {
            categories[category]++;
        } else {
            categories[category] = 1;
        }
    }
    let topCategory = "-";
    let highest = 0;
    for (let category in categories) {
        if (categories[category] > highest) {
            highest = categories[category];
            topCategory = category;
        }
    }
    document.getElementById("top-category").innerHTML = topCategory;
}
// Add or edit record
document.getElementById("record-form").addEventListener("submit", function(event) {
    event.preventDefault();
    let description = document.getElementById("description").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;
    if (description == "" || amount == "" || date == "") {
        document.getElementById("form-error").innerHTML =
            "Please fill all the fields.";
        return;
    }
    if (editingId != null) {
        for (let i = 0; i < records.length; i++) {
            if (records[i].id == editingId) {
                records[i].description = description;
                records[i].amount = amount;
                records[i].category = category;
                records[i].date = date;
            }
        }
        editingId = null;
    } else {
        let newRecord = {
            id: Date.now(),
            description: description,
            amount: amount,
            category: category,
            date: date
        };
        records.push(newRecord);
    }
    saveRecords();
    document.getElementById("record-form").reset();
    document.getElementById("form-error").innerHTML = "";
    showRecords();
});
// Edit record
function editRecord(id) {
    for (let i = 0; i < records.length; i++) {
        if (records[i].id == id) {
            document.getElementById("description").value =
                records[i].description;
            document.getElementById("amount").value =
                records[i].amount;
            document.getElementById("category").value =
                records[i].category;
            document.getElementById("date").value =
                records[i].date;
            editingId = id;
            document.getElementById("description").focus();
        }
    }
}
// Delete record
function deleteRecord(id) {
    let answer = confirm("Do you want to delete this record?");
    if (answer == true) {
        for (let i = 0; i < records.length; i++) {
            if (records[i].id == id) {
                records.splice(i, 1);
            }
        }
        saveRecords();
        showRecords();
    }
}
// Show records when page opens
showRecords();