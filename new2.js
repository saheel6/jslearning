console.log('hello world!!!')

a=5
b="apple"
c=true
d={name:"ajith",age:20}
e=[1,2,3,"apple"]
var f

// OPERATORS

g="10"
f=10


console.log(typeof(a))
console.log(typeof(b))
console.log(typeof(c))
console.log(typeof(d))
console.log(typeof(e))
console.log(typeof(f))

console.log(f==g)
console.log(f===g)
console.log(f!==g)
console.log(f!=g)



h=new Date(5)
console.log(h.getDay())

switch(h.getDay()){
    case 0:
        console.log('sunday')
        break
    case 1:
        console.log('monday')
        break
    case 2:
        console.log('tuesday')
        break
    case 3:
        console.log('wednesday')
        break
    case 4:
        console.log('thursday')
        break
    case 5:
        console.log('friday')
        break
    case 6:
        console.log('saturday')
        break
    default:
        console.log("invalid")
}