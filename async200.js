async function data() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (res.status == 200) {
      console.log(res);
    let r = await res.json();
    console.log(r);
    } else {
      console.log("data not get");
    }
    
  } catch (error) {
    console.log(error);
  }
}
data();