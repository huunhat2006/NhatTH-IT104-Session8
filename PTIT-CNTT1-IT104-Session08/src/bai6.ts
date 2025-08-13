function findElement<T>(arr: T[], numberCheck : T): T | undefined {
    for (const num of arr) {
        if(numberCheck === num) {
            return num;
        }
    }
    return undefined
}

let arr11 = [1,2,3,4]

console.log(findElement(arr11, 3));

arr11 = [1,2,3,4]

console.log(findElement(arr11, 5));
