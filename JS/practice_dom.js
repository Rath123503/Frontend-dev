// const title = document.getElementById("title");
// const heroImg = document.getElementById("hero");

// title.textContent = "Welcome to DOM Land";
// heroImg.setAttribute("alt", "Hero banner");

// //Verify via console
// console.log("Updated title:", title.textContent);

const list = document.getElementById("tasks");

//create items
const li1 = document.createElement("li");
li1.textContent = "Learn Dom";
const li2 = document.createElement("li");
li2.textContent = "Practice";
const li3 = document.createElement("li");
li3.textContent = "Review";

//Append in order
list.appendChild(li1);
list.appendChild(li2);
list.appendChild(li3);

//Remove the last item
list.removeChild(list.lastElementChild);

//Log remaining items
const items = list.querySelectorAll("li");
items.forEach(item => console.log(item.textContent));

