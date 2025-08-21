//  const x: number = 101;
//  console.log (x);

 // ASSSIGNMENT of INTERFACE 

  interface User {
     firstName :string;
     lastName: string;
     age:number;
    email?:string;
 };
   function isLegal (user:User){
   if (user.age> 18){
        return true ;
    }else {
        return false 
     }
   }

   function greet (user:User){
    console.log ("hi there" + user.firstName);
   }
  isLegal ({
     firstName:"harkirat",
     lastName:"singh",
     age:20,
     email:"safv"
 })


//GREET A PERSON 

// function greet(firstName:string){
//   console.log("hello"+firstName);
// }
// greet("sonu")



// SUM FUNCTION 

// function sum(a:number,b:number){

//   return a+b;

// }

// const value = sum(10,2);
// console.log(value);