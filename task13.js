function checkPalindrome(word) {

    let reversed = "";

    for (let i = word.length - 1; i >= 0; i--) {

        reversed = reversed + word[i];
    }

    if (word === reversed) {

        return "Palindrome";

    } else {

        return "Not Palindrome";
    }
}

// Function Calling
let result = checkPalindrome("madam");

console.log(result);