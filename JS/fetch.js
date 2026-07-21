// let promise = fetch(URL, [options]);

let text = await response.text();// response body consumed
let parsed = await response.json();//fails (already consumed)
// Respond Body
(async ()=>{
    let url = "https://jsonplaceholder.typicode.com/todos/1";
    let response = await fetch(url);

    if(response.ok){
        let data = await response.json();
        console.log(data);
    }else {
        console.log("HTTP-Error: " + response.status);
    }
})();

// Response Headers

(async() => {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");

    //ge one header
    console.log(response.headers.get("Content-Type")); // application/json;
    //iterate over all headers
    for(let[key, value] of response.headers) {
        console.log(`${key} = ${value}`);
    }
})();