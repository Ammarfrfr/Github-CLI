let username = process.argv[2];

const response = await fetch(`https://api.github.com/users/${username}/events`);
const url = await response.json();
console.log(url);
let num = 0;
let repoName = "";

for (let i = 0; i<url.length; i++){
  if(url[i].type === "PushEvent"){
    num = num + 1;
    repoName = url[i].repo.name
  }
}

console.log(`the commits have been done ${num} of times at ${repoName}`)

// so how will i differentiate everytime the repoName and then once i get one repoName
// Once i get the reponame then i will iterate and i will know how much commits have been done in this repo
// but the thing is what will i use here to do that
// i cant use if else because i will not know the repoName
// i cant use for because i am not iterating like commits 

// 1147358257
// 1128792675
