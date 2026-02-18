/*
What i have to revise
 forEach loop 
 key and value shit in objects and how to access data 
 thats all and then i can create this easily 
*/

// so the thing is i have to use all scenarios

// create a function where the fetch happens and give headers so that github dosent block you 
async function fetchGithubApi(username){
  const response = await fetch(`https://api.github.com/users/${username}/events`,
    {
      headers: {
        "User-Agent": "node.js"
      }
    }
  )
  if(!response.ok){
    const url = await response.json();
    console.log(url)
    if(response.status == 404){
      console.error("User wasnt found, Please give me the valid username")
    } else {
      console.error(`Error occured while fetching the data ${response.status}`)
    }
  } else {
    return response.json()
  }
}

function displayEvents(events){
  if(events.length === 0){
    console.log(`There is no recent activities in this profile`)
    return;
  } else {
    events.forEach((event) => {
    let action;
    if(event.type === "PushEvent"){
      action = `pushed to ${event.repo.name}`;
      console.log(action)
    } else if(event.type === "CreateEvent"){
      action = `created ${event.repo.name}`;
      console.log(action)
    } else if(event.type === "DeleteEvent"){
      action = `deleted ${event.repo.name}`;
      console.log(action)
    } else {
      action = `performed ${event.type} on ${event.repo.name}`;
      console.log(action)
    }
  })
  }


}



// what if the user didnt gave us his username

let username = process.argv[2];

if(!username){
  console.error(`Provide username to run the Github CLI`)
  process.exit(1)
}

// Need to focus on the syntax 
// .then((whateverThing) => {whateverfucntion or whatevercondition})
fetchGithubApi(username)
.then((events) => {
  displayEvents(events)
})
.catch((error) => {
  console.log(`Error occured while fetching the information ${error}`)
});

