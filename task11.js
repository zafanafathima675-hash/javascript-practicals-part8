function calculateBill(units) {

    let bill = 0;

    if (units <= 60) {

        bill = units * 10;

    } else if (units <= 120) {

        bill = (60 * 10) + ((units - 60) * 15);

    } else {

        bill = (60 * 10) + (60 * 15) + ((units - 120) * 20);
    }

    return bill;
}

// Function Calling
let result = calculateBill(150);

console.log("Electricity Bill: Rs." + result);