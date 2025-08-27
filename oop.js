// class main{
//     name="main"
//     fun(){
//         console.log("main method")
//     }
// }

// class child extends main{
//     c_name="child"
// }

// ob=new child()
// console.log(ob.name)
// ob.fun()


//ADDING OBJECTS

z={name:'saheel',age:23}
z.email='muhammedsaheel6@gmail.com'
console.log(z)


//ADDING FUNCTIONS


z={name:'saheel',age:23,fun:function(){
    console.log('object function')
}}

console.log(z)
z.fun()



a=[1200,640,12000,340,2300,15]





// function tax(val){
//     res=val+((val/100)*10)
//     console.log(res)
// }


// for(i of a){
//     tax(i)
// }


// tax=(val)=>console.log(res=val+((val/100)*10))

// a.forEach(tax)

// a.forEach((val)=>console.log(res=val+((val/100)*10)))

// res=a.map((item)=>item+((item/100)*10))


res=a.reduce((prev,item)=>prev+item)
console.log(res)

res=a.reduce((prev,item)=>prev>item?prev:item)
console.log(res)
    
res=a.filter(item=>item%2==0)
console.log(res)