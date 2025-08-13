interface IObj1 {
    name: string;
    age: number;
}

interface IObj2 {
    comment: string;
}

type Merge<T, U> = T & U;

const merge = <T, U>(obj1: T, obj2: U): Merge<T, U> => {
    return { ...obj1, ...obj2 };
};

const obj1: IObj1 = { name: "Nhat", age: 19 };
const obj2: IObj2 = { comment: "Xin chào" };

const result = merge(obj1, obj2);
console.log(result);
