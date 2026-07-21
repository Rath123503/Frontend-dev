(async()=> {
    //Create a new post
    let newPost = {
        title: "My New Post",
        body: "This is the content of my post.",
        userId: 1,
    };
    let response = await fetch("https://jsonplaceholder.typicode.com/posts",{
        method:"POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringift(newPost),
    });
    let result = await response.json();
    console.log(result);
});

// Fetch API- Get & Post  , get data
async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json(); // Convert to JSON
        console.log(data);
    } catch (error){
        console.log("Error:",error);
    }
}
getUsers();

// post data បញ្ជូនទិន្នន័យ

async function createUser() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST",               // បញ្ជាក់ method
            headers: {
                "Content-Type": "application/json"  //ប្រាប់ server ថាជា JSON
            },
            body: JSON.stringify({        // បំលែង object → string
                name: "Sokha",
                email: "sokha@gmail.com",
                age: 20
            })
        });

        const data = await response.json();
        console.log("Created:", data);
    } catch (error) {
        console.log("Error:", error);
    }
}

createUser();

// ទាញ post id=1 

async function getPost() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        console.log("Title:", data.title);
        console.log("Body:", data.body);

    } catch (error) {
        console.log("Error:", error);
    }
}

getPost();