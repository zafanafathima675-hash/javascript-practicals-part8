function convertTemperature(celsius) {

    let fahrenheit = (celsius * 9 / 5) + 32;

    return fahrenheit;
}
let result = convertTemperature(30);

console.log("Fahrenheit: " + result);