




let num1 = Number(prompt("Please enter your maths mark in 100")); 
let num2 = Number(prompt("Please enter your english mark in 100"));
let num3 = Number(prompt("Please enter your physics mark in 100"));
let num4 = Number(prompt("Please enter your chemistry mark in 100"));
let num5 = Number(prompt("Please enter your biology mark in 100"));



let totalMark = Number(num1 + num2 + num3 + num4 + num5);

let averageMark = Number((totalMark/5));

let grade = "A";


if(averageMark >= 90){
    grade = "A+";
}else if(averageMark >= 80){
    grade = "A";
}else if(averageMark >= 70){
    grade = "B";
}else if(averageMark >= 60){
    grade = "C";
}else if(averageMark >= 50){
    grade = "D";
}else{
    grade = "F";
}


alert("Your total mark is " + totalMark);
alert("Your average mark is " + averageMark);
alert("Your garde is " + grade);


console.log("your maths mark is " + num1);
console.log("your english mark is " + num2);
console.log("your physics mark is " + num3);
console.log("your chemisty mark is " + num4);
console.log("your biology mark is " + num5);
console.log("your total mark is " + totalMark);
console.log("your average mark is " + averageMark);
console.log("Your garde is " + grade);
// average = (mathsMarks+englishMarks+physicsMarks+chemistyMarks+biologyMarks);
// console.log(average);
