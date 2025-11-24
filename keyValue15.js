// 15. WAP t0 iterate through an object and print all key-value pairs using for ... in.

let phone = {colour: "blue", brand:"samsung", model: "S6", price: 15000, resolution:"4khd"}

for (let i in phone)
{
    console.log(i + " : '" + phone[i] + "' ")
}
