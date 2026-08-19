// ***CONSOLE object and its methods

console.log("Log is for logging info to the console object" + " And use + to log more than 1 variables/DS/datatype/objects....and thus the following is valid : " + 1)

console.error("logs error msg to the console. Typically in red")

console.warn("logs warning. Typically in yellow")

console.info('%clogs info but it can be styled','color: red')

console.table([{name:'A', age:NaN},{age:21, name:'B', sex: 'M'}])  // [] : whole table;   {} : 1 record

console.time('timer1');
(function(){
    for (let i=0; i<10000; i++){
        
    }
})();
console.timeEnd('timer1');

console.assert(5<2,"logs error if provided condition is false...helps in catching issues")

// console.group & .groupend, .count, .trace     


// ***Type Conversion and Coercion 
// Number(), parseInt(), parseFloat()
// String() or :
b=23+"";
console.log(b+2)    // gives 232
// Boolean() :  undefined, null, "" (empty string), false, NaN, and 0 to false, and all other values to true......
// and  Number(True/False) gives 1/0  or directly: 
let a = true + 1;
console.log(a)    // gives 2
// the '+' method is called implicit conversion or 'Coercion'.
// One more type of IC is Equality conversion
console.log(5=="5")     //gives true   // == checks the value only; === also checks the type
// console.log(5==="5")    // gives false



//                ***OPERATORs
// ***Arithmetic
// +, -, /, *, **, % 
// x++ :  increments and returns the value before incrementing; ++x :  increments and returns the value after incrementing
// similarly for x-- & --x
// Unary negation : x = 3; y = -x; => y = -3     // unary negation (-) can also convert non-numbers into numbers
// Unary plus : unary plus is the fastest and preferred way of converting something into a number : 
let uo = (+'2') + (+true) + (+false) + (+null); // 2 + 1 + 0 + 0
// BITWISE NOT(~) :  inverts all the bits of its operand, converting each 0 to 1 and each 1 to 0
let bn = 10; console.log(~bn); // -11
// Unary: typeOf
// Unary: void

// ***Assignment 
// AS OBVIOUS

// ***Comparison
console.log(2==="2"); // False  // (2=="2") gives true
// rest AS OBVIOUS

// ***Logical
// &&, ||, !

// ***Ternary 
const num = 111;
const status = num%37==0 ?  "Divisible" : "Not Divisible";

// ***Comma :  evaluates its operands from left to right sequentially and returns the value of the rightmost operand
let n1, n2;
const sum = (n1=53, n1=89, n1+n2);   

// ***Relational (in) : just as in python

// ***BigInt : Use n suffix to denote BigInt literals
const big1 = 123456789012345678901234567890n;
const big2 = 987654321098765432109876543210n;
console.log(big1 * big2);

// 
//                ******FUNCTIONS

//                ***Types of Functions: 

function sum (a,b) {  // NAMED function
    let c = a+b;
    return c;
}
console.log(sum(2,3))


const code = function() {   // ANONYMOUS
    return 'recovery';
}
console.log(code())
console.log(code)


const diff = function(a,b) {  // FUNCTION EXPRESSION (named/anonymous) (ca even be passed to another fxn)
    return a-b;
}
console.log(diff(4,5))
console.log(diff)


const sqr = n => n*n;    // ARROW function
console.log(sqr(12))
console.log(sqr);


(function(a=12, b=13){    // IMMEDIATELY INVOKED FUNCTION EXPRESSION
    let diff = b**2 - a**2
    console.log(diff); // Can do return
})();



// a CALLBACK FUNCTION is passed as an argument to another function and is executed after the completion of that function.
function outerfn(num, callback){
    let op = callback(num);
    return(op);
}
const callbak = n => (n*n)/7;
console.log(outerfn(237, callbak));



function Person(name, sex, age){     // CONSTRUCTOR function
    this.name = name; // 'this' is a keyword that refers to the object currently executing the function
    this.sex = sex;
    this.age = age;
}
const user = new Person('Aman', 'M', 20); // always called with the 'new' keyword
console.log(user.age);



// ASYNC function


// Generator function


// RECURSIVE function
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));


// HIGH-ORDER function either takes another function as a parameter or returns another function. These are common in JavaScript (e.g., map, filter, reduce)




function outer(a){       // NESTED(or Inner) function
    function inner(b){
        return a-b;
    }
    return inner;
}
const InnerVar = outer(13);    // the variable takes what the outer() is returning.....i.e., inner() & value of b is still not provided 
console.log(InnerVar(17))


// REST PARAMETER function
function sum(...nums) {    // the ... syntax is used to collect remaining arguments & when the number of arguments is unknown.
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));



//                ***Function Binding


//                ***Closure 


//                ***ITERATORs
const nums = [1,2,3,4,5];
const it = nums[Symbol.iterator]();
console.log(it.next())  // next() returns an Object: The method returns { value, done }
console.log(it.next())
for (let n of it){  // for...of
    console.log(n)
}
// custom iterator


//                ******FUNCTIONS

//                ***Types of Functions: 

function sum (a,b) {  // NAMED function
    let c = a+b;
    return c;
}
console.log(sum(2,3))


const code = function() {   // ANONYMOUS
    return 'recovery';
}
console.log(code())
console.log(code)


const diff = function(a,b) {  // FUNCTION EXPRESSION (named/anonymous) (ca even be passed to another fxn)
    return a-b;
}
console.log(diff(4,5))
console.log(diff)


const sqr = n => n*n;    // ARROW function
console.log(sqr(12))
console.log(sqr);


(function(a=12, b=13){    // IMMEDIATELY INVOKED FUNCTION EXPRESSION
    let diff = b**2 - a**2
    console.log(diff); // Can do return
})();



// a CALLBACK FUNCTION is passed as an argument to another function and is executed after the completion of that function.
function outerfn(num, callback){
    let op = callback(num);
    return(op);
}
const callbak = n => (n*n)/7;
console.log(outerfn(237, callbak));



function Person(name, sex, age){     // CONSTRUCTOR function
    this.name = name; // 'this' is a keyword that refers to the object currently executing the function
    this.sex = sex;
    this.age = age;
}
const user = new Person('Aman', 'M', 20); // always called with the 'new' keyword
console.log(user.age);



// ASYNC function


// Generator function


// RECURSIVE function
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));


// HIGH-ORDER function either takes another function as a parameter or returns another function. These are common in JavaScript (e.g., map, filter, reduce)




function outer(a){       // NESTED(or Inner) function
    function inner(b){
        return a-b;
    }
    return inner;
}
const InnerVar = outer(13);    // the variable takes what the outer() is returning.....i.e., inner() & value of b is still not provided 
console.log(InnerVar(17))


// REST PARAMETER function
function sum(...nums) {    // the ... syntax is used to collect remaining arguments & when the number of arguments is unknown.
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));



//                ***Function Binding


//                ***Closure 


//                ***ITERATORs
const nums = [1,2,3,4,5];
const it = nums[Symbol.iterator]();
console.log(it.next())  // next() returns an Object: The method returns { value, done }
console.log(it.next())
for (let n of it){  // for...of
    console.log(n)
}
// custom iterator

// STRING && ARRAY

//               ****STRINGs
let s1 = "using double quotes"
let s2 = 'using single quotes'
let s = new String("using constructor")   // creates a string object instead of a primitive string. It is generally not recommended because it can cause unexpected behavior in comparisons
let si = `embed expressions within backticks for dynamic string creation : ${2367%3==0}` // Template Literals (String Interpolation : ${})
let mls = `this is a
multiline
string`;


console.log(mls[13]);  // t not i bcz of newline character possessing one index 
console.log(mls.length);  // 26 not 24 bcz of 2 newline characters 
let conc = s1 + ' & ' + s2;
conc += s;
let esc = " \' \" \\\ \` "  // backslash ( \ ) is an escape character   
let bl = "Break a long string";
+ " using addition (+)"
+ " Cuz it's valid";
console.log(mls.substring(0,10));
console.log(mls.toUpperCase());   // similarly, .toLowerCase()
console.log(si.indexOf('for'));
let rs = si.replace(/i/g, "R");  // g flag helps replacing substring's all occurences
let tws = '  trim whitespaces  '.trim();   // from both ends of the string
let comp = s1 == s2.replace('single', 'double');
console.log(s1.localeCompare(s2));  // Compares lexicographically; +1 if s1>s2, -1 if s1<s2, 0 id s1=s2 



//              ***ARRAYs
// Arrays can hold any type of data-such as numbers, strings, objects, or even other arrays...aur vo bhi ALL OF THOSE AT ONCE
let any = [7, 'sync', [1,8,27]];     // even objects !
let pr = [2,3,5,7,11,13,17];
let fib = new Array(1,1,2,3,5,8);  // Array constructor    // Use the array literal method for efficiency, readability, and speed


console.log(pr[0]);
console.log(pr.length);
pr[pr.length-1]=9973; // Updating
pr.push(67); // Add to end
pr.unshift(101);  // Add to beginning
let last = pr.pop(); // removes and returns the last
let fst = pr.shift(); // removes and returns the first
pr.splice(3,2,43,19,997);  // removes & replaces/adds  // array.splice(startIndex, deleteCount, item1, item2, ..., itemN);  
pr.splice(5,1);  // providing elements-to-add is OPTIONAL
pr.length = 12; console.log(pr); // length increment 
pr.length = 6; console.log(pr); //length decrement
for (let i = 0; i < fib.length; i++) {   // traversing  
    console.log(fib[i])
}
pr.forEach(function sqr(p){
    console.log(p**2);
});
let concArrays = pr.concat(fib);  // this is the only Concatenation method
console.log(pr.toString());
// typeof


// --------------------------------------------------------------------------------------------------------------------