function validateInputs(name, price, type) {
    const errors = [];

    if (name.trim() <= 0) {
        errors.push("Food name cannot be empty.");
    }
    if (price <= 0 || price >= 5000) {
        errors.push("Food amount must be a greater than 0 and less than 5000.");
    }
    if (type === null || type === undefined) {
        errors.push("Food type must be selected.");
    }
}

function doSomething() {
    const foodName = document.getElementById("fbt-name").value;
    const foodPrice = document.getElementById("fbt-price").value;
    const foodType = document.getElementById("fbt-type").value;

    const errors = validateInputs(foodName, foodPrice, foodType);
    if (errors && errors.length > 0) {
        alert(errors.join("\n"));
    } else {
        document
            .querySelector("#food-budget-tracker")
            .appendChild(generateTableRow(foodName, foodPrice, foodType));
    }
}

function generateTableRow(name, price, type) {
    const nameText = document.createTextNode(name);
    const priceText = document.createTextNode(price);
    const typeText = document.createTextNode(type);

    const nameCell = document.createElement("td");
    const priceCell = document.createElement("td"); 
    const typeCell = document.createElement("td");

    nameCell.appendChild(nameText);
    priceCell.appendChild(priceText);
    typeCell.appendChild(typeText);

    const tableRow = document.createElement("tr");

    tableRow.appendChild(nameCell);
    tableRow.appendChild(priceCell);
    tableRow.appendChild(typeCell);

    return tableRow;
}

document
    .querySelector("#log-btn")
    .addEventListener("click", doSomething);