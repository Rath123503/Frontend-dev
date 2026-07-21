// ការជ្រើសរើសធាតុ​ Dom

// const heading = document.getElementById("main-title");
// console.log(heading);

// const firstPara = document.querySelector(".info");
// console.log(firstPara.textContent);
// allParas.forEach(p => {console.log(p.textContent)});

// const heading = document.getElementById("title");
// heading.innerHTML = "<em> Welcome !</em>" // innerHTML : elements of HTML

// textContent
// const heading = document.getElementById("title");
// heading.textContent = "Welcome!";

//setAttribute
// const link = document.getElementById("myLink");
// link.setAttribute("href", "https://example.com")
// link.setAttribute("target","-blank");

//createElement
// const list = document.getElementById("myList");
// //Step 1: Create a new element
// const newItem = document.createElement("li");

// //Step 2: Add content
// newItem.textContent = "No Love";

// //Step 3: Insert into DOM
// list.appendChild(newItem);

//removeChild()
//Syntax document.getElementByid("idName").removeChild(child)

const list = document.getElementById("myList");
const firstItem = list.firstElementChild;

list.removeChild(firstItem);

//addEventListener() // Syntax element.addEventListener("event", callbackFunction, option);


