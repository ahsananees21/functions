    // function expression

// let greet = function (){
//     console.log("Hello");
// }
// greet()

    // arrow function

//   let func = () => {
//     console.log("Ahsan");
//   }  

//   func();

//    object

// let student = {
//     name: "Ahsan",
//     age: 18,
//     city: "karachi"
// }

// // console.log(student);

// student.email = "ahsananees21216@gmail.com";
// console.log(student);

//    object+function
let student = {
    name: "Ahsan",
    greet: function() {
        console.log("Hello",this.name)
    }
}

student.greet()