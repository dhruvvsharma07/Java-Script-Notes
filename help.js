
/*
=========================================================
DOM PRACTICE LAB — help.js
=========================================================

DOM = Document Object Model.

JavaScript selects HTML elements and then reads or changes them.

How to use:
1. This file is connected to help.html.
2. Save this file and refresh your browser.
3. Change text inside quotes to experiment.
4. Every section corresponds to elements in help.html.
*/


// =======================================================
// 1. SELECTING ELEMENTS
// =======================================================

// getElementById() selects ONE element by its ID.
// Write the ID without #.

const mainTitle = document.getElementById("mainTitle");

// querySelector() selects the FIRST element matching a CSS selector.
// # means ID, . means class, and tag names need no symbol.

const firstDescription = document.querySelector(".description");

// querySelectorAll() selects ALL matching elements.
// It returns a NodeList.

const allDescriptions = document.querySelectorAll(".description");

// Printing selected elements and their information.

console.log(mainTitle);
console.log(firstDescription);
console.log(allDescriptions);

console.log("Number of descriptions:", allDescriptions.length);

// Change the heading text.

mainTitle.textContent = "DOM";


// =======================================================
// 2. READING AND CHANGING CONTENT
// =======================================================

const subHeading = document.getElementById("subHeading");
const contentBox = document.getElementById("contentBox");

// textContent reads or replaces plain text inside an element.

subHeading.textContent = "I changed this via textContent";

// innerHTML reads or replaces HTML inside an element.
// HTML tags inside the string are interpreted as HTML.

contentBox.innerHTML = "<p><strong>This text is bold</strong> because I used innerHTML.</p>";

// Difference:
// textContent displays HTML tags as text.
// innerHTML interprets HTML tags as actual elements.


// =======================================================
// 3. INPUT VALUES
// =======================================================

const usernameInput = document.getElementById("username");
const greeting = document.getElementById("greeting");

// .value reads or changes what is inside an input field.

usernameInput.value = "Hiee";

console.log("Current input value:", usernameInput.value);

// Input values are strings.
// Convert to numbers using Number() when doing calculations.

// const age = Number(document.getElementById("age").value);
const age = Number(document.getElementById("age").value)
ageInput.value = 19
console.log("Current input value:", ageInput.value)


// =======================================================
// 4. CHANGING CSS AND CLASSES
// =======================================================

const styleText = document.getElementById("styleText");

// style changes individual CSS properties.
// CSS background-color becomes backgroundColor in JavaScript.

styleText.style.color = "blue";
styleText.style.backgroundColor = "lightyellow";
styleText.style.fontSize = "22px";

// classList.add() adds a CSS class.
styleText.classList.add("highlight");

// classList.remove() removes a CSS class.
styleText.classList.remove("highlight");

// classList.toggle() adds a class if absent,
// and removes it if already present.
styleText.classList.toggle("active");

// classList.contains() checks whether a class exists.
console.log(styleText.classList.contains("active"));


// Buttons demonstrating CSS and class manipulation.

document.getElementById("changeColorBtn").addEventListener("click", function () {
    styleText.style.color = "crimson";
});

document.getElementById("highlightBtn").addEventListener("click", function () {
    styleText.classList.toggle("highlight");
});

document.getElementById("toggleClassBtn").addEventListener("click", function () {
    styleText.classList.toggle("active");
});

document.getElementById("hideBtn").addEventListener("click", function () {
    styleText.classList.add("hidden");
});

document.getElementById("showBtn").addEventListener("click", function () {
    styleText.classList.remove("hidden");
});


// =======================================================
// 5. EVENTS — CLICK, INPUT AND CHANGE
// =======================================================

// addEventListener(eventName, function)
// Runs a function when a particular event happens.

// CLICK EVENT

document.getElementById("changeHeadingBtn").addEventListener("click", function () {
    mainTitle.textContent = "The button changed my heading!";
});

document.getElementById("changeParagraphBtn").addEventListener("click", function () {
    firstDescription.textContent = "The paragraph changed after a click.";
});

// INPUT EVENT
// Runs whenever the user types or changes the input.

document.getElementById("liveInput").addEventListener("input", function () {
    const typedText = document.getElementById("liveInput").value;

    document.getElementById("liveOutput").textContent = typedText;
});

// EVENT OBJECT
// The event object contains information about the event.
// event.target represents the element that triggered the event.

document.getElementById("eventTargetBtn").addEventListener("click", function (event) {
    document.getElementById("eventResult").textContent =
        "You clicked: " + event.target.textContent;
});


// =======================================================
// 6. CREATING AND ADDING ELEMENTS
// =======================================================

const shoppingList = document.getElementById("shoppingList");
const itemInput = document.getElementById("itemInput");
const itemCount = document.getElementById("itemCount");

// createElement() creates a new element in memory.
// It does not appear on the page until added to the DOM.

const sampleItem = document.createElement("li");

sampleItem.textContent = "Sample item created by JavaScript";

// appendChild() adds an element as the LAST child.

shoppingList.appendChild(sampleItem);

// append() can add text or elements.
// prepend() adds elements at the beginning.

// shoppingList.append("Extra text");
// shoppingList.prepend(sampleItem);


// Add a new shopping list item when button is clicked.

document.getElementById("addItemBtn").addEventListener("click", function () {

    // .value reads the input.
    // trim() removes unnecessary spaces from both ends.

    const text = itemInput.value.trim();

    // Ignore empty input.

    if (text === "") {
        return;
    }

    // Create a new li element.

    const newItem = document.createElement("li");

    // Set its text.

    newItem.textContent = text;

    // Append it to the shopping list.

    shoppingList.appendChild(newItem);

    // Clear the input.

    itemInput.value = "";

    // Update the item counter.

    itemCount.textContent = shoppingList.children.length;

});


// =======================================================
// 7. REMOVING ELEMENTS
// =======================================================

// remove() removes an element itself.
// removeChild() removes a child through its parent.

// Remove the last shopping list item.

document.getElementById("removeLastBtn").addEventListener("click", function () {

    // lastElementChild selects the final child element.

    const lastItem = shoppingList.lastElementChild;

    if (lastItem) {
        shoppingList.removeChild(lastItem);
    }

    itemCount.textContent = shoppingList.children.length;

});


// Clear the complete shopping list.

document.getElementById("clearListBtn").addEventListener("click", function () {

    // replaceChildren() without arguments empties the element.

    shoppingList.replaceChildren();

    itemCount.textContent = shoppingList.children.length;

});


// =======================================================
// 8. NOTES BOARD — COMBINING DOM CONCEPTS
// =======================================================

const noteInput = document.getElementById("noteInput");
const notesContainer = document.getElementById("notesContainer");
const notesCount = document.getElementById("notesCount");


// Function to update the number of notes.

function updateNotesCount() {

    // children.length counts the current child elements.

    notesCount.textContent = notesContainer.children.length;

}


// Add a new note.

document.getElementById("addNoteBtn").addEventListener("click", function () {

    const noteText = noteInput.value.trim();

    // Ignore empty notes.

    if (noteText === "") {
        return;
    }

    // Create the note card.

    const noteCard = document.createElement("div");

    noteCard.classList.add("note-card");

    // Create paragraph inside the note card.

    const paragraph = document.createElement("p");

    paragraph.textContent = noteText;

    // Create delete button.

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    // Delete the particular note when clicked.

    deleteButton.addEventListener("click", function () {

        noteCard.remove();

        updateNotesCount();

    });

    // Add paragraph and button inside note card.

    noteCard.appendChild(paragraph);

    noteCard.appendChild(deleteButton);

    // Add note card to the container.

    notesContainer.appendChild(noteCard);

    // Clear input and update counter.

    noteInput.value = "";

    updateNotesCount();

});


// Clear all notes.

document.getElementById("clearNotesBtn").addEventListener("click", function () {

    notesContainer.replaceChildren();

    updateNotesCount();

});


// =======================================================
// 9. FORMS — SUBMIT AND preventDefault()
// =======================================================

const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function (event) {

    // Normally a form submission reloads or navigates the page.
    // preventDefault() stops the browser's default behaviour.

    event.preventDefault();

    const name = document.getElementById("fullName").value;

    const email = document.getElementById("email").value;

    const course = document.getElementById("course").value;

    // .checked checks whether a checkbox is selected.

    const acceptedTerms = document.getElementById("terms").checked;

    const result = document.getElementById("formResult");

    if (name.trim() === "" || email.trim() === "" || course === "") {

        result.textContent = "Please complete all fields.";

        return;
    }

    if (!acceptedTerms) {

        result.textContent = "Please accept the terms first.";

        return;
    }

    result.textContent = "Registered " + name + " for " + course + ".";

});


// =======================================================
// 10. CHECKBOXES, RADIO BUTTONS AND forEach()
// =======================================================

document.getElementById("showSkillsBtn").addEventListener("click", function () {

    // Select all checkboxes having class skill.

    const skillCheckboxes = document.querySelectorAll(".skill");

    const selectedSkills = [];

    // forEach() runs once for every checkbox.

    skillCheckboxes.forEach(function (checkbox) {

        // .checked checks whether the checkbox is selected.

        if (checkbox.checked) {

            selectedSkills.push(checkbox.value);

        }

    });

    document.getElementById("skillsResult").textContent =

        selectedSkills.length > 0
            ? selectedSkills.join(", ")
            : "No skills selected.";

});


// Radio button selection.

document.getElementById("showGenderBtn").addEventListener("click", function () {

    // Select the radio button that is currently checked.

    const selectedGender = document.querySelector('input[name="gender"]:checked');

    document.getElementById("genderResult").textContent =

        selectedGender ? selectedGender.value : "Please select an option.";

});


// =======================================================
// 11. PRODUCT CARDS — SELECTING MULTIPLE ELEMENTS
// =======================================================

const productCards = document.querySelectorAll(".product-card");

// forEach() attaches an event listener to every product card.

productCards.forEach(function (card) {

    const buyButton = card.querySelector(".buyBtn");

    const productName = card.querySelector(".product-name");

    buyButton.addEventListener("click", function () {

        document.getElementById("productResult").textContent =
            "You selected: " + productName.textContent;

    });

});


// dataset reads custom data-* HTML attributes.

// data-price="500" becomes card.dataset.price.

console.log("First product price:", productCards[0].dataset.price);


// =======================================================
// 12. EVENT COUNTER
// =======================================================

// let allows us to change the value of a variable.

let clickCount = 0;

document.getElementById("clickCounterBtn").addEventListener("click", function () {

    clickCount = clickCount + 1;

    document.getElementById("clickCount").textContent = clickCount;

});


// =======================================================
// 13. DOM TRAVERSAL — MOVING AROUND THE DOM TREE
// =======================================================

const parentBox = document.getElementById("parentBox");

const parentHeading = document.getElementById("parentHeading");

// parentElement moves UP to the direct parent.

console.log("Heading's parent:", parentHeading.parentElement);

// children returns the direct child ELEMENTS.

console.log("Parent box children:", parentBox.children);

// firstElementChild selects the first child element.

console.log("First child:", parentBox.firstElementChild);

// lastElementChild selects the last child element.

console.log("Last child:", parentBox.lastElementChild);

// nextElementSibling selects the next sibling element.

console.log("Next sibling:", parentHeading.nextElementSibling);


// Demonstrate traversal using buttons.

document.getElementById("showParentBtn").addEventListener("click", function () {

    document.getElementById("traversalResult").textContent =
        "Parent element: " + parentHeading.parentElement.tagName;

});

document.getElementById("showChildrenBtn").addEventListener("click", function () {

    document.getElementById("traversalResult").textContent =
        "Number of direct child elements: " + parentBox.children.length;

});


// =======================================================
// 14. DYNAMIC ELEMENT CREATION
// =======================================================

const dynamicContainer = document.getElementById("dynamicContainer");


// Create a new paragraph when button is clicked.

document.getElementById("createElementBtn").addEventListener("click", function () {

    // Create a new paragraph element.

    const newParagraph = document.createElement("p");

    // Add text.

    newParagraph.textContent = "I was created dynamically!";

    // Add a CSS class.

    newParagraph.classList.add("active");

    // Insert it inside the container.

    dynamicContainer.appendChild(newParagraph);

});


// Remove the last dynamically created element.

document.getElementById("removeElementBtn").addEventListener("click", function () {

    if (dynamicContainer.lastElementChild) {

        dynamicContainer.lastElementChild.remove();

    }

});


// =======================================================
// END OF DOM PRACTICE LAB
// =======================================================

console.log("DOM Practice Lab loaded successfully!");
