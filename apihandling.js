/*function fetchData(url) {
  return new Promise((resolve, reject) => {
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          reject("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
}

fetchData("https://jsonplaceholder.typicode.com/post")
  .then((data) => {
    console.log("Fetched data:", data);
  })
  .catch((error) => {
    console.error("Error:", error);
  });


/*function hello() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Hello Boys"), 2000);
  });
}

async function hello1() {
  let res = await hello();
  console.log(res);

  return res;
}

console.log(hello1());*/

//async await r modde fetch die api handling



async function hello1() {
    try{
       let res = await fetch(`https://jsonplaceholder.typicode.com/todos`)

       if(res.ok){
        console.log("Data received")
        let resjson = await res.json()
        console.log(resjson)
       }

       else{
         console.log("Data not received")
       }
      
       
    }

    catch (error) {
      console.log("Data not received")
      console.log("Error:", error);
}
}

hello1()