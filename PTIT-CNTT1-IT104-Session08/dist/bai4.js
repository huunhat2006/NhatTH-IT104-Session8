"use strict";
const merge = (obj1, obj2) => {
    return Object.assign(Object.assign({}, obj1), obj2);
};
const obj1 = { name: "Nhat", age: 19 };
const obj2 = { comment: "Xin chào" };
const result = merge(obj1, obj2);
console.log(result);
