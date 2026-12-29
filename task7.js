function calculateDiscount(price, discountPercentage) {

    let discount = price * discountPercentage / 100;

    let finalPrice = price - discount;

    return finalPrice;
}

let result = calculateDiscount(5000, 10);

console.log("Final Price: Rs." + result);