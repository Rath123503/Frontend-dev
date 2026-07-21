// const myPromise = new Promise((resolve, reject)=> {
//     const success = true;
//     if(success){
//         resolve("Success!");
//     }else{
//         reject("Failed!");
//     }
// });

// async function f() {
//     return 1;
// }

// f().then(console.log)

// // return a promise
// async function f() {
//     return Promise.resolve(1);
// }

// f().then(console.log); //1

//Get data from API
function fetchUser(id){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(id > 0){
                resolve({id:id,name:"Rath", age:22});
            } else {
                reject("ID not true!")
            }
        },2000); // waiting 2 នាទី
    });
}

fetchUser(2)
    .then((user) => console.log("User:", user))
    .catch((err) =>console.log("Error", err));

//Promise Methods 
// Promise.all — រង់ចាំទាំងអស់ (ប្រសិនបើមួយបរាជ័យ ទាំងអស់បរាជ័យ)
Promise.all([fetchUser(1), fetchUser(2)])
  .then(([user1, user2]) => console.log(user1, user2));

// Promise.allSettled — រង់ចាំទាំងអស់ (ទោះជោគជ័យ ឬបរាជ័យក៏ដោយ)
Promise.allSettled([fetchUser(1), fetchUser(-1)])
  .then((results) => console.log(results));

// Promise.race — យកលទ្ធផលពី Promise ដំបូងគេ
Promise.race([fetchUser(1), fetchUser(2)])
  .then((winner) => console.log("ឈ្នះ:", winner));