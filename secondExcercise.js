// I will first declare a variable and then take then input from the command line
let username = process.argv[2];

// Once i got the command line, i will then turn then into a url 
// const response = await fetch(`https://github.com/${username}`)  // this is the website not an api, i have to work on api  
const response = await fetch(`https://api.github.com/users/${username}/events`);
const url = await response.json()

// then it will then fetch that url and convert it into json
console.log(response)
// let parsed = JSON.stringify(url)
// console.log(parsed)
let num = 0;

for(let i = 0; i < url.length; i++){
  // so this approach was wrong// so i need to make a loop where after the id is checked and recognized it is the same id then the loop will work and then let me know how many times did pushEvent happenend in that same id

  // i jst want to know how many times the pushEvent has happened
  // if(url[i].type === "PushEvent"){
  //   console.log(`The push event has appeared ${url[i].type} this much time in this API`)
  // }

  // i want to make a loop to count all of this
  if(url[i].type === "PushEvent"){
    num = num + 1;
  }
}


console.log(`The push event has occured ${num} this much time`)


// English Code
// First i took the input from the use using process.argv[2]
// Second i took that input and then used fetch to fetch that link 
// later i converted that into json so that it has redeability
// then i created a loop to see how much times the push has occured in the api
// i used if else statement for condition checking 
// later i printed that outside so that i can see how much pushes have been done 
// yup thats it 