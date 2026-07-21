// Select the form and its input fields
const form = document.getElementById("userForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");

//Detect input as user types
usernameInput.addEventListener("input", ()=>{
    console.log("Username:", usernameInput.value);
});

usernameInput.addEventListener("input", ()=>{
    console.log("E,ao;:", emailInput.value);
});

// Capture form submission 
form.addEventListener("submit", (event)=> {
    event.preventDefault();// Stop page from reloading
    console.log("Submitted Username:", usernameInput.value);
    console.log("Submitted Email:", emailInput.value);
    alert("Form submitted! Check console for values.");
})

// Validation 
// form.addEventListener('submit', function(event){
//     event.preventDefault(); // stop page reload

//     const name = document.getElementById('name').value.trim();
//     const email = document.getElementById('email').value.trim();

//     //Required field check
//     if(name == ''){
//         alert('Name is required!');
//         return;
//     }
//     // Email format check using regex
//     //const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]
//     if(!emaolPat)
// })