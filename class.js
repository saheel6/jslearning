class main{

    constructor(val){
        this.value=val
        console.log("object created")
    }
    name='main'
    age=100
    fun(){
        console.log('main method')
    }
}

ob1=new main("parameter value")
// console.log(ob1.name)
// console.log(ob1.age)

ob1.fun()

console.log(ob1.value)