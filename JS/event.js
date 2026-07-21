// addEventListener()

function sayHello(){
    alert("Hello there!");
}

btn.addEventListener("click", sayHello);

//
btn.addEventListener("click", () =>{
    console.log("First listener triggered!");
});

btn.addEventListener("click", ()=> {
    console.log("Second listener triggered!")
});