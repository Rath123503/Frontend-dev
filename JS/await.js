const { use } = require("react");

async function f() {
    let promise = new Promise((resolve, reject) => {
        setTimeout(()=> resolve("done!"), 1000)
    });
    let result = await promise; // wait until the promise resolves

    console.log(result); // done!
}

// // Basic
function delay(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function sayGoodbye() {
    // write code here
}

sayGoodbye();

//Error Handling
function checkScore(score){
    return new Promise((resolve, reject)=>{
        setTimeout(()=> {
            if(score >= 50){
                resolve("Pass");
            }else {
                reject("Fail")
            }
        }, 1000);
    });
}

async function examResult() {
    //
}
examResult(75);
examResult(30);

//

function step(name, ms) {
    return new Promise(resolve => {
        setTimeout(() => resolve(`${name} done`), ms);
    });
}

async function runSteps() {
    // ✍️ await step("Step 1", 1000)
    // ✍️ await step("Step 2", 500)
    // ✍️ await step("Step 3", 800)
}

runSteps();

// await 
async function f() {
    let promise = new Promise((resolve, reject) =>{
        setTimeout(() => resolve("done!"), 1000);
    });
    let res = promise;

    return res;
}

f().then(console.log);

function f(){
    let promise = Promise.resolve(1);
    let result = await promise; // Syntax error
}

//
async function getUserAndPosts() {
    //Fetch a user (e.g., user with ID 1)
    const userResponse = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
    );
    const user = await userResponse.json();

    //Fetch that user's posts
    const postsResponse = await fetch(
        `https://jsonplaceholder.typicode.com/users/${user.id}/posts`
    );
    const posts = await postsResponse.json();

    // Return only the user name and their posts
    return {
        name: use.name,
        posts: posts,
    };
}

getUserAndPosts().then((result) =>{
    console.log("Name:", result.name);
    console.log("Posts:", result.posts[0].title);
})