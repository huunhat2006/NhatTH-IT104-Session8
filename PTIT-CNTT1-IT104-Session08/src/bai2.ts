function gt<T extends boolean>(condition: T): void {
    if (condition) {
        console.log("hi");
    } else {
        console.log("bye");
    }
}
let check: boolean = true;

gt(check);

check = false;

gt(check);