function validateInputs(name, price, category) {
    const errors = [];

   if (!name || name.trim().length === 0) {
        errors.push("Food name cannot be empty.");
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0 || priceNum >= 5000) {
        errors.push("Food amount must be a number greater than 0 and less than 5000.");
    }

    if (!category || category.trim() === "") {
        errors.push("Food type must be selected.");
    }

    return errors;
}

function doSomething() {
    const foodName = document.getElementById("mm-name").value;
    const foodPrice = document.getElementById("mm-price").value;
    const foodCategory = document.getElementById("mm-category").value;

    const errors = validateInputs(foodName, foodPrice, foodCategory);
    if (errors && errors.length > 0) {
        alert(errors.join("\n"));
    } else {
        document
            .querySelector("#menu-maker-tracker")
            .appendChild(generateTableRow(foodName, foodPrice, foodCategory));
    }
}

function generateTableRow(name, price, category) {
    const nameText = document.createTextNode(name);
    const priceText = document.createTextNode(price);
    const categoryText = document.createTextNode(category);

    const nameCell = document.createElement("td")
    const priceCell = document.createElement("td")
    const categoryCell = document.createElement("td")

    nameCell.appendChild(nameText)
    priceCell.appendChild(priceText)
    categoryCell.appendChild(categoryText)

    const tableRow = document.createElement("tr");

    tableRow.appendChild(nameCell)
    tableRow.appendChild(priceCell)
    tableRow.appendChild(categoryCell)

    return tableRow
}

document
    .querySelector("#log-btn")
    .addEventListener("click", doSomething);