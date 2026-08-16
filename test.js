// PROBLEM 1: DYNAMIC LIST

var itemInput = document.querySelector("#itemInput");
var addBtn = document.querySelector("#addBtn");
var myList = document.querySelector("#myList");

function addItem() {
  if (!itemInput.value) {
    return;
  }

  var newItem = document.createElement("li");
  newItem.textContent = itemInput.value;

  myList.append(newItem);

  itemInput.value = "";
}

addBtn.addEventListener("click", addItem);


// PROBLEM 2: SIMPLE FORM VALIDATION

var inputs = document.querySelectorAll("#myForm input");
var nameInput = inputs[0];
var emailInput = inputs[1];
var form = document.querySelector("#myForm");

var nameError = document.querySelector("#nameError");
var emailError = document.querySelector("#emailError");
var submitted = document.querySelector("#submitted");

function onFormSubmit(e) {
  e.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  submitted.textContent = "";

  if (!nameInput.value) {
    nameError.textContent = "pls enter ur name";
    return;
  }

  if (nameInput.value.length < 8) {
    nameError.textContent = "name must be atleast 8 chars";
    return;
  }

  if (!emailInput.value) {
    emailError.textContent = "pls enter ur email";
    return;
  }

  if (
    !/^[a-zA-Z0-9._%+-]{3,}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      emailInput.value
    )
  ) {
    emailError.textContent = "pls enter a valid email";
    return;
  }

  submitted.textContent = "form submitted successfully";
}

form.addEventListener("submit", onFormSubmit);


// PROBLEM 3: COLOR PICKER

var redBtn = document.querySelector("#redBtn");
var greenBtn = document.querySelector("#greenBtn");
var blueBtn = document.querySelector("#blueBtn");

var body = document.querySelector("body");

function makeRed() {
  body.style.backgroundColor = "red";
}

function makeGreen() {
  body.style.backgroundColor = "green";
}

function makeBlue() {
  body.style.backgroundColor = "blue";
}

redBtn.addEventListener("click", makeRed);
greenBtn.addEventListener("click", makeGreen);
blueBtn.addEventListener("click", makeBlue);


// PROBLEM 4: TODO LIST WITH EVENT DELEGATION
// Self Study: using event.target with one listener on the ul.

var todoList = document.querySelector("#todoList");

todoList.addEventListener("click", function (e) {
  e.target.classList.toggle("done");
});


// PROBLEM 5: CLONE TEMPLATE CARD

var card = document.querySelector("#card");
var cloneBtn = document.querySelector("#cloneBtn");

function cloneCard() {
  var clonedCard = card.cloneNode(true);
  document.body.append(clonedCard);
}

cloneBtn.addEventListener("click", cloneCard);
