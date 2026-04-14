let n1 = 12, n2 = 5,n3 = 69,n4 = 167,res=0,sol=0;
for(let i=1; i<=n1; i++){
    res += i;
}
console.log(`The sum of first ${n1} natural numbers is: ${res}`);
let temp = n4;
while(temp > 0){
    let lastDigit = temp % 10;
    sol += lastDigit;
    temp=Math.floor(temp/10);
}
console.log(`The sum of digits of ${n4} is: ${sol}`);
function isArmstrong(num){
    let sum = 0;
    let temp = num;
    let power = num.toString().length;
    while(temp > 0){
        let digit = temp % 10;
        sum += digit ** power;
        temp =  temp/10;
    }
    return sum === num;
}
console.log(`Is ${n4} an Armstrong number? ${isArmstrong(n4)}`);
function isPrime(num) {
  // 1. Prime numbers must be greater than 1
  if (num <= 1) {
    return false;
  }
  
  // 2. 2 is the only even prime number
  if (num === 2) {
    return true;
  }

  // 3. Any other even number is not prime
  if (num % 2 === 0) {
    return false;
  }
  // 4. Check for factors from 3 up to the square root of the number
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      // If we find a number that divides evenly, it's not prime
      return false; 
    }
  }

  // If no factors were found, it is a prime number!
  return true;
}
console.log(`Is ${n4} a prime number? ${isPrime(n4)}`);
function getFactorsSimple(num) {
  const factors = [];
  for (let i = 1; i <= num; i++) {
    // If the number divided by 'i' leaves no remainder, it's a factor
    if (num % i === 0) {
      factors.push(i);
    }
  }

  return factors;
}
console.log(`Factors of ${n4} are: ${getFactorsSimple(n4)}`);