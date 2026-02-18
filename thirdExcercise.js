let username = process.argv[2];

const response = await fetch(`https://api.github.com/users/${username}/events`);
const url = await response.json();
console.log(url);

let num = 0;
let watch = 0;
let repoName = "";

// this was for counting the number of commits and started repository
for(let i = 0; i<url.length; i++){
  if(url[i].type === "PushEvent"){
    num = num + 1;
    console.log(`The commits were pushed ${num} of times in ${url[i].repo.name}`)
    repoName = url[i].repo.name;
  }else if (url[i].type === "WatchEvent"){
    watch = watch + 1;
    console.log(`The repositiory was started ${watch} of times in ${url[i].repo.name}`)
    repoName = url[i].repo.name;
  }

}

// now lets see the repo name

console.log(`The commits were pushed ${num} of times in ${repoName}`)
console.log(`The repositiory was started ${watch} of times in ${repoName}`)