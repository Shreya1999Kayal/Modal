let arr=[10,20,30,40,10,50,60,50];
let a=arr.filter((num,index)=>{

    if(arr.indexOf(num)==index){
        return true;
    }else{
     return false;   
    }
});
 console.log(a);

 /*const arr = [10,20,50,20,10,60];

const a = arr.reduce((acc,cur,index)=>{
    if(arr.indexOf(cur)===index) acc.push(cur);
    return acc;
},[]);

console.log(a);*/
