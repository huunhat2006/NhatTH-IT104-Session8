"use strict";
function gt(condition) {
    if (condition) {
        console.log("hi");
    }
    else {
        console.log("bye");
    }
}
let check = true;
gt(check);
check = false;
gt(check);
