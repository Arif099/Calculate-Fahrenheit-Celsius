// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const userInput = prompt('Temperature (°C): ');
const tempCelcius = parseFloat(userInput);

function celciusToFahrenheit(celcius) {
  const fahrenheit = celcius * (9 / 5) + 32;
  return fahrenheit;
}

function fahrenheitToCelcius(fahrenheit) {
  const celcius = (fahrenheit - 32) * (5 / 9);
  return celcius;
}

const tempFahrenheit = celciusToFahrenheit(tempCelcius);
console.log(`${tempCelcius}°C > ${tempFahrenheit}°F`);

const tempC = fahrenheitToCelcius(tempFahrenheit);
console.log(`${tempFahrenheit}°F > ${tempCelcius}°C`);
