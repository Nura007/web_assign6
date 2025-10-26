// === Task 0: First Script ===
console.log("Name: Nura Koblandy");
console.log("Group: SE-2423");
alert("Hello, JavaScript World!");

// === Task 1: Variables & Operators ===
let name = "Nura";
let age = 18;
let isStudent = true;

let sum = 10 + 5;
let product = 4 * 3;
let combined = name + " is " + age + " years old.";

console.log("Sum:", sum);
console.log("Product:", product);
console.log("Combined:", combined);
console.log("Is student:", isStudent);

// === Task 2: Changing Content ===
document.getElementById("changeTextBtn").onclick = function() {
    document.getElementById("text").textContent = "The paragraph text has been changed!";
};

// === Task 3: Changing Styles ===
document.getElementById("colorBtn").onclick = function() {
    document.getElementById("colorBox").style.backgroundColor = "lightblue";
};
document.getElementById("fontBtn").onclick = function() {
    document.getElementById("colorBox").style.fontSize = "20px";
};

// === Task 4: Creating & Removing Elements ===
const list = document.getElementById("itemList");
document.getElementById("addItemBtn").onclick = function() {
    const li = document.createElement("li");
    li.textContent = "New Item";
    list.appendChild(li);
};
document.getElementById("removeItemBtn").onclick = function() {
    if (list.lastChild) {
        list.removeChild(list.lastChild);
    }
};

// === Task 5: Mouse Events ===
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => hoverBox.style.backgroundColor = "green");
hoverBox.addEventListener("mouseout", () => hoverBox.style.backgroundColor = "coral");

// === Task 6: Keyboard Events ===
const input = document.getElementById("liveInput");
const output = document.getElementById("liveOutput");
input.addEventListener("keyup", () => {
    output.textContent = input.value;
});

// === Task 7: Form Validation ===
document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    if (!name || !email || !password) {
        errorMsg.textContent = "All fields are required!";
    } else {
        errorMsg.textContent = "";
        alert("Form submitted successfully!");
        this.reset();
    }
});

// === Task 8: To-Do List ===
const tasks = [];
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    tasks.push(taskText);

    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        taskList.removeChild(li);
    });

    taskInput.value = "";
});
