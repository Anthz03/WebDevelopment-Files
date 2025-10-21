// 1 get the conversion from and to from the title
let [fromUOM, toUOM] = document.title.split(" - ")[1].split(" to ");
// ^ array destructuring ^ 

let origValue = parseFloat(
  prompt(`Enter a value in ${fromUOM} to convert to ${toUOM}`)
);

// let conversionMap = {
//   "ftoc": (x) => x - 32 * 5 /9,
//   "ctof": ... 
// }

let result;

if (fromUOM === "Celsius" && toUOM === "Fahrenheit") {
  result = (origValue * 9) / 5 + 32;
} else if (fromUOM === "Fahrenheit" && toUOM === "Celsius") {
  result = ((origValue - 32) * 5) / 9;
} else if (fromUOM === "Yard" && toUOM === "Meter") {
  result = origValue * 0.9144; 
} else if (fromUOM === "Meter" && toUOM === "Yard") {
  result = origValue * 1.09361;
} else if (fromUOM === "Stone" && toUOM === "Kilogram") {
  result = origValue * 6.35029; 
} else if (fromUOM === "Hours" && toUOM === "Milliseconds") {
  result = origValue * 3600000; 
} else if (fromUOM === "Minutes" && toUOM === "Hours") {
  result = origValue / 60; 
} else if (fromUOM === "Stone" && toUOM === "Pounds") {
  result = origValue * 14; 
}

alert(`${origValue} ${fromUOM} converted to ${toUOM} is ${result}`);

