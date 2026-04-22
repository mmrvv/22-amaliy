// //3-misol
let yil = Number(prompt("Tug'ulgan yilingiz:"))
alert(2026 - yil)

//1-msiol
 let son = +prompt("Son kiriting", '');{
    if (son % 2 === 0) {
        alert("Kiritilgan son juft")
    } else {
        alert("Kiritilgan son toq")
    }
}



// //2-misol
let a = Number(prompt("son kiriting:"));
let b = Number(prompt("son kiriting2:"));

if (a > b) {
   alert("Katta son: " + a);
} else if (b > a) {
   alert("Katta son: " + b);
} else {
   alert("Ikkalasi teng");
}

//4-misol

let a1=Number (prompt("1-son1"))
let b2=Number (prompt("2-son2"))
let c3=Number (prompt("3-son3"))

let max=a1;
if (b2>max) max=b2;
if (c3>max) max=c3;

alert(`Eng katta son: ${max} `)

//5-misol
let x = +prompt("Son1 kiriting", '');
let y = +prompt("Son2 kiriting", '');
alert(`x + y = ${x + y},    x - y = ${x - y},   x * y = ${x * y},   x / y = ${x / y}`);

//6-misol\
 let yigindi = 0;

for (let i = 1; i <= 10; i++) {
    yigindi += i;
}
alert(`1 dan 10 gacha bolgan sonlar yigindisi: ${yigindi}`);
