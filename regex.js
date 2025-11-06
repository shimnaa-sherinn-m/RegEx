// a regular expression (RegEx) is a pattern used to match,search ,or replace text.
// in javascript,RegEx helps you perform advanced string operations - like validating emails,extracting numbers,or replacing


const str = 'hello javascript'
const regex1 = /hello/
console.log(regex1.test(str));
console.log(regex1.test("hey javascript"));

const regex2 = /cat/
console.log(regex2.exec("the cat is here"));//get details


const regex3 = /\d\d/;//two digit
console.log("year: 24 and 12".match(regex3));
console.log("a1b".match(regex3));

const regex4 = /\d\d/g;//digit with global flag
console.log("year: 24 and 12".match(regex4));

const regex5 = /h.t/;//any charecter matching
console.log(regex5.test("hat"));
console.log(regex5.test("hot"));
console.log(regex5.test("h t"));
console.log(regex5.test("hit"));



const regex6 = /^hello/;  // start of a string
console.log(regex6.test("hello world"));
console.log(regex6.test("say hello"));

const regex7 = /world$/;  // end of a string
console.log(regex7.test("hello world"));
console.log(regex7.test("world peace"));


const regex8 = /[abc]/;  // any of a,b,c
console.log(regex8.test("apple"));
console.log(regex8.test("dog"));

const regex9 = /[^abc]/;  //not a,b,c
console.log(regex9.test("a"));
console.log(regex9.test("x"));


const regex10 = /[0-9]/;  // matches a single digit between 0-9
console.log(regex10.test("my number is 8"));
console.log(regex10.test("my number is x"));



const regex11 = /a+/;  //one or more
console.log(regex11.test("aaaaahh!"));
console.log("dog".match(regex11));


const regex12 = /a*/;  //zero or more
console.log("aaaah!".match(regex12));
console.log("dog".match(regex12));

const regex13 = /a?/g;  //optional case matches one a if present ,or none.
console.log("apple".match(regex13));
console.log("dog".match(regex13));

const regex14 = /\d{3}/;  //matches the previous pattern exactly n times.
console.log("my pin is 123".match(regex14));
console.log("my pin is 12".match(regex14));


const regex15 = /\d{2,}/;  //minimum 2 num
console.log("12".match(regex15));
console.log("8".match(regex15));

const regex16 = /\d{2,5}/;  //matches at least n and at most m times.
console.log("126754".match(regex16));
console.log("6".match(regex16));
