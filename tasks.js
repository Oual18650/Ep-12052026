// 1 задача
function celsiusToFahrenheit(celsius) {
    return (celsius * 1.8) + 32;
}

console.log(celsiusToFahrenheit(0));   // 32
console.log(celsiusToFahrenheit(25));  // 77


// 2 задача
function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));   // верно
console.log(isPrime(10));  // неверно
console.log(isPrime(2));   // верно


// 3 задача
function doubleArray(arr) {
    return arr.map(num => num * 2);
}

console.log(doubleArray([1, 2, 3])); // [2, 4, 6]


// 4 задача
function countOccurrences(arr, value) {
    let count = 0;

    for (let item of arr) {
        if (item === value) {
            count++;
        }
    }

    return count;
}

console.log(countOccurrences([1, 2, 2, 3, 2, 4], 2)); // 3
console.log(countOccurrences(['a', 'b', 'a', 'c'], 'a')); // 2


// 5 задача
function getObjectKeys(obj) {
    return Object.keys(obj);
}

console.log(getObjectKeys({name: 'Alice', age: 25})); // ['имя', 'возраст']
console.log(getObjectKeys({a: 1, b: 2, c: 3})); // ['a', 'b', 'c']


// 6 задача
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}

console.log(mergeObjects({a: 1, b: 2}, {b: 3, c: 4}));
// { a: 1, b: 3, c: 4 }
