# Loops & Numerical Logic

## Project Overview
This is a JavaScript-based utility designed to analyze numerical properties through iterative logic. The program performs several mathematical operations, including:
* **Range Summation:** Calculates the sum of all numbers up to a specific limit.
* **Digit Summation:** Finds the sum of individual digits within a number.
* **Armstrong Number Check:** Determines if a number equals the sum of its own digits each raised to the power of the number of digits.
* **Prime Number Verification:** Checks if a given number is prime.
* **Factorization:** Identifies and prints all mathematical factors of a number.

## How to View
1. **Download:** Save all project files (HTML and JS) into the same folder.
2. **Launch:** Open `index.html` in any modern web browser (Chrome, Firefox, Safari, etc.).
3. **Inspect:** To see the results, right-click on the page, select **Inspect**, and navigate to the **Console** tab.

## Breakpoint Strategy & Testing
The core logic relies on the modulo (`%`) operator to drive conditional branching:
* Using `number % i` to find factors and determine primality.
* Using `number % 10` to isolate digits for summation and Armstrong calculations.
* use of an array to output factors
* use of toString and length to find numbers to digits

## Challenges & What I Learned
* Mastering the syntax of `for` and `while` loops in JavaScript.
* Understanding how to manipulate integers.
