function changeContent() {
    document.getElementById("box1").innerHTML =
        "<b>Updated using innerHTML</b>";

    document.getElementById("box2").textContent =
        "Updated using textContent";
}

// Change style
function changeStyle() {
    let p = document.getElementById("demo");
    p.style.color = "red";
    p.style.fontSize = "20px";
}


function showLetConst() {
    let a = 10;
    const b = 20;
    document.getElementById("output").innerText =
        "let = " + a + ", const = " + b;
}

const add = (x, y) => x + y;

function showArrow() {
    document.getElementById("output").innerText =
        "Arrow Function Result: " + add(5, 3);
}

function showDestructuring() {
    const user = { name: "vamsi", age: 20 };
    const { name, age } = user;

    document.getElementById("output").innerText =
        `Name: ${name}, Age: ${age}`;
}

function showSpread() {
    let arr1 = [1, 2, 3];
    let arr2 = [...arr1, 4, 5];

    document.getElementById("output").innerText =
        "Spread Result: " + arr2;
}

function showPromise() {
    let p = new Promise((resolve) => {
        setTimeout(() => resolve("Data Loaded using Promise"), 2000);
    });

    document.getElementById("output").innerText = "Loading...";

    p.then(result => {
        document.getElementById("output").innerText = result;
    });
}