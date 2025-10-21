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
// let weekNo = pageSections[0];
// let conversionType = pageSections[1];
// let author = pageSections[2];
let [weekNo, conversionType, author] = pageSections;
console.log(`Week No: ${weekNo} \nConversion Type: ${conversionType} \nAuthor: ${author}`);

let [origUOM, convertedUOM] = conversionType.split(" to ");
console.log(`Original UOM: ${origUOM}\nUOM to convert to: ${convertedUOM}`);

let origValue = prompt(`Please enter a value in ${origUOM}: `);

// Step 02: convert it to a different Unit of Measurement


// Step 03: respond back with the converted value.
alert(`${origValue} ${origUOM} converted to ${convertedUOM} is __TODO__`);