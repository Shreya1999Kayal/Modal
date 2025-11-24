
/*function myDisplayer(some) {
  console.log(some);
  ;
}

function myFirst() {
  myDisplayer("Hello");
}

function mySecond() {
  myDisplayer("Goodbye");
}
myFirst();
mySecond();*/
 //setInterval
let st = setInterval(myTime, 1000)


function myTime(){
  let d = new Date();
  console.log(d.getHours() + ":" +
  d.getMinutes() + ":" +
  d.getSeconds())
}

let stop = setTimeout( () => {
  clearInterval(st)
  console.log('Time has stopped after 5 sec');
  
} , 6000)



