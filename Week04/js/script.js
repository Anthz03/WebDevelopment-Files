/*
  User Story: Ask the user for the original value
    then, convert it to a different Unit of Measurement
    then, respond back with the converted value.
*/

// Step 01: Ask the user for the original value:

// experiment: find out which page you are currently on:
let pageTitle = document.title;
console.log(`Page Title: ${pageTitle}`);

let pageSections = pageTitle.split(" - ");
console.log(`Page Sections: ${pageSections}`);

// Week02 - Farenheit to Celsius - Kyle Magalona
// let weekNo = pageSections[0]; (Week02)
// let conversionType = pageSections[1]; (Farenheit to Celsius)
// let author = pageSections[2]; (Kyle Magalona)
let [weekNo, conversionType, author] = pageSections;
console.log(`Week No: ${weekNo} \nConversion Type: ${conversionType} \nAuthor: ${author}`);

let [origUOM, convertedUOM] = conversionType.split(" to ");
console.log(`Original UOM: ${origUOM}\nUOM to convert to: ${convertedUOM}`);

let origValue = prompt(`Please enter a value in ${origUOM} to convert to ${convertedUOM}: `);

let convertedValue;
// Step 02: convert it to a different Unit of Measurement
if (origUOM === "Fahrenheit" && convertedUOM === "Celsius"){
  convertedValue = (origValue - 32) * 5/9
} else if (origUOM === "Celsius" && convertedUOM === "Fahrenheit"){
  convertedValue = (origValue * 9/5) + 32
} else if (origUOM === "Meter" && convertedUOM === "Yard"){
  convertedValue = (origValue * 1.09361)
} else if (origUOM === "Yard" && convertedUOM === "Meter"){
  convertedValue = (origValue) * 0.9144
}

// Step 03: respond back with the converted value.
alert(`${origValue} ${origUOM} converted to ${convertedUOM} is ${convertedValue}`);