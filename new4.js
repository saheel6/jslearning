// a="50"
// a="50.8"
// a="-50.8"
// a="50.8 12"
// b=Number(a)
// b=parseInt(a)
// b=parseFloat(a)
// console.log(b)

// string

name="Athulya"
age=23
result=`Name is ${name},age is ${age}`
console.log(result)

// slice method

console.log("-------slice method--------")

a="Apple is red"
// b=a.slice(3,8)
b=a.slice(-4,-1)
console.log(b)

console.log("-------replace method--------")

a="Apple is red"
b=a.replace("is","are")
console.log(b)

console.log("-------split method------")

a="Apple is red"
b=a.split(" ")
console.log(b)


console.log("-------includes method------")

a="Apple is red"
b=a.includes("is")
console.log(b)

console.log("-------indexof method------")

a="Apple is red"
b=a.indexOf("is")
console.log(b)


console.log("-------search method------")

a="Apple is red"
b=a.search("is")
console.log(b)


console.log("-------uppercase method------")

a="Apple is red"
b=a.toUpperCase()
console.log(b)

console.log("-------lowercase method------")

a="Apple is red"
b=a.toLowerCase()
console.log(b)


console.log("---------object datatype---------")

a={name:"Athulya",age:20}
console.log(a.name)
console.log(a["age"])

console.log("--------update method-------")

a.name="athulyaa"
console.log(a)


console.log("--------add method-------")

a.email="ajith@gmail.com"
console.log(a)

console.log("--------addig function method-------")

a={name:"Athulya",age:20,fun:function(){
    console.log("object function")
}}
a.email="athulya@gmail.com"
console.log(a)
a.fun()

console.log("------array datatype------")

a=[1,2,3,"apple"]
a[6]=234
console.log(a)

console.log("------length datatype------")

a=[1,2,3,"apple"]
a[4]=234
console.log(a.length)

console.log("------array datatype------")

a=[1,2,3,"apple"]
a[6]=234
console.log(a)


console.log("------slice datatype------")

a=[1,2,3,"apple"]
b=a.slice[1,3]
console.log(b)