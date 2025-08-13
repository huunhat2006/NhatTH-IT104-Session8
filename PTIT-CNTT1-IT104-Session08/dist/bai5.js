"use strict";
function number(arr, predicate) {
    for (const num of arr) {
        if (predicate(num)) {
            return num;
        }
    }
    return undefined;
}
let array = [1, 2, 3, 4, 5];
console.log(number(array, num => num % 2 === 0));
array = [1, 3, 5];
console.log(number(array, num => num % 2 === 0));
