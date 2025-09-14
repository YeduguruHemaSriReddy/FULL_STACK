console.log("SRIT")

var name1="srit";
console.log(name1);
var name1="hi";
console.log(name1);

let age=20;
console.log(age);
age=21;
console.log(age);

const age1=22;
console.log(age1);

function generateWelcomeMessage(name){
    return "Welcome, "+name+"! Good Morning";
}

let welcome_message=generateWelcomeMessage("HemaSri");
console.log(welcome_message);

function details(name,rollno){
    return "I am "+name+" and my roll number is "+rollno;
}
let det=details("HemaSri",51);
console.log(det);



function area(length,width){
    return length*width;
}
console.log(area(20,40));
console.log(area(30,50));



age=21
if (age>=18){
    console.log("you are eligible")
}else{
    console.log("you are not eligible")
}


//while loop
let i=0;
while(i<3){
    console.log(i);
    i++;
}


let j=0;
do{
    console.log(j);
    j++;
}while(j<3);

let m=1;
do{
    console.log(5*j);
    m++;
}while(m<=10);

