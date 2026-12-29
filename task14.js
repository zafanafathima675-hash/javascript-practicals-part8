function calculateGrade(mark) {

    if (mark >= 75 && mark <= 100) {

        return "A";

    } else if (mark >= 65) {

        return "B";

    } else if (mark >= 55) {

        return "C";

    } else if (mark >= 35) {

        return "S";

    } else {

        return "F";
    }
}

// Function Calling
let result = calculateGrade(80);

console.log("Student Grade: " + result);