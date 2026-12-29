
function calculateTotal(price1, price2, price3, price4, price5) {

    let total = price1 + price2 + price3 + price4 + price5;

    return total;
}

function calculateFinalAmount(total) {

    let discount = 0;

    if (total > 10000) {

        discount = total * 10 / 100;
    }

    let finalAmount = total - discount;

    return finalAmount;
}

// Function Calling
let total = calculateTotal(3000, 2500, 2000, 1500, 3000);

let finalAmount = calculateFinalAmount(total);

console.log("Subtotal: Rs." + total);

console.log("Final Amount: Rs." + finalAmount);