function calculateSalary(basicSalary, allowance) {

    let totalSalary = basicSalary + allowance;

    return totalSalary;
}

let result = calculateSalary(40000, 10000);

console.log("Total Salary: Rs." + result);