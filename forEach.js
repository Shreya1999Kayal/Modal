let a = [
  {
    name: "nill",
    number: 98765234564376,
  },

  {
    name: "Shreya",
    number: 9876234554376,
  },
  {
    name: "Arpan",
    number: 9876545674376,
  },
  {
    name: "suman",
    number: 9876543345678,
  },
];


 a.forEach ((item)=>{    //returns a new array
    if (item.name==="nill"){
        item.name = "harsh"
    }
  
  return item
   
})

console.log(a)
