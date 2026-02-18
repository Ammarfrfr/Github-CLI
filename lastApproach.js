let username = process.argv[2];

const response = await fetch(`https://api.github.com/users/${username}/events`);
const url = await response.json();
console.log(url)


let repoCounts = {}

let targetRepo = "";

for (let i = 0; i<url.length; i++){
  if(url[i].type === "PushEvent"){
    
    targetRepo = url[i].repo.name;
    // so the hint we store repoCounts (num) as 0 instead we should jst use an array and whenever we will encounter new repoName we will store it in repoCounts and once the reponame reamins the same jst iterate 
    if(repoCounts[targetRepo] === undefined){
      repoCounts[targetRepo] = 1;
    } else {
      repoCounts[targetRepo] = repoCounts[targetRepo] + 1;
    }
  }
}

for (let repo in repoCounts) {
  console.log(`Repo: ${repo} | Commits: ${repoCounts[repo]}`);
}