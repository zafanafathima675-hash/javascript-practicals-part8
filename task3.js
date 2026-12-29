function findLargest(num1, num2, num3) {

    let largest;

    if (num1 > num2 && num1 > num3) {

        largest = num1;

    } else if (num2 > num1 && num2 > num3) {

        largest = num2;

    } else {

        largest = num3;
    }

    return largest;
}

let result = findLargest(10, 50, 30);

console.log("Largest Number: " + result);