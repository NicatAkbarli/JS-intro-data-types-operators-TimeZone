// Task 1
// const arr = [2, 4, 5, 9, 1, 8];
// let maxindex=0;
// for (let i = 0; i< arr.length; i++) {  
//     if (arr[i]>arr[maxindex]) {
//         maxindex=i;
//     }

// }
// console.log(maxindex);

// Task 2
// const students = [
//       { name: "Elvin", grade: 91, age: 19 },
//       { name: "Leyla", grade: 45, age: 21 },
//       { name: "Aysel", grade: 78, age: 17 },
//        { name: "Kamran", grade: 39, age: 18 },
//       { name: "Rəşad", grade: 65, age: 23 }
//     ];

//     for (let i = 0; i < students.length; i++) {
//        if(students[i].grade>60)
//         console.log(students[i].name);

//     }


//Task 3

// const students = [
//     { name: "Elvin", grade: 91, age: 19 },
//     { name: "Leyla", grade: 45, age: 21 },
//     { name: "Aysel", grade: 78, age: 17 },
//     { name: "Kamran", grade: 39, age: 18 },
//     { name: "Rəşad", grade: 65, age: 23 }
// ];
//  let mainStudents=students[0];
// for (let i = 0; i < students.length; i++) {
//     if (students[i].grade>mainStudents.grade ) {
//         mainStudents=students[i]    
//     }

// }
// console.log(mainStudents.name);


// Task 4

// const students = [
//     { name: "Elvin", grade: 91, age: 19 },
//     { name: "Leyla", grade: 45, age: 21 },
//     { name: "Aysel", grade: 78, age: 17 },
//     { name: "Kamran", grade: 39, age: 18 },
//     { name: "Rəşad", grade: 65, age: 23 }
// ];
// let sum = 0;
// for (let i = 0; i < students.length; i++) {
//     sum += students[i].grade;
// }
// const average=sum/students.length;

// console.log("Orta bal:" ,average);


// Task 5
// const students = [
//     { name: "Elvin", grade: 91, age: 19 },
//     { name: "Leyla", grade: 45, age: 21 },
//     { name: "Aysel", grade: 78, age: 17 },
//     { name: "Kamran", grade: 39, age: 18 },
//     { name: "Rəşad", grade: 65, age: 23 }
// ];

// for (let i = 0; i < students.length; i++) {
//     if (students[i].grade >= 85) {
//         console.log(students[i].name, "ela");
//     }
//     else if (students[i].grade<85 && students[i].grade>=50)
//     {
//         console.log(students[i].name ,"Yaxsi");

//     }
//     else
//     {
//         console.log(students[i].name +"Zeif");

//     }
// }


// Task 6
// const students = [
//     { name: "Elvin", grade: 91, age: 19 },
//     { name: "Leyla", grade: 45, age: 21 },
//     { name: "Aysel", grade: 78, age: 17 },
//     { name: "Kamran", grade: 39, age: 18 },
//     { name: "Rəşad", grade: 65, age: 23 }
// ];
// for (let i = 0; i < students.length; i++) {
//     if (students[i].grade > 50 && students[i].age < 20) {
//         console.log(students[i].name);

//     }

// }

// Task 7

// let product = ["süd", "çörək", "yumurta", "qatıq", "pendir"];
// product.push("kere yagi", "bal");
// product.shift();
// product.splice(1,1,"meyve siresi");
// console.log(product);

// Task 8
// let reqem = [25, 10, 5, 90, 40, 70, 15];
// let max=Math.max(reqem);
// let min=Math.min(reqem);
// let maxIndex = reqem.indexOf(max);
// let minIndex = reqem.indexOf(min);
// reqem.splice(maxIndex,1);
// minIndex-reqem.indexOf(min);
// reqem.splice(minIndex,1);
// reqem.sort();
// reqem.unshift(100);
// reqem.push(200);
// console.log(reqem);

// Task 9
// Aşağıdakı array - də price dəyəri 50 - dən yuxarı olan ilk məhsulu tapın.
// const products = [
//     { name: "Laptop", price: 900 },
//     { name: "Mouse", price: 20 },
//     { name: "Keyboard", price: 50 },
//     { name: "Monitor", price: 120 }
// ];
// let firstProduct = null;
// for (let i = 0; i < products.length; i++) {
//     if (products[i].price > 50) {
//         firstProduct = products[i];
//         break;
//     }

// }
// console.log(firstProduct);


//Task 10
// Tələbələri yaşlarına görə artan sıraya düzün.
// const students = [
//     { name: "Ali", age: 22 },
//     { name: "Aysu", age: 19 },
//     { name: "Murad", age: 17 },
//     { name: "Zeynəb", age: 21 }
// ];
// students.sort((a,b) => a.age-b.age);
// console.log(students);

//Task 11
// Verilmiş massivdə tək ədədlərin cəmini hesablayan funksiya yazın.const reqemler = [1, 2, 3, 4, 5];

// const num = [1, 2, 3, 4, 5];
// let oddsum = 0;
// for (let i = 0; i < num.length; i++) {
//     if (num[i] % 2 == 1) {
//         oddsum += num[i];
//     }
// }
// console.log(oddsum); 

