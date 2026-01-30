## Exercise: Temperature Conversion with User Input

Create two functions to convert temperatures between Celsius and Fahrenheit, using user input for the Celsius temperature. 

### Steps

1. Prompt the user to enter a Celsius temperature and assign the input to a variable named `userInput`.
2. Use `parseFloat` to convert the `userInput` string to a number and store it in a variable named `tempCelsius`.

3. Create a function named `celsiusToFahrenheit` that accepts a Celsius temperature as its input argument.
    - This function should use the following formula to convert the Celsius temperature value to Fahrenheit: 
      `(Celsius * (9/5)) + 32`
    - Return the Fahrenheit temperature as its output.

4. Create another function named `fahrenheitToCelsius` that accepts a Fahrenheit temperature as its input argument.
    - This function should use the following formula to convert the Fahrenheit temperature value to Celsius: 
      `(Fahrenheit - 32) * (5/9)`
    - Return the Celsius temperature as its output.

5. Call both functions with the `tempCelsius` value and log the results.

### Example Output

User input:
```
Enter a Celsius temperature: > 20
```

Output 1:
```
Converted 20°C to Fahrenheit: > 68°F
```

Output 2:
```
Converted 68°F to Celsius: > 20°C
```

<details>
<summary>Full Code</summary>

```javascript
const userInput = prompt('Enter a Celsius temperature:');
const tempCelsius = parseFloat(userInput);

function celsiusToFahrenheit(celsius) {
  const fahrenheit = (celsius * (9 / 5)) + 32;
  return fahrenheit;
}

function fahrenheitToCelsius(fahrenheit) {
  const celsius = (fahrenheit - 32) * (5 / 9);
  return celsius;
}

const tempFahrenheit = celsiusToFahrenheit(tempCelsius);
console.log(`Converted ${tempCelsius}°C to Fahrenheit: > ${tempFahrenheit}°F`);

const tempC = fahrenheitToCelsius(tempFahrenheit);
console.log(`Converted ${tempFahrenheit}°F to Celsius: > ${tempC}°C`);
```

</details>