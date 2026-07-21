async function f() {
    await Promise.reject(new Error("Whoops!"));
}

// 
async function f(){
    try {
        let response = await fetch('http://no-such-url');
    }catch (error) {
        console.log(error.message); // TypeError: failed to fetch
    }
}

f();

// 
async function f(){
    let response = await fetch('http://no-such-url');
}
// f() becomes a rejected promise
f().catch(console.log); // TypeError: failed to fetch // (*)