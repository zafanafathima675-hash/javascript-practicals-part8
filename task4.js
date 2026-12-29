function calculateAverage(mark1, mark2, mark3) {

    let total = mark1 + mark2 + mark3;

    let average = total / 3;

    return average;
}

let result = calculateAverage(80, 70, 90);

console.log("Average Marks: " + result);